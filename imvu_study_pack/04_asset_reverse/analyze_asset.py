with open("asset.bin", "rb") as f:
    data = f.read()

print(data[:200])