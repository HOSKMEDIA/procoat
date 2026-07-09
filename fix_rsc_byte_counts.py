import json
import re
from dataclasses import dataclass
from pathlib import Path


INDEX_PATH = Path("index.html")
PUSH_STRING_RE = re.compile(
    r'self\.__next_f\.push\(\[1,\s*"((?:[^"\\]|\\.)*)"\]\)', re.S
)
TEXT_RECORD_RE = re.compile(r":T([0-9a-f]+),")
RECORD_START_RE = re.compile(r'(?=[0-9a-z]+:(?:T[0-9a-f]+,|[A-Z]|\[|\{|"|null))')


@dataclass
class FixResult:
    total_records: int
    fixed_records: int
    total_declared_bytes: int
    total_actual_bytes: int
    total_byte_delta: int


def decode_js_string(raw: str) -> str:
    return json.loads(f'"{raw}"')


def encode_js_string(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)[1:-1]


def load_chunks(html: str) -> tuple[list[re.Match[str]], list[str]]:
    matches = list(PUSH_STRING_RE.finditer(html))
    if not matches:
        raise RuntimeError("No self.__next_f.push([1, ...]) chunks were found in index.html.")
    decoded_chunks = [decode_js_string(match.group(1)) for match in matches]
    return matches, decoded_chunks


def fix_stream(stream: str) -> tuple[str, FixResult]:
    matches = list(TEXT_RECORD_RE.finditer(stream))
    boundary_starts = [match.start() for match in RECORD_START_RE.finditer(stream)]

    fixed_parts: list[str] = []
    cursor = 0
    fixed_records = 0
    total_declared_bytes = 0
    total_actual_bytes = 0

    for match in matches:
        content_start = match.end()
        next_boundary = next((pos for pos in boundary_starts if pos > content_start), len(stream))
        content = stream[content_start:next_boundary]
        declared_bytes = int(match.group(1), 16)
        actual_bytes = len(content.encode("utf-8"))

        total_declared_bytes += declared_bytes
        total_actual_bytes += actual_bytes

        fixed_parts.append(stream[cursor:match.start()])
        fixed_parts.append(f":T{actual_bytes:x},")

        if declared_bytes != actual_bytes:
            fixed_records += 1

        cursor = content_start

    fixed_parts.append(stream[cursor:])
    fixed_stream = "".join(fixed_parts)

    return fixed_stream, FixResult(
        total_records=len(matches),
        fixed_records=fixed_records,
        total_declared_bytes=total_declared_bytes,
        total_actual_bytes=total_actual_bytes,
        total_byte_delta=total_actual_bytes - total_declared_bytes,
    )


def rewrite_html(html: str, matches: list[re.Match[str]], original_chunks: list[str], fixed_stream: str) -> str:
    chunk_lengths = [len(chunk) for chunk in original_chunks]
    rebuilt_chunks: list[str] = []
    cursor = 0

    for index, chunk_length in enumerate(chunk_lengths):
        if index == len(chunk_lengths) - 1:
            rebuilt_chunks.append(fixed_stream[cursor:])
        else:
            rebuilt_chunks.append(fixed_stream[cursor : cursor + chunk_length])
            cursor += chunk_length

    if "".join(rebuilt_chunks) != fixed_stream:
        raise RuntimeError("Failed to rebuild the fixed RSC stream across the original chunk layout.")

    rebuilt_html_parts: list[str] = []
    html_cursor = 0

    for match, rebuilt_chunk in zip(matches, rebuilt_chunks):
        rebuilt_html_parts.append(html[html_cursor : match.start(1)])
        rebuilt_html_parts.append(encode_js_string(rebuilt_chunk))
        html_cursor = match.end(1)

    rebuilt_html_parts.append(html[html_cursor:])
    return "".join(rebuilt_html_parts)


def main() -> None:
    html = INDEX_PATH.read_text(encoding="utf-8")
    matches, decoded_chunks = load_chunks(html)
    original_stream = "".join(decoded_chunks)
    fixed_stream, result = fix_stream(original_stream)
    fixed_html = rewrite_html(html, matches, decoded_chunks, fixed_stream)
    INDEX_PATH.write_text(fixed_html, encoding="utf-8")

    print(
        json.dumps(
            {
                "total_records": result.total_records,
                "fixed_records": result.fixed_records,
                "total_declared_bytes": result.total_declared_bytes,
                "total_actual_bytes": result.total_actual_bytes,
                "total_byte_delta": result.total_byte_delta,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
