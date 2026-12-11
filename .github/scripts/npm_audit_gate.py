"""Decide if the npm audit result is acceptable.

npm audit lists every known security problem in the app's packages. This
script fails the check when a high or critical problem is found, unless that
exact problem is written in .github/security-exceptions.json with a reason
and a review date. An exception whose review date has passed fails too, so
every accepted risk gets looked at again.

Usage: python3 npm_audit_gate.py audit.json .github/security-exceptions.json
"""
import json
import sys
from datetime import date

BLOCKING = {"high", "critical"}


def advisories(report):
    """Return {advisory_id: (severity, package, title)} for every real advisory."""
    found = {}
    for package, entry in report.get("vulnerabilities", {}).items():
        for via in entry.get("via", []):
            if isinstance(via, dict):  # a plain string only points to another package
                advisory_id = via.get("url", "").rstrip("/").split("/")[-1] or str(via.get("source"))
                found[advisory_id] = (via.get("severity", "unknown"), via.get("name", package), via.get("title", ""))
    return found


def main(audit_path, exceptions_path):
    with open(audit_path) as f:
        report = json.load(f)
    if "error" in report:
        print(f"::error::npm audit did not run: {report['error'].get('summary', report['error'])}")
        return 1
    try:
        with open(exceptions_path) as f:
            exceptions = json.load(f)
    except FileNotFoundError:
        exceptions = {}

    today = date.today()
    failed = False
    for advisory_id, (severity, package, title) in sorted(advisories(report).items()):
        if severity not in BLOCKING:
            continue
        accepted = exceptions.get(advisory_id)
        if accepted is None:
            print(f"::error::{severity} {advisory_id} in {package}: {title}")
            failed = True
        elif date.fromisoformat(accepted["review_by"]) < today:
            print(f"::error::{advisory_id} in {package}: the accepted risk was due for review on {accepted['review_by']}")
            failed = True
        else:
            print(f"::warning::accepted until {accepted['review_by']}: {severity} {advisory_id} in {package}. {accepted['reason']}")

    counts = report.get("metadata", {}).get("vulnerabilities", {})
    print(f"npm audit totals: {counts}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1], sys.argv[2]))
