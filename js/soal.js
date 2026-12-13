function renderSoal(){
 const soal=getSoal(), box=document.getElementById('listSoal');
 box.innerHTML=soal.map((s,i)=>`<div class="card question-item"><div><span class="badge">${s.kategori}</span><h3>${i+1}. ${s.pertanyaan}</h3><p>A. ${s.opsi.A}<br>B. ${s.opsi.B}<br>C. ${s.opsi.C}<br>D. ${s.opsi.D}</p><small>Jawaban: <b>${s.jawaban}</b></small></div><button class="danger-btn" onclick="hapusSoal(${s.id})">Hapus</button></div>`).join('');
}
function hapusSoal(id){if(confirm('Hapus soal ini?')){let s=getSoal().filter(x=>x.id!==id);localStorage.setItem('soal',JSON.stringify(s));renderSoal();}}
document.getElementById('formSoal').addEventListener('submit',e=>{
 e.preventDefault();
 const s=getSoal();
 s.push({id:Date.now(),kategori:kategori.value,pertanyaan:pertanyaan.value,opsi:{A:a.value,B:b.value,C:c.value,D:d.value},jawaban:jawaban.value});
 localStorage.setItem('soal',JSON.stringify(s));e.target.reset();renderSoal();alert('Soal berhasil disimpan!');
});
renderSoal();