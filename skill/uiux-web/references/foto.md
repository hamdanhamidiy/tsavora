# Foto

Foto asli usaha selalu menang: tempatnya, orangnya, barangnya, walau difoto dengan HP. Minta 3 sampai 6 foto di awal. Selama belum ada, pakai daftar di bawah dan tulis di laporan akhir bahwa foto itu contoh yang harus diganti.

## Memakai daftar ini

Tiap kode adalah satu foto Unsplash yang alamatnya sudah dicoba dan gambarnya sudah dilihat. Lisensinya mengizinkan pemakaian komersial.

```html
<img src="https://images.unsplash.com/photo-KODE?w=1600&q=75&auto=format" alt="apa yang terlihat">
```

- Lebar: `w=1800` untuk foto selebar layar, `w=900` untuk kartu, `w=500` untuk foto kecil.
- Potong tegak: tambahkan `&h=1200&fit=crop`. Sisi yang dipertahankan: `&crop=top`, `left`, `faces`.
- Pakai hanya kode dari daftar ini atau yang alamatnya sudah kamu buka. Kode yang dikarang menghasilkan gambar rusak, dan `periksa.mjs` akan menggagalkannya.
- Foto pemandangan dan gedung dipakai hanya bila tempatnya benar. Usaha di Batu tidak memakai foto Gunung Fuji.
- Foto orang di daftar adalah model. Jangan diberi nama, jabatan, atau kutipan testimoni.
- Simpan sebagai berkas lokal sebelum halaman tayang kalau alatmu bisa mengunduh.

## Membuat foto dari sumber berbeda terasa satu keluarga

1. Pilih foto dengan arah cahaya dan suhu warna yang mirip. Tiga foto hangat dan satu foto biru akan terlihat campur aduk.
2. Satu resep warna untuk semuanya: `.foto img{filter:saturate(.85) contrast(1.05)}`.
3. Satu foto sangat besar lebih kuat daripada enam foto kecil.
4. Teks di atas foto berada di bagian yang tenang, dengan gradasi di belakangnya: `.latar::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 40%,rgb(0 0 0/.7))}`.

## Foto potongan (latar transparan)

`produk`, `jasa`, dan `energi` memakai benda tanpa latar. Cara membuatnya: hapus latar lewat alat apa pun yang ada (remove.bg, Photoshop, Canva, `rembg`), simpan sebagai WebP transparan setinggi 1200 sampai 1600px. Contoh siap pakai di `assets/kerangka/foto/`: `angkat`, `cangkir`, `headphone`, `patung`.

Kalau user memakai pembuat gambar AI, minta dengan kalimat ini: "foto studio [barang], tampak tiga perempat dari depan, lampu lembut dari kiri atas, latar putih polos, seluruh barang terlihat, tanpa tulisan". Lihat hasilnya dulu: jari, tulisan, dan bentuk barang harus benar. Gambar AI tidak dipakai untuk tempat usaha, orang, atau hasil kerja yang akan dikira nyata oleh pembeli.

## Daftar kode per bidang

**Kopi dan kafe.** tiga latte `1495474472287-4d71bcdd2085`, latte dan tanaman `1509042239860-f550ce710b93`, biji kopi `1447933601403-0c6688de566e`, alat espresso `1497935586351-b67a49e012bf`, kafe kayu `1521017432531-fbd92d768814`, seduh manual `1442512595331-e89e73853f31`, kafe pinggir jalan `1559925393-8be0ec4767c8`, bar kafe `1453614512568-c4024d13c247`, espresso berbayang `1559496417-e7f25cb247f3`, kopi hitam `1514432324607-a09d9b4aefdd`, es kopi `1461023058943-07fcbe16d735`, barista bekerja `1558618666-fcd25c85cd64`

**Roti dan kue.** roti `1509440159596-0249088772ff`, croissant `1555507036-ab1f4038808a`, kue cokelat `1578985545062-69928b1d9587`, kue lapis `1571115177098-24ec42ed204d`, donat `1551024601-bec78aea704b`, puding stroberi `1488477181946-6428a0291777`, cokelat `1606312619070-d48b4c652a52`, cokelat dari dekat `1549007994-cb92caebd54b`

**Restoran.** ruang restoran `1517248135467-4c7edcad34c4`, piring fine dining `1414235077428-338989a2e8c0`, piring daging `1504674900247-0877df9cc836`, pizza `1565299624946-b28f40a0ae38`, nasi goreng `1512058564366-18510be2db19`, panggangan `1555939594-58d7cb561ad1`, salad `1546069901-ba9599a7e63c`, meja restoran `1555396273-367ea4eb4db5`, ruang makan `1552566626-52f8b828add9`, orang makan bersama `1528605248644-14dd04022da1`, teras tepi laut `1559339352-11d035aa65de`, dua orang memasak `1556909114-f6e7ad7d3136`, perempuan memasak `1556911220-e15b29be8c8f`

