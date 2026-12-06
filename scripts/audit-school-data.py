#!/usr/bin/env python3
"""Read-only integrity audit for all 47 prefecture school-data shards."""
from __future__ import annotations

import json
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PREFECTURES = [
    "北海道", "青森県", "岩手県", "宮城県", "秋田県", "山形県", "福島県", "茨城県",
    "栃木県", "群馬県", "埼玉県", "千葉県", "東京都", "神奈川県", "新潟県", "富山県",
    "石川県", "福井県", "山梨県", "長野県", "岐阜県", "静岡県", "愛知県", "三重県",
    "滋賀県", "京都府", "大阪府", "兵庫県", "奈良県", "和歌山県", "鳥取県", "島根県",
    "岡山県", "広島県", "山口県", "徳島県", "香川県", "愛媛県", "高知県", "福岡県",
    "佐賀県", "長崎県", "熊本県", "大分県", "宮崎県", "鹿児島県", "沖縄県",
]
ALLOWED_OWNERS = {"公立", "私立", "国立", "区分未確認"}


def shard_path(prefecture: str) -> Path:
    stem = {"東京都": "tokyo", "神奈川県": "kanagawa"}.get(prefecture)
    if stem is None:
        stem = prefecture[:-1]
    return ROOT / "school-data" / f"{stem}.json"


def main() -> int:
    errors: list[str] = []
    all_rows: list[tuple[str, list[str]]] = []
    for prefecture in PREFECTURES:
        path = shard_path(prefecture)
        if not path.exists():
            errors.append(f"{prefecture}: missing shard {path.relative_to(ROOT)}")
            continue
        try:
            rows = json.loads(path.read_text(encoding="utf-8"))
        except Exception as exc:
            errors.append(f"{prefecture}: invalid JSON: {exc}")
            continue
        if not isinstance(rows, list):
            errors.append(f"{prefecture}: root must be an array")
            continue
        print(f"{prefecture}: {len(rows)} records")
        for index, row in enumerate(rows, start=1):
            label = f"{prefecture} row {index}"
            if not isinstance(row, list) or len(row) != 7:
                errors.append(f"{label}: expected a 7-column array")
                continue
            if not all(isinstance(value, str) for value in row):
                errors.append(f"{label}: all seven fields must be strings")
                continue
            name, place, owner, code, address, school_kind, postal = row
            if not name.strip() or not address.strip() or not code.strip():
                errors.append(f"{label}: school name, code and address are required")
            if owner not in ALLOWED_OWNERS:
                errors.append(f"{label}: unexpected owner category {owner!r}")
            if school_kind != "D1":
                errors.append(f"{label}: expected D1 high-school kind, got {school_kind!r}")
            if not code.startswith("D1"):
                errors.append(f"{label}: school code does not start with D1")
            if postal and (len(postal) != 7 or not postal.isdigit()):
                errors.append(f"{label}: postal code must be 7 digits or empty")
            if not address.startswith(prefecture):
                errors.append(f"{label}: address does not start with {prefecture}")
            if place and not place.startswith(prefecture):
                errors.append(f"{label}: place does not start with {prefecture}")
            all_rows.append((prefecture, row))

    codes = [row[3] for _, row in all_rows]
    duplicate_codes = [code for code, count in Counter(codes).items() if count > 1]
    if duplicate_codes:
        errors.append("duplicate school codes: " + ", ".join(duplicate_codes))
    name_address_counts = Counter((row[0], row[4]) for _, row in all_rows)
    exact_duplicate_identities = [key for key, count in name_address_counts.items() if count > 1]
    owners = Counter(row[2] for _, row in all_rows)
    print(f"TOTAL: {len(all_rows)} records / {len(set(codes))} unique school codes")
    print("OWNER: " + ", ".join(f"{key}={value}" for key, value in sorted(owners.items())))
    print(f"DUPLICATE CODES: {len(duplicate_codes)}")
    print(f"EXACT NAME+ADDRESS DUPLICATES: {len(exact_duplicate_identities)}")
    if errors:
        print("\nAUDIT FAILED")
        for error in errors:
            print("- " + error)
        return 1
    print("\nAUDIT PASSED (read-only; source files unchanged)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
