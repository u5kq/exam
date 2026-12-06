#!/usr/bin/env python3
"""Read-only integrity audit for folio.exam prefecture school-data shards."""
from __future__ import annotations

import json
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SHARDS = {
    "神奈川県": ROOT / "school-data" / "kanagawa.json",
    "東京都": ROOT / "school-data" / "tokyo.json",
}
ALLOWED_OWNERS = {"公立", "私立", "国立", "区分未確認"}


def main() -> int:
    errors: list[str] = []
    all_rows: list[tuple[str, list[str]]] = []
    for prefecture, path in SHARDS.items():
        if not path.exists():
            errors.append(f"{prefecture}: missing file: {path.relative_to(ROOT)}")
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
            name, place, owner, code, address, school_kind, postal = row
            if not all(isinstance(value, str) for value in row):
                errors.append(f"{label}: all seven fields must be strings")
                continue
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
    names = [row[0] for _, row in all_rows]
    duplicate_codes = [code for code, count in Counter(codes).items() if count > 1]
    duplicate_names = [name for name, count in Counter(names).items() if count > 1]
    if duplicate_codes:
        errors.append("duplicate school codes: " + ", ".join(duplicate_codes))
    if duplicate_names:
        errors.append("duplicate school names: " + ", ".join(duplicate_names))

    owners = Counter(row[2] for _, row in all_rows)
    print(f"TOTAL: {len(all_rows)} records / {len(set(codes))} unique school codes")
    print("OWNER: " + ", ".join(f"{key}={value}" for key, value in sorted(owners.items())))
    print(f"DUPLICATE CODES: {len(duplicate_codes)}")
    print(f"DUPLICATE NAMES: {len(duplicate_names)}")
    if errors:
        print("\nAUDIT FAILED")
        for error in errors:
            print("- " + error)
        return 1
    print("\nAUDIT PASSED (read-only; source files unchanged)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
