const defaultSoal = [
    { id: 1, kategori: "Jaringan Komputer", pertanyaan: "Perangkat yang digunakan untuk menghubungkan beberapa jaringan berbeda adalah?", opsi: { A: "Switch", B: "Router", C: "Hub", D: "Repeater" }, jawaban: "B" },
    { id: 2, kategori: "IPv4 & IPv6", pertanyaan: "Berapakah panjang alamat IPv4?", opsi: { A: "32 bit", B: "64 bit", C: "128 bit", D: "256 bit" }, jawaban: "A" },
    { id: 3, kategori: "IPv4 & IPv6", pertanyaan: "Berapakah panjang alamat IPv6?", opsi: { A: "32 bit", B: "64 bit", C: "128 bit", D: "256 bit" }, jawaban: "C" },
    { id: 4, kategori: "Jaringan Komputer", pertanyaan: "Protokol yang digunakan untuk menerjemahkan nama domain menjadi alamat IP adalah?", opsi: { A: "HTTP", B: "FTP", C: "DNS", D: "SSH" }, jawaban: "C" },
    { id: 5, kategori: "OSI Layer", pertanyaan: "Layer OSI yang bertanggung jawab terhadap pengalamatan IP adalah?", opsi: { A: "Physical", B: "Data Link", C: "Network", D: "Application" }, jawaban: "C" },
    { id: 6, kategori: "OSI Layer", pertanyaan: "Ada berapa lapisan dalam model OSI?", opsi: { A: "4 lapisan", B: "5 lapisan", C: "6 lapisan", D: "7 lapisan" }, jawaban: "D" },
    { id: 7, kategori: "OSI Layer", pertanyaan: "Lapisan OSI yang berhubungan dengan media fisik dan pengiriman bit adalah?", opsi: { A: "Physical", B: "Session", C: "Transport", D: "Application" }, jawaban: "A" },
    { id: 8, kategori: "OSI Layer", pertanyaan: "Protokol TCP dan UDP bekerja pada lapisan OSI yang mana?", opsi: { A: "Network", B: "Transport", C: "Data Link", D: "Presentation" }, jawaban: "B" },
    { id: 9, kategori: "Jaringan Komputer", pertanyaan: "Apa fungsi utama switch pada jaringan lokal (LAN)?", opsi: { A: "Mengubah nama domain", B: "Menghubungkan perangkat dalam LAN", C: "Memberi daya ke komputer", D: "Mengenkripsi semua file" }, jawaban: "B" },
    { id: 10, kategori: "Jaringan Komputer", pertanyaan: "Kepanjangan dari LAN adalah?", opsi: { A: "Large Access Network", B: "Long Area Node", C: "Local Area Network", D: "Linked Analog Network" }, jawaban: "C" },
    { id: 11, kategori: "Alamat IP", pertanyaan: "Alamat IP yang digunakan di jaringan lokal dan tidak dirutekan langsung di internet disebut?", opsi: { A: "IP privat", B: "IP publik", C: "IP multicast", D: "IP loopback publik" }, jawaban: "A" },
    { id: 12, kategori: "Alamat IP", pertanyaan: "Manakah contoh alamat IPv4 privat?", opsi: { A: "8.8.8.8", B: "1.1.1.1", C: "192.168.1.10", D: "198.51.100.200" }, jawaban: "C" },
    { id: 13, kategori: "Alamat IP", pertanyaan: "Apa fungsi subnet mask pada jaringan IPv4?", opsi: { A: "Menentukan bagian network dan host", B: "Mengubah IPv4 menjadi nama domain", C: "Mengenkripsi paket", D: "Menentukan alamat MAC perangkat" }, jawaban: "A" },
    { id: 14, kategori: "IPv4 & IPv6", pertanyaan: "Bentuk penulisan alamat IPv4 yang umum adalah?", opsi: { A: "Delapan kelompok heksadesimal", B: "Empat angka desimal dipisahkan titik", C: "Dua angka biner dipisahkan garis miring", D: "Enam kelompok angka dipisahkan titik dua" }, jawaban: "B" },
    { id: 15, kategori: "IPv4 & IPv6", pertanyaan: "Karakter apa yang memisahkan kelompok pada penulisan alamat IPv6?", opsi: { A: "Titik (.)", B: "Koma (,) ", C: "Titik dua (:) ", D: "Garis bawah (_)" }, jawaban: "C" },
    { id: 16, kategori: "IPv4 & IPv6", pertanyaan: "Salah satu alasan utama IPv6 dikembangkan adalah?", opsi: { A: "Mengurangi jumlah alamat IP", B: "Mengatasi keterbatasan jumlah alamat IPv4", C: "Menggantikan semua kabel jaringan", D: "Menghapus kebutuhan router" }, jawaban: "B" },
    { id: 17, kategori: "Jaringan Komputer", pertanyaan: "Alamat yang umumnya melekat pada antarmuka jaringan dan digunakan pada lapisan Data Link adalah?", opsi: { A: "Alamat URL", B: "Alamat MAC", C: "Subnet mask", D: "Nomor port" }, jawaban: "B" },
    { id: 18, kategori: "Jaringan Komputer", pertanyaan: "Perintah ping umumnya digunakan untuk?", opsi: { A: "Menguji keterjangkauan host di jaringan", B: "Mengedit alamat MAC", C: "Membuat akun pengguna", D: "Menghapus konfigurasi router" }, jawaban: "A" },
    { id: 19, kategori: "Jaringan Komputer", pertanyaan: "Layanan yang secara otomatis dapat memberikan alamat IP kepada perangkat adalah?", opsi: { A: "DNS", B: "HTTP", C: "DHCP", D: "SMTP" }, jawaban: "C" },
    { id: 20, kategori: "Alamat IP", pertanyaan: "Alamat 127.0.0.1 pada IPv4 umumnya digunakan untuk?", opsi: { A: "Alamat broadcast jaringan", B: "Loopback atau pengujian pada perangkat sendiri", C: "Alamat DNS publik", D: "Alamat gateway internet" }, jawaban: "B" }
];

