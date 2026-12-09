"""Jalankan sekali saat online: python unduh_gambar.py
Menyimpan semua ilustrasi ke assets/img agar aplikasi bisa dipakai offline."""
import json, pathlib, urllib.request

root = pathlib.Path(__file__).resolve().parent
daftar = json.loads((root / "assets" / "gambar.json").read_text(encoding="utf-8"))
tujuan = root / "assets" / "img"
tujuan.mkdir(parents=True, exist_ok=True)
gagal = 0
for nama, url in daftar.items():
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=30) as r:
            (tujuan / nama).write_bytes(r.read())
        print("OK   ", nama)
    except Exception as e:
        gagal += 1
        print("GAGAL", nama, e)
print(f"Selesai. {len(daftar) - gagal} berhasil, {gagal} gagal.")