**Hotel dan vila.** vila berkolam `1600596542815-ffad4c1539a9`, vila berkolam `1512917774080-9991f1c4c750`, vila berkolam `1613490493576-7fde63acd811`, kolam dan kayu `1566073771259-6a8506099945`, resort tropis `1520250497591-112f2f40a3f4`, kamar pagi sisi kiri `1582719478250-c89cae4dc85b`, kolam malam `1571896349842-33c89424de2d`, kolam tepi laut `1540541338287-41700207dee6`, dek kolam laut `1584132967334-10e028bd69f7`, kamar kayu `1611892440504-42a792e24d32`, kamar hotel `1590490360182-c33d57733427`, kamar hotel `1631049307264-da0ec9d70304`, kamar kaca `1578683010236-d716f9a3f461`, kamar pagi sisi kanan `1584132915807-fd1f5fbc078f`

**Wisata Indonesia.** Ulun Danu Bali (tegak) `1537996194471-e657df975ab4`, Tanah Lot senja `1518548419970-58e3b4079ab2`, sawah Tegalalang `1555400038-63f5ba517a47`, Ulun Danu siang `1544644181-1484b3fdfc62`, Bundaran HI Jakarta `1555899434-94d1368aa7af`, Bromo berkabut `1588668214407-6ea9a6d8c272`, Bromo senja `1505993597083-3bd19fb75e57`, Raja Ampat `1516690561799-46d8f74f9abf`, Raja Ampat `1570789210967-2cac24afeb00`, tebing pantai (tegak) `1573790387438-4da905039392`, sawah pagi `1558005530-a7958896ec60`, pantai Penida `1577717903315-1691ae25ab3f`, Borobudur dan pengunjung `1584810359583-96fc3448beaa`, stupa Borobudur `1596402184320-417e7178b2cd`

**Alam.** pegunungan bersalju `1506905925346-21bda4d32df4`, danau pegunungan Italia `1501785888041-af3ef285b470`, bukit hijau Skotlandia `1470071459604-3b5ec3a7fe05`, hutan bercahaya `1441974231531-c6227db76b6e`, jembatan di hutan `1447752875215-b2761acb3c5d`, pantai senja `1507525428034-b723cf961d3e`, pantai dan palem `1519046904884-53103b34b206`, Gunung Fuji Jepang `1589308078059-be1415eab4c3`, aurora `1604608672516-f1b9b1d37076`, gunung dan sawah malam (tegak) `1536152470836-b943b246224c`, atap dan bukit `1445019980597-93fa8acb246c`

**Properti dan interior.** rumah modern senja `1600585154340-be6161a56a0c`, ruang tamu `1600607687939-ce8a6c25118c`, rumah kayu `1600566753190-17f0baa2a6c3`, rumah modern `1600585154526-990dced4db0d`, rumah modern `1600047509807-ba8f99d2cdde`, ruang tamu dan tanaman `1600210492486-724fe5c67fb0`, ruang TV `1594026112284-02bb6f3352fe`, ruang putih `1481277542470-605612bd2d61`, dapur `1574739782594-db4ead022697`, dapur `1484154218962-a197022b5858`, sofa hijau `1555041469-a586c61ea9bc`, kursi kuning `1586023492125-27b2c045efd7`, kursi putih `1567538096630-e0c55bd6374c`, kursi kayu `1506439773649-6e0eb8cfb237`

**Arsitek dan konstruksi.** gedung kuning `1565043589221-1a6fd9ae45c7`, gambar kerja `1503387762-592deb58ef4e`, konstruksi `1541888946425-d81bb19240f5`, pekerja konstruksi `1504307651254-35680f356dfd`, gedung `1582407947304-fd86f028f716`, gedung `1486406146926-c627a92ad1ab`, rumah mini dan kunci `1560518883-ce09059eeffa`, rumah mini dan kaca pembesar `1560520653-9e0e4c89eb11`

**Klinik dan kesehatan.** dokter `1582750433449-648ed127bb54`, dokter `1559839734-2b71ea197ec2`, dokter `1612349317150-e413f6a5b16d`, resepsionis klinik `1519494026892-80bbd2d6fd0d`, dokter dan ponsel `1576091160399-112ba8d25d1d`, rontgen gigi `1588776814546-1ffcf47267a5`, dokter gigi `1606811841689-23dfddce3e95`, ruang gigi `1629909613654-28e377c37b09`

**Spa dan kecantikan.** spa `1540555700478-4be289fbecef`, pijat `1544161515-4ab6ce6db874`, perawatan wajah `1570172619644-dfd03ed5d881`, perawatan wajah `1512290923902-8a9f81dc236c`, perawatan wajah `1596755389378-c31d21fd1273`, serum berbayang `1608571423902-eed4a5ad8108`, alat rias `1596462502278-27bfdc403348`, kuas rias `1516975080664-ed2fc6a32937`, salon `1560066984-138dadb4c035`, rambut `1522337360788-8b13dee7a37e`

