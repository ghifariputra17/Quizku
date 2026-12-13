 const defaultSoal = [
  // KATEGORI 1: JARINGAN KOMPUTER
  {id:1,kategori:"Jaringan Komputer",pertanyaan:"Apa fungsi utama router?",opsi:{A:"Menghubungkan jaringan berbeda",B:"Mencetak dokumen",C:"Menyimpan data",D:"Menampilkan gambar"},jawaban:"A"},
  {id:2,kategori:"Jaringan Komputer",pertanyaan:"Apa kepanjangan LAN?",opsi:{A:"Large Area Network",B:"Local Area Network",C:"Long Access Network",D:"Linked Area Node"},jawaban:"B"},
  {id:3,kategori:"Jaringan Komputer",pertanyaan:"Perangkat yang menghubungkan beberapa perangkat dalam LAN adalah?",opsi:{A:"Scanner",B:"Printer",C:"Switch",D:"Monitor"},jawaban:"C"},
  {id:4,kategori:"Jaringan Komputer",pertanyaan:"Apa fungsi DNS?",opsi:{A:"Menerjemahkan nama domain menjadi alamat IP",B:"Menghapus virus",C:"Mengatur daya listrik",D:"Menyimpan halaman web"},jawaban:"A"},
  {id:5,kategori:"Jaringan Komputer",pertanyaan:"Apa kepanjangan WAN?",opsi:{A:"Wireless Access Network",B:"Wide Area Network",C:"Web Area Node",D:"Wired Access Number"},jawaban:"B"},
  {id:6,kategori:"Jaringan Komputer",pertanyaan:"Perintah untuk menguji konektivitas jaringan adalah?",opsi:{A:"mkdir",B:"copy",C:"ping",D:"format"},jawaban:"C"},
  {id:7,kategori:"Jaringan Komputer",pertanyaan:"Perangkat yang menghubungkan komputer ke jaringan disebut?",opsi:{A:"NIC",B:"CPU",C:"RAM",D:"GPU"},jawaban:"A"},
  {id:8,kategori:"Jaringan Komputer",pertanyaan:"Apa fungsi modem?",opsi:{A:"Mencetak data",B:"Mengubah sinyal agar dapat dikirim melalui media komunikasi",C:"Menghapus cache",D:"Mengatur folder"},jawaban:"B"},
  {id:9,kategori:"Jaringan Komputer",pertanyaan:"Topologi dengan satu perangkat pusat disebut?",opsi:{A:"Ring",B:"Bus",C:"Star",D:"Mesh"},jawaban:"C"},
  {id:10,kategori:"Jaringan Komputer",pertanyaan:"Apa kepanjangan MAN?",opsi:{A:"Metropolitan Area Network",B:"Main Access Network",C:"Multiple Area Node",D:"Managed Analog Network"},jawaban:"A"},
  {id:11,kategori:"Jaringan Komputer",pertanyaan:"Apa fungsi firewall?",opsi:{A:"Mempercepat monitor",B:"Mengatur dan menyaring lalu lintas jaringan",C:"Mencetak dokumen",D:"Mengganti alamat email"},jawaban:"B"},
  {id:12,kategori:"Jaringan Komputer",pertanyaan:"Protokol untuk mengakses halaman web adalah?",opsi:{A:"FTP",B:"SMTP",C:"HTTP",D:"DHCP"},jawaban:"C"},
  {id:13,kategori:"Jaringan Komputer",pertanyaan:"Apa fungsi DHCP?",opsi:{A:"Memberikan alamat IP secara otomatis",B:"Menerjemahkan domain",C:"Mengirim email",D:"Mengelola file"},jawaban:"A"},
  {id:14,kategori:"Jaringan Komputer",pertanyaan:"Jaringan yang mencakup area sangat kecil seperti ruangan disebut?",opsi:{A:"WAN",B:"PAN",C:"MAN",D:"GAN"},jawaban:"B"},
  {id:15,kategori:"Jaringan Komputer",pertanyaan:"Perangkat yang memperkuat atau meneruskan sinyal jaringan adalah?",opsi:{A:"Keyboard",B:"Scanner",C:"Repeater",D:"Printer"},jawaban:"C"},
  {id:16,kategori:"Jaringan Komputer",pertanyaan:"Apa kepanjangan ISP?",opsi:{A:"Internet Service Provider",B:"Internal System Protocol",C:"Internet Security Program",D:"Integrated Server Port"},jawaban:"A"},
  {id:17,kategori:"Jaringan Komputer",pertanyaan:"Protokol yang umum digunakan untuk mengirim email adalah?",opsi:{A:"DNS",B:"SMTP",C:"DHCP",D:"ARP"},jawaban:"B"},
  {id:18,kategori:"Jaringan Komputer",pertanyaan:"Apa fungsi alamat MAC?",opsi:{A:"Menamai situs web",B:"Menentukan port aplikasi",C:"Mengidentifikasi antarmuka jaringan",D:"Mengatur resolusi layar"},jawaban:"C"},
  {id:19,kategori:"Jaringan Komputer",pertanyaan:"Kabel jaringan yang umum digunakan pada Ethernet adalah?",opsi:{A:"UTP",B:"HDMI",C:"VGA",D:"USB"},jawaban:"A"},
  {id:20,kategori:"Jaringan Komputer",pertanyaan:"Apa arti bandwidth dalam jaringan?",opsi:{A:"Jarak kabel",B:"Kapasitas transfer data",C:"Jumlah komputer",D:"Jenis perangkat"},jawaban:"B"},

  // KATEGORI 2: IPv4 & IPv6
  {id:21,kategori:"IPv4 & IPv6",pertanyaan:"Berapa panjang alamat IPv4?",opsi:{A:"16 bit",B:"32 bit",C:"64 bit",D:"128 bit"},jawaban:"B"},
  {id:22,kategori:"IPv4 & IPv6",pertanyaan:"Berapa panjang alamat IPv6?",opsi:{A:"32 bit",B:"64 bit",C:"128 bit",D:"256 bit"},jawaban:"C"},
  {id:23,kategori:"IPv4 & IPv6",pertanyaan:"IPv4 ditulis dalam berapa kelompok angka desimal?",opsi:{A:"2",B:"4",C:"6",D:"8"},jawaban:"B"},
  {id:24,kategori:"IPv4 & IPv6",pertanyaan:"Pemisah kelompok pada alamat IPv6 adalah?",opsi:{A:"Titik",B:"Koma",C:"Titik dua",D:"Garis miring"},jawaban:"C"},
  {id:25,kategori:"IPv4 & IPv6",pertanyaan:"Mengapa IPv6 dikembangkan?",opsi:{A:"Mengatasi keterbatasan alamat IPv4",B:"Menghapus router",C:"Mengganti kabel",D:"Mengurangi keamanan"},jawaban:"A"},
  {id:26,kategori:"IPv4 & IPv6",pertanyaan:"Bilangan yang digunakan dalam penulisan IPv4 adalah?",opsi:{A:"Biner saja",B:"Desimal",C:"Romawi",D:"Oktal saja"},jawaban:"B"},
  {id:27,kategori:"IPv4 & IPv6",pertanyaan:"IPv6 menggunakan sistem bilangan?",opsi:{A:"Desimal saja",B:"Romawi",C:"Heksadesimal",D:"Oktal"},jawaban:"C"},
  {id:28,kategori:"IPv4 & IPv6",pertanyaan:"Berapakah jumlah bit dalam satu oktet IPv4?",opsi:{A:"8 bit",B:"16 bit",C:"32 bit",D:"64 bit"},jawaban:"A"},
  {id:29,kategori:"IPv4 & IPv6",pertanyaan:"Berapakah jumlah oktet pada alamat IPv4?",opsi:{A:"2",B:"4",C:"6",D:"8"},jawaban:"B"},
  {id:30,kategori:"IPv4 & IPv6",pertanyaan:"Manakah contoh alamat IPv4 yang benar?",opsi:{A:"192.168.1.10",B:"192.168.1.300",C:"192.168.1",D:"192.168.-1.2"},jawaban:"A"},
  {id:31,kategori:"IPv4 & IPv6",pertanyaan:"Manakah karakter yang digunakan dalam alamat IPv6?",opsi:{A:"A sampai F dan angka 0 sampai 9",B:"Huruf G sampai Z saja",C:"Tanda seru",D:"Spasi"},jawaban:"A"},
  {id:32,kategori:"IPv4 & IPv6",pertanyaan:"Alamat IPv4 terdiri dari berapa bit?",opsi:{A:"8",B:"16",C:"32",D:"128"},jawaban:"C"},
  {id:33,kategori:"IPv4 & IPv6",pertanyaan:"Alamat IPv6 terdiri dari berapa kelompok heksadesimal penuh?",opsi:{A:"4",B:"6",C:"8",D:"16"},jawaban:"C"},
  {id:34,kategori:"IPv4 & IPv6",pertanyaan:"Apa fungsi notasi :: pada IPv6?",opsi:{A:"Mengganti kelompok nol yang berurutan",B:"Menambah alamat IP",C:"Menandai alamat publik",D:"Memisahkan port"},jawaban:"A"},
  {id:35,kategori:"IPv4 & IPv6",pertanyaan:"Protokol IP bekerja pada lapisan OSI?",opsi:{A:"Physical",B:"Data Link",C:"Network",D:"Application"},jawaban:"C"},
  {id:36,kategori:"IPv4 & IPv6",pertanyaan:"Apa kepanjangan IP?",opsi:{A:"Internet Protocol",B:"Internal Program",C:"Interface Port",D:"Integrated Process"},jawaban:"A"},
  {id:37,kategori:"IPv4 & IPv6",pertanyaan:"IPv4 menggunakan pemisah antaroktет berupa?",opsi:{A:"Titik",B:"Titik dua",C:"Tanda pagar",D:"Garis bawah"},jawaban:"A"},
  {id:38,kategori:"IPv4 & IPv6",pertanyaan:"Manakah keunggulan IPv6 dibandingkan IPv4?",opsi:{A:"Ruang alamat lebih besar",B:"Tidak membutuhkan jaringan",C:"Hanya bisa digunakan offline",D:"Tidak memiliki alamat"},jawaban:"A"},
  {id:39,kategori:"IPv4 & IPv6",pertanyaan:"Apa jenis alamat IP yang dapat digunakan untuk komunikasi ke banyak penerima dalam satu grup?",opsi:{A:"Unicast",B:"Multicast",C:"Loopback",D:"Broadcast IPv6"},jawaban:"B"},
  {id:40,kategori:"IPv4 & IPv6",pertanyaan:"Apakah IPv6 menggunakan broadcast seperti IPv4?",opsi:{A:"Ya, selalu",B:"Tidak, IPv6 menggunakan multicast untuk fungsi tersebut",C:"Hanya di internet",D:"Hanya pada server"},jawaban:"B"},

  // KATEGORI 3: MODEL OSI
  {id:41,kategori:"Model OSI",pertanyaan:"Berapa jumlah lapisan model OSI?",opsi:{A:"4",B:"5",C:"6",D:"7"},jawaban:"D"},
  {id:42,kategori:"Model OSI",pertanyaan:"Lapisan OSI yang menangani pengalamatan IP adalah?",opsi:{A:"Physical",B:"Data Link",C:"Network",D:"Application"},jawaban:"C"},
  {id:43,kategori:"Model OSI",pertanyaan:"Lapisan yang mengirimkan bit melalui media fisik adalah?",opsi:{A:"Physical",B:"Session",C:"Transport",D:"Presentation"},jawaban:"A"},
  {id:44,kategori:"Model OSI",pertanyaan:"TCP dan UDP bekerja pada lapisan?",opsi:{A:"Network",B:"Transport",C:"Data Link",D:"Physical"},jawaban:"B"},
  {id:45,kategori:"Model OSI",pertanyaan:"Lapisan yang berhubungan dengan alamat MAC adalah?",opsi:{A:"Application",B:"Session",C:"Data Link",D:"Transport"},jawaban:"C"},
  {id:46,kategori:"Model OSI",pertanyaan:"Lapisan paling dekat dengan pengguna adalah?",opsi:{A:"Physical",B:"Network",C:"Transport",D:"Application"},jawaban:"D"},
  {id:47,kategori:"Model OSI",pertanyaan:"Apa tugas utama lapisan Presentation?",opsi:{A:"Mengatur format dan representasi data",B:"Mengirim sinyal listrik",C:"Menentukan rute IP",D:"Mengatur kabel"},jawaban:"A"},
  {id:48,kategori:"Model OSI",pertanyaan:"Lapisan Session bertugas untuk?",opsi:{A:"Mengelola sesi komunikasi",B:"Mengatur alamat MAC",C:"Mengirim bit",D:"Membagi jaringan"},jawaban:"A"},
  {id:49,kategori:"Model OSI",pertanyaan:"PDU pada lapisan Network disebut?",opsi:{A:"Bit",B:"Frame",C:"Packet",D:"Segment"},jawaban:"C"},
  {id:50,kategori:"Model OSI",pertanyaan:"PDU pada lapisan Data Link disebut?",opsi:{A:"Frame",B:"Packet",C:"Segment",D:"Data"},jawaban:"A"},
  {id:51,kategori:"Model OSI",pertanyaan:"PDU pada lapisan Physical disebut?",opsi:{A:"Packet",B:"Bit",C:"Frame",D:"Segment"},jawaban:"B"},
  {id:52,kategori:"Model OSI",pertanyaan:"Lapisan Transport bertanggung jawab atas?",opsi:{A:"Komunikasi end-to-end",B:"Kabel jaringan",C:"Alamat MAC",D:"Sinyal radio"},jawaban:"A"},
  {id:53,kategori:"Model OSI",pertanyaan:"Perangkat switch umumnya bekerja pada lapisan?",opsi:{A:"Physical",B:"Data Link",C:"Session",D:"Application"},jawaban:"B"},
  {id:54,kategori:"Model OSI",pertanyaan:"Router umumnya bekerja pada lapisan?",opsi:{A:"Network",B:"Presentation",C:"Session",D:"Physical"},jawaban:"A"},
  {id:55,kategori:"Model OSI",pertanyaan:"Lapisan OSI yang menangani enkripsi dan kompresi data secara konseptual adalah?",opsi:{A:"Presentation",B:"Physical",C:"Network",D:"Data Link"},jawaban:"A"},
  {id:56,kategori:"Model OSI",pertanyaan:"Urutan lapisan OSI dari bawah dimulai dari?",opsi:{A:"Application",B:"Transport",C:"Physical",D:"Session"},jawaban:"C"},
  {id:57,kategori:"Model OSI",pertanyaan:"HTTP termasuk protokol pada lapisan?",opsi:{A:"Application",B:"Network",C:"Physical",D:"Data Link"},jawaban:"A"},
  {id:58,kategori:"Model OSI",pertanyaan:"Apa kepanjangan OSI?",opsi:{A:"Open Systems Interconnection",B:"Online System Internet",C:"Open Server Interface",D:"Operating System Integration"},jawaban:"A"},
  {id:59,kategori:"Model OSI",pertanyaan:"Lapisan yang mengatur pengiriman data antarjaringan adalah?",opsi:{A:"Network",B:"Presentation",C:"Session",D:"Application"},jawaban:"A"},
  {id:60,kategori:"Model OSI",pertanyaan:"Apa manfaat model OSI?",opsi:{A:"Menjadi kerangka memahami komunikasi jaringan",B:"Menggantikan semua protokol",C:"Meningkatkan kapasitas RAM",D:"Menghapus alamat IP"},jawaban:"A"},

  // KATEGORI 4: ALAMAT IP
  {id:61,kategori:"Alamat IP",pertanyaan:"Alamat 127.0.0.1 disebut?",opsi:{A:"Broadcast",B:"Loopback",C:"Gateway",D:"Multicast"},jawaban:"B"},
  {id:62,kategori:"Alamat IP",pertanyaan:"Manakah contoh alamat IPv4 privat?",opsi:{A:"8.8.8.8",B:"1.1.1.1",C:"192.168.1.10",D:"9.9.9.9"},jawaban:"C"},
  {id:63,kategori:"Alamat IP",pertanyaan:"Apa fungsi subnet mask?",opsi:{A:"Memisahkan bagian network dan host",B:"Mengganti DNS",C:"Mengenkripsi data",D:"Mengatur monitor"},jawaban:"A"},
  {id:64,kategori:"Alamat IP",pertanyaan:"Alamat IP publik digunakan untuk?",opsi:{A:"Identitas yang dapat dirutekan di internet",B:"Mengatur keyboard",C:"Menyimpan file lokal",D:"Menghapus cache"},jawaban:"A"},
  {id:65,kategori:"Alamat IP",pertanyaan:"Alamat IP privat kelas C secara umum berada pada rentang?",opsi:{A:"10.0.0.0–10.255.255.255",B:"172.16.0.0–172.31.255.255",C:"192.168.0.0–192.168.255.255",D:"224.0.0.0–239.255.255.255"},jawaban:"C"},
  {id:66,kategori:"Alamat IP",pertanyaan:"Apa fungsi default gateway?",opsi:{A:"Jalur keluar menuju jaringan lain",B:"Menyimpan password",C:"Mengatur resolusi",D:"Menghapus paket"},jawaban:"A"},
  {id:67,kategori:"Alamat IP",pertanyaan:"Alamat 255.255.255.0 merupakan contoh?",opsi:{A:"Alamat MAC",B:"Subnet mask",C:"Alamat DNS",D:"Nomor port"},jawaban:"B"},
  {id:68,kategori:"Alamat IP",pertanyaan:"Apa yang dimaksud alamat IP statis?",opsi:{A:"Alamat yang ditetapkan secara manual atau tetap",B:"Alamat yang selalu berubah setiap detik",C:"Alamat tanpa angka",D:"Alamat khusus printer saja"},jawaban:"A"},
  {id:69,kategori:"Alamat IP",pertanyaan:"Apa yang dimaksud alamat IP dinamis?",opsi:{A:"Alamat yang diberikan otomatis, biasanya oleh DHCP",B:"Alamat yang tidak dapat dipakai",C:"Alamat MAC",D:"Alamat domain"},jawaban:"A"},
  {id:70,kategori:"Alamat IP",pertanyaan:"Alamat 0.0.0.0 sering digunakan untuk menunjukkan?",opsi:{A:"Alamat yang belum ditentukan atau semua antarmuka, tergantung konteks",B:"Alamat DNS publik",C:"Alamat multicast",D:"Alamat printer"},jawaban:"A"},
  {id:71,kategori:"Alamat IP",pertanyaan:"Apa fungsi DNS server pada konfigurasi jaringan?",opsi:{A:"Menerjemahkan nama domain ke alamat IP",B:"Mengatur kecepatan kipas",C:"Membagi partisi",D:"Mengubah MAC"},jawaban:"A"},
  {id:72,kategori:"Alamat IP",pertanyaan:"Alamat IP terdiri dari bagian?",opsi:{A:"Network dan host",B:"Nama dan password",C:"File dan folder",D:"Port dan kabel"},jawaban:"A"},
  {id:73,kategori:"Alamat IP",pertanyaan:"Apa fungsi DHCP server?",opsi:{A:"Mendistribusikan konfigurasi IP otomatis",B:"Menyaring email",C:"Membuat halaman web",D:"Mengelola printer saja"},jawaban:"A"},
  {id:74,kategori:"Alamat IP",pertanyaan:"Alamat 169.254.x.x pada IPv4 umumnya menunjukkan?",opsi:{A:"Alamat link-local/APIPA",B:"Alamat publik",C:"Alamat multicast",D:"Alamat loopback"},jawaban:"A"},
  {id:75,kategori:"Alamat IP",pertanyaan:"Apa arti CIDR /24?",opsi:{A:"24 bit digunakan sebagai prefiks jaringan",B:"24 perangkat wajib terhubung",C:"24 alamat publik",D:"24 port jaringan"},jawaban:"A"},
  {id:76,kategori:"Alamat IP",pertanyaan:"Perintah Windows untuk melihat konfigurasi IP adalah?",opsi:{A:"ipconfig",B:"mkdir",C:"dir",D:"tasklist"},jawaban:"A"},
  {id:77,kategori:"Alamat IP",pertanyaan:"Perintah Linux untuk melihat alamat IP modern adalah?",opsi:{A:"ip addr",B:"show file",C:"print ip",D:"open network"},jawaban:"A"},
  {id:78,kategori:"Alamat IP",pertanyaan:"Alamat broadcast IPv4 digunakan untuk?",opsi:{A:"Mengirim paket ke seluruh host pada subnet",B:"Mengirim email",C:"Mengatur DNS",D:"Menyimpan data"},jawaban:"A"},
  {id:79,kategori:"Alamat IP",pertanyaan:"Manakah alamat yang termasuk rentang privat 10/8?",opsi:{A:"10.1.2.3",B:"11.1.2.3",C:"172.40.1.1",D:"192.0.2.1"},jawaban:"A"},
  {id:80,kategori:"Alamat IP",pertanyaan:"Apa tujuan pengalamatan IP?",opsi:{A:"Mengidentifikasi perangkat pada jaringan IP",B:"Mengatur ukuran layar",C:"Mengganti sistem operasi",D:"Menghapus aplikasi"},jawaban:"A"},

    // KATEGORI 5: PRAKTIK ANSIBLE
  {id:81,kategori:"Praktik Ansible",pertanyaan:"Apa fungsi utama Ansible?",opsi:{A:"Otomatisasi konfigurasi dan pengelolaan sistem",B:"Mengedit gambar",C:"Membuat desain web",D:"Mengolah video"},jawaban:"A"},
  {id:82,kategori:"Praktik Ansible",pertanyaan:"Ansible umumnya menggunakan format file apa untuk playbook?",opsi:{A:"TXT",B:"YAML",C:"MP3",D:"PNG"},jawaban:"B"},
  {id:83,kategori:"Praktik Ansible",pertanyaan:"Apa nama file konfigurasi utama Ansible yang umum digunakan?",opsi:{A:"ansible.cfg",B:"index.html",C:"database.sql",D:"style.css"},jawaban:"A"},
  {id:84,kategori:"Praktik Ansible",pertanyaan:"Apa fungsi inventory dalam Ansible?",opsi:{A:"Menyimpan daftar host yang dikelola",B:"Menyimpan gambar",C:"Membuat akun email",D:"Mengatur tampilan terminal"},jawaban:"A"},
  {id:85,kategori:"Praktik Ansible",pertanyaan:"Perintah untuk memeriksa versi Ansible adalah?",opsi:{A:"ansible --version",B:"ansible --delete",C:"version ansible",D:"check ansible"},jawaban:"A"},
  {id:86,kategori:"Praktik Ansible",pertanyaan:"Apa fungsi playbook Ansible?",opsi:{A:"Mendefinisikan serangkaian tugas otomatis",B:"Menggambar diagram",C:"Memutar musik",D:"Menghapus sistem operasi"},jawaban:"A"},
  {id:87,kategori:"Praktik Ansible",pertanyaan:"Apa arti istilah idempotent dalam Ansible?",opsi:{A:"Hasil akhir tetap sama saat tugas dijalankan berulang",B:"Tugas selalu gagal",C:"Tugas hanya berjalan sekali",D:"Tugas menghapus semua file"},jawaban:"A"},
  {id:88,kategori:"Praktik Ansible",pertanyaan:"Format penulisan pasangan kunci dan nilai pada YAML menggunakan?",opsi:{A:"Tanda titik dua",B:"Tanda pagar saja",C:"Tanda seru",D:"Tanda persen"},jawaban:"A"},
  {id:89,kategori:"Praktik Ansible",pertanyaan:"Apa fungsi modul ping pada Ansible?",opsi:{A:"Menguji konektivitas ke host yang dikelola",B:"Mengirim email",C:"Mengukur suhu CPU",D:"Menghapus jaringan"},jawaban:"A"},
  {id:90,kategori:"Praktik Ansible",pertanyaan:"Apa fungsi become pada playbook Ansible?",opsi:{A:"Menjalankan tugas dengan hak akses yang lebih tinggi",B:"Mengganti nama komputer",C:"Membuat folder gambar",D:"Menghentikan jaringan"},jawaban:"A"},
  {id:91,kategori:"Praktik Ansible",pertanyaan:"Apa fungsi variabel dalam Ansible?",opsi:{A:"Menyimpan nilai yang dapat digunakan dalam tugas",B:"Menghapus playbook",C:"Mengganti sistem operasi",D:"Menutup terminal"},jawaban:"A"},
  {id:92,kategori:"Praktik Ansible",pertanyaan:"Apa kegunaan handler dalam Ansible?",opsi:{A:"Menjalankan tugas ketika dipicu oleh notify",B:"Menyimpan password browser",C:"Mengedit gambar",D:"Menghapus inventory"},jawaban:"A"},
  {id:93,kategori:"Praktik Ansible",pertanyaan:"Apa fungsi task dalam playbook?",opsi:{A:"Mewakili satu pekerjaan yang dijalankan",B:"Mewakili alamat IP",C:"Menyimpan foto",D:"Membuat akun media sosial"},jawaban:"A"},
  {id:94,kategori:"Praktik Ansible",pertanyaan:"Apa kegunaan role pada Ansible?",opsi:{A:"Mengorganisasi tugas, variabel, dan berkas agar dapat digunakan kembali",B:"Mengubah resolusi layar",C:"Membuat jaringan Wi-Fi",D:"Menghapus server"},jawaban:"A"},
  {id:95,kategori:"Praktik Ansible",pertanyaan:"Apa fungsi ad-hoc command?",opsi:{A:"Menjalankan tugas sederhana tanpa membuat playbook",B:"Membuat desain aplikasi",C:"Menyimpan database",D:"Mengedit video"},jawaban:"A"},
  {id:96,kategori:"Praktik Ansible",pertanyaan:"Apa kegunaan flag --check?",opsi:{A:"Melakukan simulasi perubahan tanpa menerapkannya",B:"Menghapus inventory",C:"Mengganti password",D:"Menutup koneksi internet"},jawaban:"A"},
  {id:97,kategori:"Praktik Ansible",pertanyaan:"Apa fungsi tags pada Ansible?",opsi:{A:"Memilih tugas tertentu untuk dijalankan",B:"Mengubah alamat MAC",C:"Membuat akun baru",D:"Menghapus seluruh task"},jawaban:"A"},
  {id:98,kategori:"Praktik Ansible",pertanyaan:"Ansible secara umum berkomunikasi dengan host Linux melalui protokol apa?",opsi:{A:"SSH",B:"HDMI",C:"FTP saja",D:"Bluetooth"},jawaban:"A"},
  {id:99,kategori:"Praktik Ansible",pertanyaan:"Apa fungsi gather_facts?",opsi:{A:"Mengumpulkan informasi sistem dari host",B:"Menghapus konfigurasi",C:"Mengirim pesan email",D:"Membuat gambar"},jawaban:"A"},
  {id:100,kategori:"Praktik Ansible",pertanyaan:"Apa yang biasanya ditunjukkan status changed dalam hasil Ansible?",opsi:{A:"Ada perubahan yang diterapkan pada host",B:"Host pasti mati",C:"Playbook terhapus",D:"Jaringan terputus"},jawaban:"A"},

  // KATEGORI 6: KEAMANAN JARINGAN
  {id:101,kategori:"Keamanan Jaringan",pertanyaan:"Apa tujuan utama keamanan jaringan?",opsi:{A:"Melindungi jaringan dan data dari ancaman",B:"Memperbesar ukuran monitor",C:"Mempercepat keyboard",D:"Menghapus aplikasi"},jawaban:"A"},
  {id:102,kategori:"Keamanan Jaringan",pertanyaan:"Apa fungsi firewall?",opsi:{A:"Menyaring lalu lintas jaringan berdasarkan aturan",B:"Mencetak dokumen",C:"Mengedit video",D:"Menyimpan foto"},jawaban:"A"},
  {id:103,kategori:"Keamanan Jaringan",pertanyaan:"Apa kepanjangan VPN?",opsi:{A:"Virtual Private Network",B:"Visual Public Node",C:"Verified Program Network",D:"Virtual Process Number"},jawaban:"A"},
  {id:104,kategori:"Keamanan Jaringan",pertanyaan:"Apa tujuan enkripsi?",opsi:{A:"Melindungi informasi agar tidak mudah dibaca pihak tidak berwenang",B:"Menghapus data",C:"Memperbesar file",D:"Mematikan jaringan"},jawaban:"A"},
  {id:105,kategori:"Keamanan Jaringan",pertanyaan:"Apa kepanjangan HTTPS?",opsi:{A:"Hypertext Transfer Protocol Secure",B:"High Transfer Text Program",C:"Hyper Terminal Transfer System",D:"Host Transfer Protocol Server"},jawaban:"A"},
  {id:106,kategori:"Keamanan Jaringan",pertanyaan:"Apa yang dimaksud autentikasi?",opsi:{A:"Proses memverifikasi identitas pengguna",B:"Proses mencetak data",C:"Proses menghapus file",D:"Proses mengatur layar"},jawaban:"A"},
  {id:107,kategori:"Keamanan Jaringan",pertanyaan:"Apa fungsi autentikasi multifaktor?",opsi:{A:"Menambahkan lebih dari satu metode verifikasi identitas",B:"Menghapus akun pengguna",C:"Mengganti alamat IP",D:"Mempercepat unduhan"},jawaban:"A"},
  {id:108,kategori:"Keamanan Jaringan",pertanyaan:"Apa yang dimaksud malware?",opsi:{A:"Perangkat lunak berbahaya",B:"Perangkat keras jaringan",C:"Aplikasi pengolah kata",D:"Sistem pendingin komputer"},jawaban:"A"},
  {id:109,kategori:"Keamanan Jaringan",pertanyaan:"Apa fungsi antivirus?",opsi:{A:"Mendeteksi dan membantu menangani perangkat lunak berbahaya",B:"Mengatur alamat IP",C:"Membuat kabel jaringan",D:"Mengatur monitor"},jawaban:"A"},
  {id:110,kategori:"Keamanan Jaringan",pertanyaan:"Apa yang dimaksud phishing?",opsi:{A:"Upaya menipu pengguna agar memberikan informasi sensitif",B:"Proses memperbaiki kabel",C:"Proses mencadangkan data",D:"Teknik mengatur server"},jawaban:"A"},
  {id:111,kategori:"Keamanan Jaringan",pertanyaan:"Apa tujuan pembaruan keamanan sistem?",opsi:{A:"Memperbaiki celah keamanan yang diketahui",B:"Menghapus semua akun",C:"Mengurangi kapasitas penyimpanan",D:"Mengganti perangkat keras"},jawaban:"A"},
  {id:112,kategori:"Keamanan Jaringan",pertanyaan:"Apa arti prinsip least privilege?",opsi:{A:"Memberikan hak akses seminimal mungkin sesuai kebutuhan",B:"Memberikan akses admin kepada semua orang",C:"Menghapus seluruh akun",D:"Membuka semua port"},jawaban:"A"},
  {id:113,kategori:"Keamanan Jaringan",pertanyaan:"Apa kepanjangan IDS?",opsi:{A:"Intrusion Detection System",B:"Internet Data Service",C:"Internal Domain Server",D:"Integrated Device Setup"},jawaban:"A"},
  {id:114,kategori:"Keamanan Jaringan",pertanyaan:"Apa fungsi IPS?",opsi:{A:"Mendeteksi dan membantu mencegah aktivitas jaringan berbahaya",B:"Mengatur resolusi layar",C:"Mengedit dokumen",D:"Menyimpan foto"},jawaban:"A"},
  {id:115,kategori:"Keamanan Jaringan",pertanyaan:"Apa yang dimaksud backup?",opsi:{A:"Salinan data untuk pemulihan jika terjadi kehilangan",B:"Menghapus data permanen",C:"Mengganti alamat IP",D:"Mematikan server"},jawaban:"A"},
  {id:116,kategori:"Keamanan Jaringan",pertanyaan:"Mengapa kata sandi perlu dibuat kuat dan unik?",opsi:{A:"Mengurangi risiko akun diakses pihak lain",B:"Mempercepat koneksi",C:"Menambah kapasitas RAM",D:"Mengganti sistem operasi"},jawaban:"A"},
  {id:117,kategori:"Keamanan Jaringan",pertanyaan:"Apa yang dimaksud serangan denial of service?",opsi:{A:"Upaya membuat layanan tidak tersedia bagi pengguna",B:"Proses mencadangkan data",C:"Pembaruan aplikasi",D:"Pengaturan jaringan lokal"},jawaban:"A"},
  {id:118,kategori:"Keamanan Jaringan",pertanyaan:"Mengapa jaringan Wi-Fi publik perlu digunakan dengan hati-hati?",opsi:{A:"Keamanan dan privasinya belum tentu terjamin",B:"Selalu lebih cepat",C:"Tidak menggunakan alamat IP",D:"Tidak memiliki perangkat router"},jawaban:"A"},
  {id:119,kategori:"Keamanan Jaringan",pertanyaan:"Apa fungsi log keamanan?",opsi:{A:"Mencatat aktivitas untuk pemantauan dan investigasi",B:"Mengubah warna layar",C:"Menghapus sistem",D:"Memperbesar bandwidth"},jawaban:"A"},
  {id:120,kategori:"Keamanan Jaringan",pertanyaan:"Apa arti CIA Triad dalam keamanan informasi?",opsi:{A:"Confidentiality, Integrity, Availability",B:"Control, Internet, Access",C:"Computer, Identity, Application",D:"Connection, Interface, Address"},jawaban:"A"},

  // KATEGORI 7: SUBNETTING
  {id:121,kategori:"Subnetting",pertanyaan:"Apa tujuan utama subnetting?",opsi:{A:"Membagi jaringan menjadi beberapa jaringan lebih kecil",B:"Menghapus alamat IP",C:"Mengganti kabel",D:"Memperbesar monitor"},jawaban:"A"},
  {id:122,kategori:"Subnetting",pertanyaan:"Apa fungsi subnet mask?",opsi:{A:"Menentukan bagian network dan host",B:"Mengenkripsi file",C:"Mengatur akun",D:"Menghapus paket"},jawaban:"A"},
  {id:123,kategori:"Subnetting",pertanyaan:"Prefix /24 memiliki berapa bit network?",opsi:{A:"8",B:"16",C:"24",D:"32"},jawaban:"C"},
  {id:124,kategori:"Subnetting",pertanyaan:"Subnet mask untuk prefix /24 adalah?",opsi:{A:"255.255.255.0",B:"255.255.0.0",C:"255.0.0.0",D:"255.255.255.255"},jawaban:"A"},
  {id:125,kategori:"Subnetting",pertanyaan:"Berapa jumlah bit host pada jaringan IPv4 dengan prefix /24?",opsi:{A:"8",B:"16",C:"24",D:"32"},jawaban:"A"},
  {id:126,kategori:"Subnetting",pertanyaan:"Secara umum, berapa host yang dapat digunakan pada subnet /24?",opsi:{A:"126",B:"254",C:"256",D:"512"},jawaban:"B"},
  {id:127,kategori:"Subnetting",pertanyaan:"Berapa jumlah bit host pada prefix /26?",opsi:{A:"4",B:"6",C:"8",D:"10"},jawaban:"B"},
  {id:128,kategori:"Subnetting",pertanyaan:"Subnet mask untuk prefix /26 adalah?",opsi:{A:"255.255.255.0",B:"255.255.255.128",C:"255.255.255.192",D:"255.255.255.224"},jawaban:"C"},
  {id:129,kategori:"Subnetting",pertanyaan:"Berapa jumlah alamat IP total dalam subnet /26?",opsi:{A:"32",B:"64",C:"128",D:"256"},jawaban:"B"},
  {id:130,kategori:"Subnetting",pertanyaan:"Secara umum, berapa alamat host yang dapat digunakan pada subnet /26?",opsi:{A:"30",B:"32",C:"62",D:"64"},jawaban:"A"},
  {id:131,kategori:"Subnetting",pertanyaan:"Apa yang dimaksud network address?",opsi:{A:"Alamat yang mengidentifikasi suatu jaringan",B:"Alamat perangkat printer",C:"Alamat DNS publik",D:"Alamat email"},jawaban:"A"},
  {id:132,kategori:"Subnetting",pertanyaan:"Apa yang dimaksud broadcast address pada IPv4?",opsi:{A:"Alamat untuk mengirim paket ke semua host dalam subnet",B:"Alamat untuk server DNS",C:"Alamat MAC",D:"Alamat loopback"},jawaban:"A"},
  {id:133,kategori:"Subnetting",pertanyaan:"Jika prefix berubah dari /24 menjadi /25, jumlah subnet yang terbentuk dari jaringan /24 adalah?",opsi:{A:"1",B:"2",C:"4",D:"8"},jawaban:"B"},
  {id:134,kategori:"Subnetting",pertanyaan:"Berapa jumlah alamat total pada subnet /25?",opsi:{A:"64",B:"128",C:"256",D:"512"},jawaban:"B"},
  {id:135,kategori:"Subnetting",pertanyaan:"Berapa jumlah alamat host yang umumnya dapat digunakan pada subnet /25?",opsi:{A:"62",B:"126",C:"128",D:"254"},jawaban:"B"},
  {id:136,kategori:"Subnetting",pertanyaan:"Apa arti CIDR?",opsi:{A:"Classless Inter-Domain Routing",B:"Computer Internet Data Routing",C:"Central IP Domain Register",D:"Class Internet Device Range"},jawaban:"A"},
  {id:137,kategori:"Subnetting",pertanyaan:"Prefix /30 memiliki berapa alamat IP total?",opsi:{A:"2",B:"4",C:"8",D:"16"},jawaban:"B"},
  {id:138,kategori:"Subnetting",pertanyaan:"Subnet mask untuk prefix /16 adalah?",opsi:{A:"255.0.0.0",B:"255.255.0.0",C:"255.255.255.0",D:"255.255.255.255"},jawaban:"B"},
  {id:139,kategori:"Subnetting",pertanyaan:"Apa manfaat subnetting bagi pengelolaan jaringan?",opsi:{A:"Membantu pengaturan alamat dan pembagian jaringan",B:"Menghapus kebutuhan router",C:"Menghilangkan semua protokol",D:"Membuat semua IP menjadi publik"},jawaban:"A"},
  {id:140,kategori:"Subnetting",pertanyaan:"Jika sebuah subnet memiliki prefix /28, berapa jumlah alamat IP totalnya?",opsi:{A:"8",B:"16",C:"32",D:"64"},jawaban:"B"}

    // KATEGORI 8: JARINGAN NIRKABEL (WI-FI)
  ,{id:141,kategori:"Jaringan Nirkabel (Wi-Fi)",pertanyaan:"Apa kepanjangan Wi-Fi?",opsi:{A:"Wireless Fidelity",B:"Wide Fiber",C:"Wired Finder",D:"Wireless File"},jawaban:"A"}
  ,{id:142,kategori:"Jaringan Nirkabel (Wi-Fi)",pertanyaan:"Perangkat yang menyediakan akses Wi-Fi disebut?",opsi:{A:"Access Point",B:"Scanner",C:"Printer",D:"Monitor"},jawaban:"A"}
  ,{id:143,kategori:"Jaringan Nirkabel (Wi-Fi)",pertanyaan:"Apa fungsi SSID?",opsi:{A:"Nama jaringan Wi-Fi",B:"Alamat MAC",C:"Kata sandi komputer",D:"Nomor port"},jawaban:"A"}
  ,{id:144,kategori:"Jaringan Nirkabel (Wi-Fi)",pertanyaan:"Apa fungsi WPA2 dan WPA3?",opsi:{A:"Mengamankan jaringan Wi-Fi",B:"Mempercepat kipas",C:"Mengatur monitor",D:"Mencetak dokumen"},jawaban:"A"}
  ,{id:145,kategori:"Jaringan Nirkabel (Wi-Fi)",pertanyaan:"Frekuensi Wi-Fi yang umum digunakan adalah?",opsi:{A:"2,4 GHz dan 5 GHz",B:"10 GHz dan 20 GHz",C:"100 MHz dan 200 MHz",D:"1 MHz dan 2 MHz"},jawaban:"A"}
  ,{id:146,kategori:"Jaringan Nirkabel (Wi-Fi)",pertanyaan:"Apa kelebihan jaringan nirkabel?",opsi:{A:"Mobilitas pengguna lebih fleksibel",B:"Tidak membutuhkan keamanan",C:"Tidak membutuhkan perangkat jaringan",D:"Selalu lebih cepat dari kabel"},jawaban:"A"}
  ,{id:147,kategori:"Jaringan Nirkabel (Wi-Fi)",pertanyaan:"Apa yang dapat menyebabkan gangguan sinyal Wi-Fi?",opsi:{A:"Penghalang fisik dan interferensi",B:"Nama pengguna",C:"Ukuran dokumen",D:"Jenis keyboard"},jawaban:"A"}
  ,{id:148,kategori:"Jaringan Nirkabel (Wi-Fi)",pertanyaan:"Apa fungsi router Wi-Fi?",opsi:{A:"Menghubungkan perangkat ke jaringan",B:"Memindai dokumen",C:"Mengolah gambar",D:"Menyimpan baterai"},jawaban:"A"}
  ,{id:149,kategori:"Jaringan Nirkabel (Wi-Fi)",pertanyaan:"Apa arti hotspot?",opsi:{A:"Area yang menyediakan akses jaringan nirkabel",B:"Perangkat pencetak",C:"Jenis kabel",D:"Program pengolah data"},jawaban:"A"}
  ,{id:150,kategori:"Jaringan Nirkabel (Wi-Fi)",pertanyaan:"Apa kegunaan MAC filtering pada Wi-Fi?",opsi:{A:"Mengatur perangkat berdasarkan alamat MAC",B:"Mengganti nama domain",C:"Memperbesar layar",D:"Menghapus sistem operasi"},jawaban:"A"}
  ,{id:151,kategori:"Jaringan Nirkabel (Wi-Fi)",pertanyaan:"Manakah frekuensi yang umumnya memiliki jangkauan lebih luas?",opsi:{A:"2,4 GHz",B:"5 GHz",C:"60 GHz",D:"100 GHz"},jawaban:"A"}
  ,{id:152,kategori:"Jaringan Nirkabel (Wi-Fi)",pertanyaan:"Apa keuntungan frekuensi 5 GHz dibandingkan 2,4 GHz?",opsi:{A:"Dapat menyediakan kecepatan lebih tinggi pada kondisi tertentu",B:"Selalu memiliki jangkauan lebih jauh",C:"Tidak membutuhkan router",D:"Tidak mengalami interferensi sama sekali"},jawaban:"A"}
  ,{id:153,kategori:"Jaringan Nirkabel (Wi-Fi)",pertanyaan:"Apa yang dimaksud roaming Wi-Fi?",opsi:{A:"Perpindahan koneksi antar-access point",B:"Menghapus jaringan",C:"Mengganti alamat MAC",D:"Mematikan router"},jawaban:"A"}
  ,{id:154,kategori:"Jaringan Nirkabel (Wi-Fi)",pertanyaan:"Apa fungsi antena pada access point?",opsi:{A:"Memancarkan dan menerima sinyal radio",B:"Menyimpan data",C:"Mengatur akun pengguna",D:"Mencetak halaman"},jawaban:"A"}
  ,{id:155,kategori:"Jaringan Nirkabel (Wi-Fi)",pertanyaan:"Apa yang dimaksud bandwidth Wi-Fi?",opsi:{A:"Kapasitas transfer data",B:"Panjang antena",C:"Jumlah password",D:"Ukuran router"},jawaban:"A"}
  ,{id:156,kategori:"Jaringan Nirkabel (Wi-Fi)",pertanyaan:"Mengapa kata sandi Wi-Fi perlu dibuat kuat?",opsi:{A:"Mengurangi risiko akses tanpa izin",B:"Mengubah frekuensi",C:"Menambah jumlah antena",D:"Menghapus interferensi"},jawaban:"A"}
  ,{id:157,kategori:"Jaringan Nirkabel (Wi-Fi)",pertanyaan:"Apa kepanjangan WLAN?",opsi:{A:"Wireless Local Area Network",B:"Wide Local Access Number",C:"Wired Link Area Network",D:"Wireless Long Access Node"},jawaban:"A"}
  ,{id:158,kategori:"Jaringan Nirkabel (Wi-Fi)",pertanyaan:"Apa fungsi channel pada jaringan Wi-Fi?",opsi:{A:"Mengatur kanal frekuensi komunikasi",B:"Menyimpan kata sandi",C:"Mengatur resolusi",D:"Menghapus alamat IP"},jawaban:"A"}
  ,{id:159,kategori:"Jaringan Nirkabel (Wi-Fi)",pertanyaan:"Apa dampak terlalu banyak perangkat pada satu access point?",opsi:{A:"Kinerja jaringan dapat menurun",B:"Kapasitas selalu meningkat",C:"Sinyal menjadi tidak terbatas",D:"Alamat MAC menghilang"},jawaban:"A"}
  ,{id:160,kategori:"Jaringan Nirkabel (Wi-Fi)",pertanyaan:"Apa tindakan yang baik saat menggunakan Wi-Fi publik?",opsi:{A:"Menghindari transaksi sensitif pada jaringan yang tidak tepercaya",B:"Membagikan kata sandi akun",C:"Menonaktifkan semua pembaruan keamanan",D:"Mengabaikan peringatan sertifikat"},jawaban:"A"}

  // KATEGORI 9: WEB SERVER
  ,{id:161,kategori:"Web Server",pertanyaan:"Apa fungsi utama web server?",opsi:{A:"Menyajikan konten web kepada klien",B:"Mengolah suara",C:"Mencetak dokumen",D:"Mengatur perangkat Bluetooth"},jawaban:"A"}
  ,{id:162,kategori:"Web Server",pertanyaan:"Manakah contoh perangkat lunak web server?",opsi:{A:"Nginx",B:"Photoshop",C:"Excel",D:"VLC"},jawaban:"A"}
  ,{id:163,kategori:"Web Server",pertanyaan:"Port standar HTTP adalah?",opsi:{A:"21",B:"22",C:"80",D:"443"},jawaban:"C"}
  ,{id:164,kategori:"Web Server",pertanyaan:"Port standar HTTPS adalah?",opsi:{A:"25",B:"53",C:"80",D:"443"},jawaban:"D"}
  ,{id:165,kategori:"Web Server",pertanyaan:"Apa fungsi HTTPS?",opsi:{A:"Mengamankan komunikasi web dengan enkripsi TLS",B:"Menghapus halaman web",C:"Mengganti alamat MAC",D:"Mematikan server"},jawaban:"A"}
  ,{id:166,kategori:"Web Server",pertanyaan:"Apa kepanjangan URL?",opsi:{A:"Uniform Resource Locator",B:"Universal Routing Link",C:"User Resource Login",D:"Unified Remote Location"},jawaban:"A"}
  ,{id:167,kategori:"Web Server",pertanyaan:"Apa fungsi DNS bagi sebuah website?",opsi:{A:"Menerjemahkan nama domain menjadi alamat IP",B:"Menyimpan gambar",C:"Mengatur tampilan CSS",D:"Menghapus database"},jawaban:"A"}
  ,{id:168,kategori:"Web Server",pertanyaan:"Apa arti kode HTTP 404?",opsi:{A:"Halaman atau sumber daya tidak ditemukan",B:"Permintaan berhasil",C:"Server sedang berjalan",D:"Akses berhasil"},jawaban:"A"}
  ,{id:169,kategori:"Web Server",pertanyaan:"Apa arti kode HTTP 200?",opsi:{A:"Permintaan berhasil",B:"Halaman tidak ditemukan",C:"Kesalahan server",D:"Akses ditolak"},jawaban:"A"}
  ,{id:170,kategori:"Web Server",pertanyaan:"Apa fungsi file index.html?",opsi:{A:"Sering digunakan sebagai halaman utama website",B:"Menyimpan alamat IP",C:"Mengatur perangkat keras",D:"Menyimpan kata sandi Wi-Fi"},jawaban:"A"}
  ,{id:171,kategori:"Web Server",pertanyaan:"Apa fungsi reverse proxy?",opsi:{A:"Meneruskan permintaan klien ke server tujuan",B:"Menghapus browser",C:"Mengganti monitor",D:"Membuat kabel jaringan"},jawaban:"A"}
  ,{id:172,kategori:"Web Server",pertanyaan:"Apa fungsi virtual host?",opsi:{A:"Menjalankan beberapa situs pada satu server",B:"Membuat alamat MAC",C:"Mengatur keyboard",D:"Memperbesar kapasitas layar"},jawaban:"A"}
  ,{id:173,kategori:"Web Server",pertanyaan:"Apa fungsi access log pada web server?",opsi:{A:"Mencatat permintaan yang diterima server",B:"Menyimpan foto pengguna",C:"Menghapus halaman",D:"Mengubah bahasa pemrograman"},jawaban:"A"}
  ,{id:174,kategori:"Web Server",pertanyaan:"Apa fungsi error log?",opsi:{A:"Mencatat kesalahan yang terjadi pada server",B:"Menyimpan musik",C:"Mengatur resolusi",D:"Membuat akun email"},jawaban:"A"}
  ,{id:175,kategori:"Web Server",pertanyaan:"Apa fungsi PHP pada aplikasi web?",opsi:{A:"Menjalankan logika sisi server",B:"Mengatur kabel jaringan",C:"Mengganti perangkat keras",D:"Memancarkan sinyal Wi-Fi"},jawaban:"A"}
  ,{id:176,kategori:"Web Server",pertanyaan:"Apa fungsi database dalam aplikasi web?",opsi:{A:"Menyimpan dan mengelola data aplikasi",B:"Mengatur warna monitor",C:"Menghubungkan kabel",D:"Memperkuat sinyal"},jawaban:"A"}
  ,{id:177,kategori:"Web Server",pertanyaan:"Apa yang dimaksud deployment website?",opsi:{A:"Proses menerapkan aplikasi ke lingkungan server",B:"Proses menghapus kode",C:"Proses mengganti keyboard",D:"Proses mematikan internet"},jawaban:"A"}
  ,{id:178,kategori:"Web Server",pertanyaan:"Apa fungsi SSL/TLS pada website?",opsi:{A:"Melindungi komunikasi data",B:"Memperbesar ukuran gambar",C:"Menghapus database",D:"Mengganti nama domain"},jawaban:"A"}
  ,{id:179,kategori:"Web Server",pertanyaan:"Apa fungsi load balancing?",opsi:{A:"Mendistribusikan beban permintaan ke beberapa server",B:"Menghapus semua permintaan",C:"Mengatur kecerahan layar",D:"Mengganti alamat email"},jawaban:"A"}
  ,{id:180,kategori:"Web Server",pertanyaan:"Apa yang dimaksud downtime server?",opsi:{A:"Waktu ketika layanan tidak tersedia",B:"Waktu server bekerja normal",C:"Waktu mengunduh file",D:"Waktu membuat akun"},jawaban:"A"}

  // KATEGORI 10: PENGENDALIAN VERSI
  ,{id:181,kategori:"Pengendalian Versi (Version Control)",pertanyaan:"Apa fungsi utama version control?",opsi:{A:"Melacak perubahan pada berkas proyek",B:"Mengatur suhu komputer",C:"Menghapus sistem operasi",D:"Mencetak dokumen"},jawaban:"A"}
  ,{id:182,kategori:"Pengendalian Versi (Version Control)",pertanyaan:"Apa nama sistem version control yang populer?",opsi:{A:"Git",B:"HTTP",C:"DNS",D:"DHCP"},jawaban:"A"}
  ,{id:183,kategori:"Pengendalian Versi (Version Control)",pertanyaan:"Perintah untuk membuat repository Git baru adalah?",opsi:{A:"git init",B:"git start",C:"git create",D:"git new"},jawaban:"A"}
  ,{id:184,kategori:"Pengendalian Versi (Version Control)",pertanyaan:"Perintah untuk melihat status repository Git adalah?",opsi:{A:"git status",B:"git view",C:"git showall",D:"git check"},jawaban:"A"}
  ,{id:185,kategori:"Pengendalian Versi (Version Control)",pertanyaan:"Apa fungsi git add?",opsi:{A:"Memasukkan perubahan ke staging area",B:"Menghapus repository",C:"Mengunggah website",D:"Mengganti sistem operasi"},jawaban:"A"}
  ,{id:186,kategori:"Pengendalian Versi (Version Control)",pertanyaan:"Apa fungsi git commit?",opsi:{A:"Menyimpan snapshot perubahan ke riwayat repository",B:"Menghapus semua file",C:"Membuat jaringan",D:"Mengganti alamat IP"},jawaban:"A"}
  ,{id:187,kategori:"Pengendalian Versi (Version Control)",pertanyaan:"Apa fungsi git push?",opsi:{A:"Mengirim commit ke repository remote",B:"Menghapus branch",C:"Membuat folder",D:"Menutup terminal"},jawaban:"A"}
  ,{id:188,kategori:"Pengendalian Versi (Version Control)",pertanyaan:"Apa fungsi git pull?",opsi:{A:"Mengambil dan mengintegrasikan perubahan dari remote",B:"Menghapus repository",C:"Mengganti password komputer",D:"Mematikan server"},jawaban:"A"}
  ,{id:189,kategori:"Pengendalian Versi (Version Control)",pertanyaan:"Apa fungsi git clone?",opsi:{A:"Menyalin repository remote ke komputer lokal",B:"Menghapus repository",C:"Mengubah nama file",D:"Mengatur jaringan"},jawaban:"A"}
  ,{id:190,kategori:"Pengendalian Versi (Version Control)",pertanyaan:"Apa yang dimaksud branch dalam Git?",opsi:{A:"Jalur pengembangan yang terpisah",B:"Jenis kabel jaringan",C:"Alamat IP server",D:"Nama database"},jawaban:"A"}
  ,{id:191,kategori:"Pengendalian Versi (Version Control)",pertanyaan:"Apa fungsi git merge?",opsi:{A:"Menggabungkan perubahan dari branch lain",B:"Menghapus semua commit",C:"Membuat akun baru",D:"Mengganti sistem operasi"},jawaban:"A"}
  ,{id:192,kategori:"Pengendalian Versi (Version Control)",pertanyaan:"Apa fungsi repository remote?",opsi:{A:"Menyimpan repository pada layanan atau server jarak jauh",B:"Menyimpan file sementara di RAM",C:"Mengatur monitor",D:"Menghapus kode"},jawaban:"A"}
  ,{id:193,kategori:"Pengendalian Versi (Version Control)",pertanyaan:"Apa itu GitHub?",opsi:{A:"Platform untuk mengelola dan berkolaborasi pada repository",B:"Sistem operasi",C:"Bahasa pemrograman",D:"Perangkat jaringan"},jawaban:"A"}
  ,{id:194,kategori:"Pengendalian Versi (Version Control)",pertanyaan:"Apa fungsi file .gitignore?",opsi:{A:"Menentukan file yang diabaikan oleh Git",B:"Menghapus seluruh commit",C:"Menyimpan password Wi-Fi",D:"Mengatur alamat IP"},jawaban:"A"}
  ,{id:195,kategori:"Pengendalian Versi (Version Control)",pertanyaan:"Apa yang dimaksud conflict pada Git?",opsi:{A:"Perubahan yang tidak dapat digabungkan secara otomatis",B:"Repository berhasil dibuat",C:"File sudah dicadangkan",D:"Branch telah dihapus"},jawaban:"A"}
  ,{id:196,kategori:"Pengendalian Versi (Version Control)",pertanyaan:"Apa fungsi git log?",opsi:{A:"Melihat riwayat commit",B:"Menghapus riwayat",C:"Mengatur jaringan",D:"Mengganti akun"},jawaban:"A"}
  ,{id:197,kategori:"Pengendalian Versi (Version Control)",pertanyaan:"Apa fungsi git branch?",opsi:{A:"Melihat, membuat, atau mengelola branch",B:"Menghapus sistem",C:"Mengatur database",D:"Membuat alamat IP"},jawaban:"A"}
  ,{id:198,kategori:"Pengendalian Versi (Version Control)",pertanyaan:"Apa fungsi pull request?",opsi:{A:"Mengusulkan perubahan untuk ditinjau dan digabungkan",B:"Menghapus repository",C:"Mengatur kata sandi",D:"Membuat database"},jawaban:"A"}
  ,{id:199,kategori:"Pengendalian Versi (Version Control)",pertanyaan:"Mengapa commit sebaiknya memiliki pesan yang jelas?",opsi:{A:"Memudahkan memahami perubahan yang dibuat",B:"Mempercepat koneksi internet",C:"Menambah kapasitas penyimpanan",D:"Menghapus konflik otomatis"},jawaban:"A"}
  ,{id:200,kategori:"Pengendalian Versi (Version Control)",pertanyaan:"Apa manfaat version control dalam kerja kelompok?",opsi:{A:"Memudahkan kolaborasi dan pelacakan perubahan",B:"Menghilangkan kebutuhan komunikasi",C:"Menghapus seluruh file",D:"Mencegah semua kesalahan pemrograman"},jawaban:"A"}

  // KATEGORI 11: PEMANTAUAN SISTEM
  ,{id:201,kategori:"Pemantauan Sistem (Monitoring)",pertanyaan:"Apa tujuan utama monitoring sistem?",opsi:{A:"Mengamati kondisi dan kinerja sistem",B:"Menghapus aplikasi",C:"Mengganti keyboard",D:"Membuat desain logo"},jawaban:"A"}
  ,{id:202,kategori:"Pemantauan Sistem (Monitoring)",pertanyaan:"Apa yang dimaksud CPU usage?",opsi:{A:"Persentase penggunaan prosesor",B:"Kapasitas monitor",C:"Jumlah file",D:"Kecepatan printer"},jawaban:"A"}
  ,{id:203,kategori:"Pemantauan Sistem (Monitoring)",pertanyaan:"Apa yang diukur oleh RAM usage?",opsi:{A:"Penggunaan memori utama",B:"Kecepatan jaringan saja",C:"Suhu ruangan",D:"Kapasitas baterai printer"},jawaban:"A"}
  ,{id:204,kategori:"Pemantauan Sistem (Monitoring)",pertanyaan:"Apa fungsi disk monitoring?",opsi:{A:"Memantau kapasitas dan aktivitas penyimpanan",B:"Mengatur alamat IP",C:"Mengubah warna layar",D:"Mengelola akun email"},jawaban:"A"}
  ,{id:205,kategori:"Pemantauan Sistem (Monitoring)",pertanyaan:"Apa fungsi log sistem?",opsi:{A:"Mencatat aktivitas dan kejadian pada sistem",B:"Memperbesar RAM",C:"Mengganti kabel",D:"Menghapus jaringan"},jawaban:"A"}
  ,{id:206,kategori:"Pemantauan Sistem (Monitoring)",pertanyaan:"Apa yang dimaksud uptime?",opsi:{A:"Lama waktu layanan berjalan",B:"Waktu komputer mati",C:"Jumlah pengguna",D:"Ukuran file"},jawaban:"A"}
  ,{id:207,kategori:"Pemantauan Sistem (Monitoring)",pertanyaan:"Apa yang dimaksud latency?",opsi:{A:"Waktu tunda dalam komunikasi atau pemrosesan",B:"Kapasitas hard disk",C:"Jumlah akun",D:"Ukuran monitor"},jawaban:"A"}
  ,{id:208,kategori:"Pemantauan Sistem (Monitoring)",pertanyaan:"Apa fungsi alert dalam monitoring?",opsi:{A:"Memberi pemberitahuan ketika kondisi tertentu terpenuhi",B:"Menghapus log",C:"Mengganti alamat IP",D:"Menutup semua aplikasi"},jawaban:"A"}
  ,{id:209,kategori:"Pemantauan Sistem (Monitoring)",pertanyaan:"Manakah contoh alat monitoring sistem?",opsi:{A:"Prometheus",B:"Microsoft Paint",C:"Notepad",D:"Kalkulator"},jawaban:"A"}
  ,{id:210,kategori:"Pemantauan Sistem (Monitoring)",pertanyaan:"Apa fungsi Grafana?",opsi:{A:"Membuat visualisasi dan dashboard data monitoring",B:"Mengatur alamat MAC",C:"Menghapus database",D:"Mengedit video"},jawaban:"A"}
  ,{id:211,kategori:"Pemantauan Sistem (Monitoring)",pertanyaan:"Apa yang dimaksud metrik dalam monitoring?",opsi:{A:"Nilai terukur yang menggambarkan kondisi sistem",B:"Nama pengguna",C:"Jenis kabel",D:"Password server"},jawaban:"A"}
  ,{id:212,kategori:"Pemantauan Sistem (Monitoring)",pertanyaan:"Apa fungsi monitoring jaringan?",opsi:{A:"Mengamati ketersediaan dan performa jaringan",B:"Mengganti perangkat keras",C:"Menghapus alamat IP",D:"Membuat halaman web"},jawaban:"A"}
  ,{id:213,kategori:"Pemantauan Sistem (Monitoring)",pertanyaan:"Apa arti packet loss?",opsi:{A:"Paket data hilang saat transmisi",B:"Paket berhasil diterima semua",C:"Kapasitas RAM bertambah",D:"Server mendapat pembaruan"},jawaban:"A"}
  ,{id:214,kategori:"Pemantauan Sistem (Monitoring)",pertanyaan:"Mengapa penggunaan CPU yang terus-menerus tinggi perlu diperiksa?",opsi:{A:"Dapat menunjukkan beban kerja atau masalah sistem",B:"Selalu berarti komputer mati",C:"Menandakan monitor rusak",D:"Menghapus semua data"},jawaban:"A"}
  ,{id:215,kategori:"Pemantauan Sistem (Monitoring)",pertanyaan:"Apa fungsi dashboard monitoring?",opsi:{A:"Menampilkan informasi kondisi sistem secara terpusat",B:"Menghapus aplikasi",C:"Mengganti alamat domain",D:"Membuat kabel jaringan"},jawaban:"A"}
  ,{id:216,kategori:"Pemantauan Sistem (Monitoring)",pertanyaan:"Apa yang dimaksud threshold dalam monitoring?",opsi:{A:"Batas nilai untuk memicu kondisi peringatan",B:"Nama server",C:"Jenis database",D:"Alamat email"},jawaban:"A"}
  ,{id:217,kategori:"Pemantauan Sistem (Monitoring)",pertanyaan:"Apa manfaat monitoring secara berkala?",opsi:{A:"Membantu mendeteksi masalah lebih awal",B:"Menjamin tidak ada gangguan selamanya",C:"Menghapus kebutuhan backup",D:"Menghilangkan semua bug"},jawaban:"A"}
  ,{id:218,kategori:"Pemantauan Sistem (Monitoring)",pertanyaan:"Apa fungsi health check pada layanan?",opsi:{A:"Memeriksa apakah layanan berjalan dengan baik",B:"Mengubah nama file",C:"Mengatur tampilan browser",D:"Menghapus pengguna"},jawaban:"A"}
  ,{id:219,kategori:"Pemantauan Sistem (Monitoring)",pertanyaan:"Apa yang dimaksud incident dalam operasional sistem?",opsi:{A:"Kejadian yang mengganggu atau berpotensi mengganggu layanan",B:"Pembaruan warna dashboard",C:"Penambahan folder",D:"Pembuatan akun baru"},jawaban:"A"}
  ,{id:220,kategori:"Pemantauan Sistem (Monitoring)",pertanyaan:"Apa tujuan analisis log?",opsi:{A:"Membantu menemukan penyebab masalah",B:"Menghapus semua data",C:"Mengganti perangkat keras",D:"Memperbesar kapasitas layar"},jawaban:"A"}

  // KATEGORI 12: ARSITEKTUR LAYANAN MIKRO
  ,{id:221,kategori:"Arsitektur Layanan Mikro (Microservices)",pertanyaan:"Apa yang dimaksud arsitektur microservices?",opsi:{A:"Aplikasi dibagi menjadi layanan-layanan kecil yang saling berkomunikasi",B:"Semua fungsi berada dalam satu file",C:"Sistem tanpa jaringan",D:"Aplikasi hanya berjalan offline"},jawaban:"A"}
  ,{id:222,kategori:"Arsitektur Layanan Mikro (Microservices)",pertanyaan:"Apa perbedaan umum microservices dan monolith?",opsi:{A:"Microservices memisahkan aplikasi menjadi beberapa layanan",B:"Monolith selalu tanpa database",C:"Microservices tidak memiliki kode",D:"Keduanya selalu identik"},jawaban:"A"}
  ,{id:223,kategori:"Arsitektur Layanan Mikro (Microservices)",pertanyaan:"Bagaimana microservices biasanya berkomunikasi?",opsi:{A:"Melalui API atau mekanisme pesan",B:"Hanya melalui keyboard",C:"Tanpa pertukaran data",D:"Melalui monitor"},jawaban:"A"}
  ,{id:224,kategori:"Arsitektur Layanan Mikro (Microservices)",pertanyaan:"Apa fungsi API Gateway?",opsi:{A:"Menjadi pintu masuk permintaan ke layanan",B:"Menghapus seluruh layanan",C:"Mengatur resolusi layar",D:"Menyimpan file gambar saja"},jawaban:"A"}
  ,{id:225,kategori:"Arsitektur Layanan Mikro (Microservices)",pertanyaan:"Apa manfaat pemisahan layanan berdasarkan fungsi?",opsi:{A:"Setiap layanan dapat dikembangkan secara lebih mandiri",B:"Semua layanan harus selalu mati bersama",C:"Tidak membutuhkan pengujian",D:"Menghilangkan kebutuhan komunikasi"},jawaban:"A"}
  ,{id:226,kategori:"Arsitektur Layanan Mikro (Microservices)",pertanyaan:"Apa yang dimaksud service discovery?",opsi:{A:"Mekanisme menemukan lokasi layanan",B:"Proses menghapus layanan",C:"Proses mengganti database",D:"Proses membuat desain web"},jawaban:"A"}
  ,{id:227,kategori:"Arsitektur Layanan Mikro (Microservices)",pertanyaan:"Apa manfaat container pada microservices?",opsi:{A:"Mengemas aplikasi beserta dependensinya",B:"Menghapus kode sumber",C:"Mengganti alamat IP publik",D:"Menghilangkan kebutuhan server"},jawaban:"A"}
  ,{id:228,kategori:"Arsitektur Layanan Mikro (Microservices)",pertanyaan:"Manakah contoh teknologi container?",opsi:{A:"Docker",B:"Microsoft Word",C:"Paint",D:"Notepad"},jawaban:"A"}
  ,{id:229,kategori:"Arsitektur Layanan Mikro (Microservices)",pertanyaan:"Apa tujuan orkestrasi container?",opsi:{A:"Mengelola deployment dan operasional banyak container",B:"Mengedit gambar",C:"Menghapus jaringan",D:"Mengganti bahasa pemrograman"},jawaban:"A"}
  ,{id:230,kategori:"Arsitektur Layanan Mikro (Microservices)",pertanyaan:"Manakah contoh platform orkestrasi container?",opsi:{A:"Kubernetes",B:"Photoshop",C:"Excel",D:"VLC"},jawaban:"A"}
  ,{id:231,kategori:"Arsitektur Layanan Mikro (Microservices)",pertanyaan:"Apa yang dimaksud layanan independen?",opsi:{A:"Layanan dapat dikembangkan dan diterapkan secara relatif mandiri",B:"Layanan tidak membutuhkan komputer",C:"Layanan tidak berkomunikasi",D:"Layanan tidak memiliki fungsi"},jawaban:"A"}
  ,{id:232,kategori:"Arsitektur Layanan Mikro (Microservices)",pertanyaan:"Apa tantangan microservices?",opsi:{A:"Kompleksitas komunikasi dan pemantauan antar layanan",B:"Tidak dapat menggunakan API",C:"Tidak dapat dikembangkan",D:"Tidak dapat menggunakan database"},jawaban:"A"}
  ,{id:233,kategori:"Arsitektur Layanan Mikro (Microservices)",pertanyaan:"Apa fungsi message broker?",opsi:{A:"Mengatur pertukaran pesan antar layanan",B:"Mengatur kecerahan layar",C:"Menghapus database",D:"Membuat alamat IP"},jawaban:"A"}
  ,{id:234,kategori:"Arsitektur Layanan Mikro (Microservices)",pertanyaan:"Manakah contoh message broker?",opsi:{A:"RabbitMQ",B:"Paint",C:"Notepad",D:"Calculator"},jawaban:"A"}
  ,{id:235,kategori:"Arsitektur Layanan Mikro (Microservices)",pertanyaan:"Apa tujuan circuit breaker pattern?",opsi:{A:"Mencegah kegagalan berantai ketika layanan lain bermasalah",B:"Menghapus semua layanan",C:"Mematikan database permanen",D:"Mengganti alamat domain"},jawaban:"A"}
  ,{id:236,kategori:"Arsitektur Layanan Mikro (Microservices)",pertanyaan:"Apa arti scalability pada microservices?",opsi:{A:"Kemampuan menyesuaikan kapasitas layanan sesuai kebutuhan",B:"Kemampuan mengganti warna aplikasi",C:"Kemampuan menghapus kode",D:"Kemampuan mematikan jaringan"},jawaban:"A"}
  ,{id:237,kategori:"Arsitektur Layanan Mikro (Microservices)",pertanyaan:"Mengapa setiap layanan perlu dipantau?",opsi:{A:"Untuk mengetahui kinerja dan masalah tiap layanan",B:"Agar tidak perlu pengujian",C:"Agar semua layanan memiliki nama sama",D:"Untuk menghapus API"},jawaban:"A"}
  ,{id:238,kategori:"Arsitektur Layanan Mikro (Microservices)",pertanyaan:"Apa fungsi komunikasi sinkron antar layanan?",opsi:{A:"Pemanggil menunggu respons dari layanan tujuan",B:"Pesan tidak pernah dikirim",C:"Semua layanan berhenti",D:"Data otomatis terhapus"},jawaban:"A"}
  ,{id:239,kategori:"Arsitektur Layanan Mikro (Microservices)",pertanyaan:"Apa contoh komunikasi asinkron?",opsi:{A:"Mengirim pesan melalui message broker tanpa menunggu respons langsung",B:"Menunggu setiap proses selesai secara langsung",C:"Menghapus semua pesan",D:"Mematikan server"},jawaban:"A"}
  ,{id:240,kategori:"Arsitektur Layanan Mikro (Microservices)",pertanyaan:"Apa salah satu keuntungan microservices dalam pengembangan aplikasi?",opsi:{A:"Tim dapat mengembangkan layanan berbeda secara lebih mandiri",B:"Tidak membutuhkan pemeliharaan",C:"Tidak membutuhkan keamanan",D:"Semua layanan harus menggunakan bahasa yang sama"},jawaban:"A"}
];

