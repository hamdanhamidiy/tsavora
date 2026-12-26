# Tulisan Gak Ikut Dikubur (Suara Berkelas #261, bareng Ahmad Fuadi)
Dibuat dengan skill edit-video-pro. `S` = folder skill itu. Semua perintah dari folder ini. Hasil 1080p.

1. `bash $S/scripts/siapkan.sh .` (paket, efek cahaya)
2. `python3 musik.py` lalu `python3 suara.py && python3 $S/scripts/mix.py`
3. `python3 $S/scripts/footage.py` (olah footage)
4. `node cek.mjs`, `node still.mjs <detik...>`, `node render.mjs --skala 1`, `python3 $S/scripts/gabung.py`, `python3 $S/scripts/qc.py`

Foto siap pakai ada di `media/gambar` (sumber di `SUMBER.txt`, semuanya Pexels kecuali patung). Beberapa potongan sudah dibersihkan dengan tangan: jangan ditimpa `foto.py`. Foto patung Averroes: Wikimedia Commons, domain publik. `src/peta.ts` dari Natural Earth (domain publik). 
