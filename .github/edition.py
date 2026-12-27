"""Apply the same reviewed label contexts as the Pages handler to static HTML."""
import json
import re
from datetime import datetime, timezone
from pathlib import Path

source = Path("functions/_middleware.js").read_text(encoding="utf8")
contexts = [json.loads(line.strip().rstrip(",")) for line in source.splitlines()
            if line.strip().startswith('["')]

def render(page, year):
    def replace(match):
        if 2027 <= int(match[0]) < year and any(
            page.endswith(left, 0, match.start()) and page.startswith(right, match.end())
            for left, right in contexts
        ):
            return str(year)
        return match[0]
    return re.sub(r"\b20\d{2}\b", replace, page)

if __name__ == "__main__":
    year = max(2027, datetime.now(timezone.utc).year)
    changes = {}
    for path in Path(".").glob("*.html"):
        if path.is_symlink():
            raise ValueError(path)
        original = path.read_bytes().decode("utf8")
        updated = render(original, year)
        if updated != original:
            changes[path] = updated
    for path, text in changes.items():
        path.write_bytes(text.encode("utf8"))
    print(f"{len(changes)} pages refreshed for {year}")