// Menambahkan soal bawaan tanpa menghapus soal buatan pengguna.
function muatSoalBawaan() {
    const tersimpan = JSON.parse(localStorage.getItem("soal") || "[]");

    // Mempertahankan soal buatan pengguna
    const soalPengguna = tersimpan.filter(s => Number(s.id) > 240);

    // Memperbarui seluruh soal bawaan
    localStorage.setItem(
        "soal",
        JSON.stringify([...defaultSoal, ...soalPengguna])
    );
}

muatSoalBawaan();

const dataUser = localStorage.getItem("user");

if (!dataUser) {
  location.replace("login.html");
}

const user = dataUser
  ? JSON.parse(dataUser)
  : { nama: "", nim: "" };

function getSoal() {
  return JSON.parse(localStorage.getItem("soal") || "[]");
}

function getHistory() {
  return JSON.parse(localStorage.getItem("history") || "[]");
}

function logout() {
  localStorage.removeItem("user");
  location.href = "login.html";
}

function renderDashboard() {
  const nama = document.getElementById("namaUser");
  if (nama) nama.textContent = user.nama + " 👋";

  const soal = getSoal();
  const history = getHistory();

  const selesai = document.getElementById("totalKuis");
  if (selesai) selesai.textContent = history.length;

  const rata = document.getElementById("rataNilai");
  if (rata) {
    rata.textContent = history.length
      ? Math.round(history.reduce((a, b) => a + b.nilai, 0) / history.length)
      : 0;
  }

  const jumlah = document.getElementById("jumlahSoal");
  if (jumlah) jumlah.textContent = soal.length;

  const list = document.getElementById("daftarKuis");
  if (!list) return;

  const kategori = [...new Set(soal.map(s => s.kategori))];

  list.innerHTML = kategori.map((k, i) => `
    <div class="quiz-card">
      <div class="quiz-icon">${i % 2 ? "🌐" : "💻"}</div>
      <div class="quiz-info">
        <h3>${k}</h3>
        <p>${soal.filter(s => s.kategori === k).length} soal • Pilihan Ganda</p>
      </div>
      <button class="btn small" onclick="mulaiKuis('${k.replaceAll("'", "\\'")}')">
        Mulai
      </button>
    </div>
  `).join("");
}

function mulaiKuis(kategori) {
  localStorage.setItem("quizKategori", kategori);
  location.href = "quiz.html";
}

function renderHistory() {
  const h = getHistory();
  const rata = document.getElementById("rata");
  const box = document.getElementById("riwayat");

  if (rata) {
    rata.textContent = h.length
      ? Math.round(h.reduce((a, b) => a + b.nilai, 0) / h.length)
      : 0;
  }

  if (box) {
    box.innerHTML = h.length
      ? h.slice().reverse().map(x => `
        <div class="history-card">
          <div><b>${x.kategori}</b><small>${x.tanggal}</small></div>
          <strong>${x.nilai}</strong>
        </div>
      `).join("")
      : '<div class="empty">Belum ada hasil kuis.</div>';
  }
}

document.addEventListener("DOMContentLoaded", renderDashboard);