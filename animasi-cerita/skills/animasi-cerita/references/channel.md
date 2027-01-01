# Channel

## Identitas
Nama pendek, mudah dieja saat didengar, tidak memuat nama akun lain. Tokoh tetap, satu gaya garis, satu huruf di semua video; yang berganti adalah masalah, tempat, dan warnanya. Warga bawaan ada di `semesta.md`. Setelah user menyebut nama channel, isi `merk.json` (`nama`, `tanda` seperti "@namachannel", warna takarir) dan simpan ke memori supaya chat berikutnya langsung memakainya.

## Bagian dan jadwal
- Cerita bersambung: 3 bagian di malam yang sama, lalu versi lengkap. @kacaurus menayangkan jam 18.00, 19.00, 20.00 WIB dan versi lengkap jam 12.00 besoknya; tayangan tengahnya 2,75 juta untuk bagian 1, turun ke 1,6 dan 1,3, lalu 2,0 untuk versi lengkap. Jadi bagian 1 harus paling kuat, dan versi lengkap layak dibuat (gabungkan ketiga naskahnya, buang kalimat pengulang).
- Dua bagian: bagian 1 berhenti sesudah tokohnya memutuskan, sebelum hasilnya terlihat; bagian 2 tayang besoknya. Dua lanjutan drama @nirnalar_official ditonton jutaan kali dalam sehari karena bagian pertamanya berhenti begitu. Tulis dan periksa kedua naskahnya sebelum bagian 1 tayang.
- Cerita utuh: satu video sehari pada jam yang sama. Jam terbanyak di akun acuan ada di tabel terakhir laporan `pantau`.
- Cerita hari besar: 3 sampai 7 hari sebelum harinya.
- Jangan menyelipkan iklan di video cerita; di @ceritapantesan, pada masa yang sama, video beriklan ditonton sekitar sepertiga dari yang tidak.

## Paket unggah (`unggah.md` di folder proyek)
- **Tiga pilihan judul YouTube**, 30 sampai 60 huruf, memuat kejanggalannya ("Listrik Mati Tiap Jam 19.04, Kecuali Kamar Ini").
- **Caption: satu baris santai, seperti orang ngetik ke temannya, lalu tiga sampai lima tagar.** User menolak caption yang berisi ringkasan, tautan sumber, dan penafian. Contoh bentuk: "tetangga gue galak banget, tapi token gue kok nambah terus 😭 #ceritaanimasi #kontrakan9pintu". Boleh berupa ucapan tokoh yang protes.
- Jangan membocorkan jawabannya di judul, caption, atau sampul.
- Sumber ilmu disimpan di `sumber.md` untuk user, tidak ditempel di caption. Label konten AI dipasang lewat pengaturan platform saat mengunggah.
- Komentar sematan: satu pertanyaan yang membelah dua kubu.
- Gambar sampul: `node alat/lihat.mjs <detik>` pada muka paling emosional bersama benda yang janggal.

## Sesudah tayang
Setelah 5 video atau seminggu: `python3 $S/scripts/riset.py sendiri @akunuser`. Bandingkan yang teratas dan terbawah, tulis satu kalimat pelajaran, simpan ke memori. Cara membaca kurva penonton ada di `riset.md` bagian "Akun user sendiri". Penonton hilang di detik 3: ganti kalimat pertama. Hilang di tengah: benangnya putus. Ditonton tapi tidak dibagikan: kurang lucu, kurang dekat, atau tidak ada yang bisa ditandai.

## Aturan platform
Menurut pemberitaan Juli 2026, YouTube tidak memonetisasi konten massal yang berulang dan generik, tetapi memakai AI tidak dilarang selama videonya orisinal dan bernilai. Karena itu: naskah baru tiap video, riset sungguhan, jangan mengunggah variasi dari video yang sama. Jawab pertanyaan konten sintetis dengan jujur saat mengunggah, di YouTube maupun label konten buatan AI di TikTok; periksa aturan terbaru saat itu.
Sumber: https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/ dan https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/

Jangan menjanjikan jumlah tayangan kepada user.
