import os
import sys
import zlib
from pathlib import Path

ZLIB_SIGNATURES = [b"\x78\x9c", b"\x78\xda", b"\x78\x01"]
MAGIC_SIGNATURES = {
    b"glTF": "GLB/GLTF-ish",
    b"PK\x03\x04": "ZIP container",
    b"\x89PNG": "PNG image",
    b"OggS": "Ogg stream",
    b"RIFF": "RIFF container",
}

def analyze_asset_binary(file_path: str):
    p = Path(file_path)
    data = p.read_bytes()

    print(f"\n--- Analisando: {p} ---")
    print(f"Tamanho: {len(data)} bytes")
    print("Primeiros 32 bytes (hex):", data[:32].hex())

    for magic, name in MAGIC_SIGNATURES.items():
        if data.startswith(magic):
            print(f"[+] Magic reconhecido: {name}")
            break
    else:
        print("[-] Magic não reconhecido no início do arquivo")

    for sig in ZLIB_SIGNATURES:
        pos = data.find(sig)
        if pos != -1:
            print(f"[!] Assinatura Zlib encontrada no offset {pos}")
            try:
                raw = zlib.decompress(data[pos:])
                out = p.with_suffix(p.suffix + ".unpacked")
                out.write_bytes(raw)
                print(f"[+] Descompactado com sucesso: {len(raw)} bytes -> {out}")
                return
            except zlib.error as e:
                print(f"[-] Zlib detectado mas falhou ao descompactar: {e}")

    print("[-] Nenhuma descompressão padrão obteve sucesso")
    print("[?] Próximos candidatos: XOR, AES, chunking custom, cabeçalho proprietário, LZ4, Draco")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Uso: python analyze_asset.py caminho/do/asset.bin")
        raise SystemExit(1)
    analyze_asset_binary(sys.argv[1])
