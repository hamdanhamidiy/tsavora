# Skill uiux-web

Membuat web usaha yang utuh dari satu kalimat. AI mulai dari halaman yang sudah jadi, mengisinya dengan fakta usaha, lalu memeriksanya sampai lolos. Halaman yang sepi, datar, atau patah saat digulir ditolak pemeriksa.

| Berkas | Untuk |
|---|---|
| `uiux-web.zip` | dipasang di ChatGPT, Gemini, dan Claude |
| `uiux-web/` | dipasang di Antigravity, Codex, Claude Code, Cursor |
| `uiux-web-untuk-chat.md` | dilampirkan ke AI yang tidak punya fitur skill |
| `uiux-web/assets/bengkel.html` | dibuka di HP atau laptop untuk memeriksa dan menyatukan halaman |

## Pasang

| AI | Cara |
|---|---|
| **Antigravity** | salin folder `uiux-web` ke `.agents/skills/` di proyek, atau `~/.gemini/config/skills/` untuk semua proyek |
| **Codex CLI** | salin folder `uiux-web` ke `.agents/skills/` di proyek, atau `~/.agents/skills/` |
| **Claude Code** | salin folder `uiux-web` ke `~/.claude/skills/` |
| **ChatGPT** | unggah `uiux-web.zip` di menu Skills, lalu ketik `@` dan pilih uiux-web |
| **Gemini** | buka gemini.google.com di laptop, unggah `uiux-web.zip` di menu Skills. Skrip yang butuh internet tidak jalan di sana, jadi periksa hasilnya dengan `bengkel.html` |
| **AI lain, atau dari HP** | lampirkan `uiux-web-untuk-chat.md`, tulis permintaan di pesan yang sama |

Menu tiap AI sering berubah. Kalau menunya tidak ada, cara terakhir selalu bisa.

## Pakai

Contoh permintaan yang menghasilkan halaman paling khas:

> Bikin web Kopi Lereng di Batu. Kebun sendiri 1,2 hektar, dijemur 14 hari, roasting tiap Rabu, buka 06.30, cuma 18 kursi. Kopi susu Rp22.000. Pesan lewat WA 08xx. Fotonya terlampir.

Lima fakta itu lebih berpengaruh daripada kata "modern", "elegan", atau "wah".

## Dari HP atau AI chat

1. Lampirkan `uiux-web-untuk-chat.md`, kirim permintaan.
2. Salin kode HTML yang dibalas.
3. Buka `bengkel.html` di browser, tempel kodenya, masukkan foto, ketuk **Periksa halaman**.
4. Kalau ada yang wajib diperbaiki, ketuk **Salin laporan untuk AI** dan tempel ke chat. Ulangi sampai lolos.
5. Ketuk **Unduh satu berkas**.

## Lihat contohnya

Klik dua kali berkas mana pun di `uiux-web/assets/kerangka/`: `rasa`, `jasa`, `tempat`, `produk`, `energi`, `editorial`, `sinematik`, `aplikasi`. Contoh 3D perlu server: jalankan `python3 -m http.server 8000` di `skill/uiux-web/assets`, lalu buka http://localhost:8000/contoh-3d.html.

Foto di kerangka berasal dari Unsplash dan hanya contoh. Nama usaha, harga, dan nomornya karangan.

## Mengubah skill

Setelah mengubah apa pun di `uiux-web/` atau `alat/`, jalankan `python3 skill/alat/bangun.py` untuk membuat ulang `bengkel.html`, versi chat, dan zip. Lalu lakukan uji di `uji.md`.
