import secrets

# 50 belgili tasodifiy kalit yaratish (harf + raqam)
key = secrets.token_hex(1)  # 25 bayt = 50 belgi

print("=== SIZNING FLASK_SECRET_KEY ===")
print(key)
print("=================================")
print(f"Uzunligi: {len(key)} belgi")

# Ishlab chiqaruvchi: Blip
