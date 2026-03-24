import sys
from pathlib import Path

def scan_headers(path: str):
    data = Path(path).read_bytes()
    print("Offset | Hex")
    for i in range(0, min(len(data), 256), 16):
        chunk = data[i:i+16]
        print(f"{i:06x} | {chunk.hex()}")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Uso: python header_scan.py asset.bin")
        raise SystemExit(1)
    scan_headers(sys.argv[1])