// Tambahkan soal bawaan satu kali tanpa menghapus soal buatan pengguna.
const versiSeedSoal = '2';
const soalTersimpan = JSON.parse(localStorage.getItem('soal') || 'null');

if (!Array.isArray(soalTersimpan)) {
    localStorage.setItem('soal', JSON.stringify(defaultSoal));
    localStorage.setItem('quizkuSeedVersion', versiSeedSoal);
} else if (localStorage.getItem('quizkuSeedVersion') !== versiSeedSoal) {
    const idTersimpan = new Set(soalTersimpan.map(soal => soal.id));
    const soalTambahan = defaultSoal.filter(soal => !idTersimpan.has(soal.id));
    localStorage.setItem('soal', JSON.stringify([...soalTersimpan, ...soalTambahan]));
    localStorage.setItem('quizkuSeedVersion', versiSeedSoal);
}
const dataUser = localStorage.getItem('user');

if (!dataUser) {
    location.replace('login.html');
}

const user = dataUser
    ? JSON.parse(dataUser)
    : { nama: '', nim: '' };

function getSoal(){return JSON.parse(localStorage.getItem('soal')||'[]');}
function getHistory(){return JSON.parse(localStorage.getItem('history')||'[]');}

function logout(){localStorage.removeItem('user');location.href='login.html';}

function renderDashboard(){
 const nama=document.getElementById('namaUser'); if(nama) nama.textContent=user.nama+' 👋';
 const soal=getSoal(), history=getHistory();
 const selesai=document.getElementById('totalKuis'); if(selesai) selesai.textContent=history.length;
 const rata=document.getElementById('rataNilai'); if(rata) rata.textContent=history.length?Math.round(history.reduce((a,b)=>a+b.nilai,0)/history.length):0;
 const jumlah=document.getElementById('jumlahSoal'); if(jumlah) jumlah.textContent=soal.length;
 const list=document.getElementById('daftarKuis'); if(!list)return;
 const cats=[...new Set(soal.map(s=>s.kategori))];
 list.innerHTML=cats.map((c,i)=>`<div class="quiz-card"><div class="quiz-icon">${i%2?'🌐':'💻'}</div><div class="quiz-info"><h3>${c}</h3><p>${soal.filter(s=>s.kategori===c).length} soal • Pilihan Ganda</p></div><button class="btn small" onclick="mulaiKuis('${c.replaceAll("'","\\'")}')">Mulai</button></div>`).join('');
}
function mulaiKuis(kategori){localStorage.setItem('quizKategori',kategori);location.href='quiz.html';}

function renderHistory(){
 const h=getHistory(), rata=document.getElementById('rata'), box=document.getElementById('riwayat');
 if(rata) rata.textContent=h.length?Math.round(h.reduce((a,b)=>a+b.nilai,0)/h.length):0;
 if(box) box.innerHTML=h.length?h.slice().reverse().map(x=>`<div class="history-card"><div><b>${x.kategori}</b><small>${x.tanggal}</small></div><strong>${x.nilai}</strong></div>`).join(''):'<div class="empty">Belum ada hasil kuis.</div>';
}
document.addEventListener('DOMContentLoaded',renderDashboard);