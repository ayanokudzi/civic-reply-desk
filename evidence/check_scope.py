"""Run with Python 3 and the original case-07-civic-data.zip as the only argument."""
import csv
import gzip
import io
import sys
import zipfile
from collections import Counter
from datetime import datetime

families = {"BEN": {"T04", "T16", "T21", "T22", "T23", "T24"},
            "DOC": {"T06", "T17", "T34", "T35"}}
registry = {}
with zipfile.ZipFile(sys.argv[1]) as archive:
    with archive.open("case-07-civic-data/requests.csv.gz") as raw:
        with io.TextIOWrapper(gzip.GzipFile(fileobj=raw), encoding="utf-8") as file:
            for row in csv.DictReader(file):
                try:
                    date = datetime.fromisoformat(row["registered_at"]).date().isoformat()
                except ValueError:
                    continue
                if "2025-09-01" <= date <= "2026-08-31" and not row["request_id"].startswith("CR-9000"):
                    registry[row["request_id"]] = row

counts = Counter()
for row in registry.values():
    dept = row["dept_final"].strip().upper()
    template = row["template_id"].strip().upper()
    if template in families.get(dept, set()):
        counts[dept, template] += 1
covered = sum(counts.values())
print("Eligible requests:", covered, "of", len(registry))
for key, count in sorted(counts.items()):
    print(*key, count)
for relative_effect in [0.08, 0.16]:
    released_value = covered * 37.5 * 0.34 * relative_effect * 14
    print("Relative effect", relative_effect, "annual capacity value", round(released_value),
          "net year one", round(released_value - 43064))
