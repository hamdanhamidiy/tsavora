# Skill uiux-web

Panduan untuk AI agar membuat web berkelas studio dari perintah pendek, termasuk web 3D interaktif.

- `uiux-web/SKILL.md`: alur kerja, tujuh arah desain, komponen, daftar periksa
- `uiux-web/references/`: panduan web 3D dan catatan teknis situs rujukan
- `uiux-web/assets/`: mesin 3D (`mesin3d.js`, `mesin3d.css`) dan halaman contoh
- `uiux-web/scripts/gabung.py`: menggabungkan halaman 3D menjadi satu berkas HTML
- `uiux-web-untuk-chat.md`: versi satu berkas untuk AI yang hanya bisa chat

## Pasang

- **Antigravity**: salin folder `uiux-web` ke `.agents/skills/` di proyek, atau `~/.gemini/config/skills/` untuk semua proyek.
- **Claude Code**: salin folder `uiux-web` ke `~/.claude/skills/`.
- **ChatGPT**: unggah zip folder `uiux-web` di menu Skills. Kalau menunya tidak ada, lampirkan `uiux-web-untuk-chat.md`.

## Lihat contohnya

```
cd skill/uiux-web/assets
python3 -m http.server 8000
```

Lalu buka http://localhost:8000/contoh-3d.html.
