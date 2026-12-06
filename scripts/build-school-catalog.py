#!/usr/bin/env python3
"""Build prefecture-sharded high-school data from MEXT's official school-code workbooks.

The canonical runtime shard format is a compact seven-column tuple:
[name, place, owner, school_code, address, school_kind_code, postal_code].
A legacy nine-column school-catalog.js is also emitted for older consumers.
"""
from __future__ import annotations

import json
import re
import urllib.request
from collections import Counter
from pathlib import Path

import pandas as pd

BASE = "https://www.mext.go.jp/content/20260529-mxt_chousa01-000011635"
FILES = [BASE + "_1.xlsx", BASE + "_3.xlsx"]
ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "school-data"
LEGACY_OUT = ROOT / "school-catalog.js"
META_OUT = OUT_DIR / "manifest.json"
SOURCE_URL = "https://www.mext.go.jp/b_menu/toukei/mext_01087.html"
SOURCE_LABEL = "文部科学省 学校コード一覧（令和8年5月1日時点・暫定版）"
PUBLISHED = "2026-05-29"
AS_OF = "2026-05-01"
PREFECTURES = [
    "北海道", "青森県", "岩手県", "宮城県", "秋田県", "山形県", "福島県", "茨城県",
    "栃木県", "群馬県", "埼玉県", "千葉県", "東京都", "神奈川県", "新潟県", "富山県",
    "石川県", "福井県", "山梨県", "長野県", "岐阜県", "静岡県", "愛知県", "三重県",
    "滋賀県", "京都府", "大阪府", "兵庫県", "奈良県", "和歌山県", "鳥取県", "島根県",
    "岡山県", "広島県", "山口県", "徳島県", "香川県", "愛媛県", "高知県", "福岡県",
    "佐賀県", "長崎県", "熊本県", "大分県", "宮崎県", "鹿児島県", "沖縄県",
]
TYPE_MAP = {"1(国)": "国立", "2(公)": "公立", "3(私)": "私立"}
HIGH_SCHOOL_KIND = "D1(高校)"


def clean(value: object) -> str:
    return str(value).strip() if value is not None else ""


def prefecture_for(address: str) -> str:
    return next((pref for pref in PREFECTURES if address.startswith(pref)), "")


def get_place(address: str) -> str:
    pref = prefecture_for(address)
    if not pref:
        return ""
    rest = address[len(pref):]
    patterns = (r"^(.+?市.+?区)", r"^(.+?市)", r"^(.+?郡.+?[町村])", r"^(.+?区)", r"^(.+?[町村])")
    for pattern in patterns:
        match = re.match(pattern, rest)
        if match:
            return pref + match.group(1)
    return pref


def download(url: str, path: Path) -> None:
    request = urllib.request.Request(url, headers={"User-Agent": "folio-exam-school-catalog/2.0"})
    with urllib.request.urlopen(request, timeout=90) as response:
        path.write_bytes(response.read())


def main() -> None:
    by_code: dict[str, list[str]] = {}
    for number, url in enumerate(FILES, start=1):
        workbook = Path(f"/tmp/mext-school-codes-{number}.xlsx")
        download(url, workbook)
        frame = pd.read_excel(workbook, sheet_name=0, header=1, dtype=str).fillna("")
        required = ["学校コード", "学校種", "設置\n区分", "本分校", "学校名", "学校所在地", "郵便番号", "属性情報\n廃止年月日"]
        missing = [column for column in required if column not in frame.columns]
        if missing:
            raise RuntimeError(f"Unexpected MEXT workbook headers: {missing}")
        for _, row in frame.iterrows():
            if clean(row["学校種"]) != HIGH_SCHOOL_KIND:
                continue
            if clean(row["本分校"]) not in {"1(本)", "2(分)"} or clean(row["属性情報\n廃止年月日"]):
                continue
            code, name, address = clean(row["学校コード"]), clean(row["学校名"]), clean(row["学校所在地"])
            owner = TYPE_MAP.get(clean(row["設置\n区分"]), "区分未確認")
            pref = prefecture_for(address)
            if not code or not name or not address or not pref:
                raise RuntimeError(f"Required school data missing or invalid: code={code!r}, name={name!r}, address={address!r}")
            branch = "本校" if clean(row["本分校"]) == "1(本)" else "分校"
            record9 = [name, get_place(address), owner, code, address, "D1", clean(row["郵便番号"]), branch, "高校"]
            existing = by_code.get(code)
            if existing and existing != record9:
                raise RuntimeError(f"Conflicting duplicate school code: {code}")
            by_code[code] = record9

    rows9 = sorted(by_code.values(), key=lambda row: (prefecture_for(row[4]), row[1], row[0], row[3]))
    if len({row[3] for row in rows9}) != len(rows9):
        raise RuntimeError("Duplicate school codes remain.")
    shards: dict[str, list[list[str]]] = {pref: [] for pref in PREFECTURES}
    for row in rows9:
        shards[prefecture_for(row[4])].append([row[0], row[1], row[2], row[3], row[4], row[5], row[6]])
    for pref, rows in shards.items():
        filename = {"東京都": "tokyo.json", "神奈川県": "kanagawa.json"}.get(pref, pref.replace("県", "").replace("府", "").replace("都", "").replace("道", "") + ".json")
        (OUT_DIR / filename).write_text(json.dumps(rows, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    legacy_js = (
        "/* Generated from the official MEXT school-code list. Do not edit by hand. */\n"
        f"window.FOLIO_EXTRA_SCHOOL_CATALOG = {json.dumps(rows9, ensure_ascii=False, separators=(',', ':'))};\n"
        f"window.FOLIO_EXTRA_SCHOOL_CATALOG_SOURCE = {json.dumps({'label': SOURCE_LABEL, 'url': SOURCE_URL, 'published': PUBLISHED, 'asOf': AS_OF}, ensure_ascii=False)};\n"
    )
    LEGACY_OUT.write_text(legacy_js, encoding="utf-8")
    owners = Counter(row[2] for row in rows9)
    manifest = {
        "schemaVersion": 1, "source": SOURCE_LABEL, "sourceUrl": SOURCE_URL,
        "published": PUBLISHED, "asOf": AS_OF, "schoolKind": "D1",
        "totalUniqueSchoolCodes": len(rows9),
        "prefectureCount": sum(bool(rows) for rows in shards.values()),
        "byPrefecture": {pref: len(rows) for pref, rows in shards.items() if rows},
        "byOwner": dict(sorted(owners.items())),
        "rowFormat": ["name", "place", "owner", "schoolCode", "address", "schoolKindCode", "postalCode"],
        "note": "D1高校の学校コード単位データ。全日制・定時制・通信制の区分は学校コード一覧だけでは確定できないため、別の公式資料で確認して管理する。",
    }
    META_OUT.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(manifest, ensure_ascii=False))


if __name__ == "__main__":
    main()

# CI runs the read-only 47-prefecture integrity audit after generation.