**Hukum, kantor, konsultan.** patung keadilan `1589829545856-d10d557cf95f`, perpustakaan hukum `1505664194779-8beaceb93744`, kantor `1497366216548-37526070297c`, kantor `1497366811353-6870744d04b2`, rapat `1600880292203-757bb62b4baf`, rapat `1521737604893-d14cc237f11d`, bekerja bersama `1522071820081-009f0129c71c`, bekerja bersama `1454165804606-c3d57bc86b40`, kursi kantor `1524758631624-e2822e304c36`, menulis `1434030216411-0b793f4b4173`

**Sekolah dan buku.** siswa di perpustakaan `1427504494785-3a9ca7044f45`, apel dan buku `1503676260728-1c00da094a0b`, kelas `1509062522246-3755977927d7`, kelas `1580582932707-520aed937b7b`, buku `1456513080510-7bf3a84b82f8`

**Pabrik, teknik, energi.** mengelas `1504328345606-18bbc8c9d7d1`, teknisi pabrik `1581091226825-a6a2a5aee158`, teknisi mesin `1581092160607-ee22621dd758`, kincir angin `1466611653911-95081537e5b7`, panel surya `1509391366360-2e959784a276`, panel surya `1508514177221-188b1cf16e9d`, tiang listrik `1473341304170-971dccb5ac1e`, tukang listrik `1621905251189-08b45d6a269e`, pipa `1607472586893-edb57bdc0e39`, pembersih jendela `1581578731548-c64695cc6952`

**Gym dan olahraga.** rak dumbel `1534438327276-14e5300c3a48`, latihan perut `1571019613454-1cb2f99b2d8b`, mengangkat barbel `1517836357463-d25dfeac3438`, dumbel `1583454110551-21f2fa2afe61`, binaragawan `1581009146145-b5ef050c2e1e`, latihan barbel `1541534741688-6078c6bfb5c5`, lari di tangga `1476480862126-209bfaa8edc8`, siluet pelari `1552674605-db6ffd4facb5`, garis start `1461896836934-ffe607ba8211`

**Barbershop.** cukur jenggot `1503951914875-452162b0f3f1`, ruang barbershop `1585747860715-2ba37e788b70`, barber bekerja `1605497788044-5a32c7078486`

**Fashion.** berbelanja `1483985988355-763728e1935b`, celana kuning `1515886657613-9f3515b0c78f`, rak baju `1490481651871-ab68de25d43d`, mantel biru di Milan `1539109136881-3be0616acf4b`, latar kuning `1469334031218-e382a71b716b`, gaun bunga `1496747611176-843222e1e57c`, mantel gelap `1485968579580-b6d095142e6e`, rajutan `1434389677669-e08b4cac3105`, kaos putih polos `1521572163474-6864f9cf17ab`

**Produk dan gawai.** jam putih `1523275335684-37898b6baf30`, headphone kuning `1505740420928-5e560c06d30e`, headphone `1583394838336-acd977736f90`, headphone `1546435770-a3e426bf472b`, headphone `1484704849700-f032a568e944`, earbud `1606220588913-b3aacb4d2f46`, kado berpita `1607344645866-009c320b63e0`, gelembung berwarna `1550684848-fac1c5b4e853`

**Aplikasi dan kerja.** dasbor di layar `1460925895917-afdab827c52f`, dasbor di layar `1551288049-bebda4e38f71`, bekerja di laptop `1519389950473-47ba0277781c`, bekerja di laptop `1531482615713-2afd69097998`, bekerja di laptop `1516321318423-f06f85e504b3`, kasir toko `1556742049-0cfed4f6a45d`

**Kerajinan dan keramik.** vas gelap `1565193566173-7a0ee3dbe261`, tangan dan gerabah `1493106641515-6b5631de4bb9`, piring keramik `1578749556568-bc2c40e68b61`, gelas keramik `1610701596007-11502861dcfa`, botol dan cangkir tanah `1525974160448-038dacadcc71`, vas krem `1612196808214-b8e1d6145a8c`, galeri seni `1518998053901-5348d3961a04`

**Pernikahan dan acara.** pengantin `1519741497674-611481863552`, meja pesta `1511795409834-ef04bbd61622`, cincin `1465495976277-4387d4b0b4c6`, konser `1492684223066-81342ee5ff30`, konser `1470229722913-7c0e2dbbafd3`, penari balet `1516737488405-7b6d6868fad3`

**Hewan dan tanaman.** anjing beagle `1543466835-00a7907e9de1`, kucing `1514888286974-6c03e2ca1dba`, anjing `1587300003388-59208cc962cb`, tanah dan sekop `1416879595882-3373a0480b5b`, sukulen `1485955900006-10f4d324d411`, meja dan tanaman `1530018607912-eff2daa1bac4`

**Potret orang.** potret `1507003211169-0a1dd7228f2d`, potret `1494790108377-be9c29b29330`, potret `1500648767791-00dcc994a43e`, potret `1534528741775-53994a69daeb`, perempuan berpakaian kerja `1573496359142-b8d87734a5a2`, laki-laki berjas `1560250097-0b93528c311a`
