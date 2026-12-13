let semua=getSoal(), kategori=localStorage.getItem('quizKategori'), soal=semua.filter(s=>s.kategori===kategori), index=0, jawaban=[], waktu=600, sudahSelesai=false;
if(!soal.length){alert('Soal belum tersedia.');location.href='index.html';}
document.getElementById('judulQuiz').textContent=kategori||'Kuis';
function renderQuestion(){
 const s=soal[index];
 document.getElementById('progressText').textContent=`Soal ${index+1} dari ${soal.length}`;
 document.getElementById('progressBar').style.width=((index+1)/soal.length*100)+'%';
 document.getElementById('pertanyaanQuiz').textContent=s.pertanyaan;
 document.getElementById('opsi').innerHTML=Object.entries(s.opsi).map(([k,v])=>`<button class="option ${jawaban[index]===k?'selected':''}" onclick="pilih('${k}')"><b>${k}</b><span>${v}</span></button>`).join('');
 document.getElementById('nextBtn').textContent=index===soal.length-1?'Selesai':'Berikutnya';
}
function pilih(k){jawaban[index]=k;renderQuestion();}
document.getElementById('nextBtn').onclick=()=>{
 if(!jawaban[index]){alert('Pilih jawaban terlebih dahulu.');return;}
 if(index<soal.length-1){index++;renderQuestion();}else selesai();
};
function selesai(){
 if(sudahSelesai)return;
 sudahSelesai=true;
 let benar=soal.filter((s,i)=>s.jawaban===jawaban[i]).length;
 let nilai=Math.round(benar/soal.length*100);
 let h=getHistory();h.push({kategori,nilai,benar,total:soal.length,tanggal:new Date().toLocaleString('id-ID')});
 localStorage.setItem('history',JSON.stringify(h));localStorage.setItem('hasilTerakhir',JSON.stringify({kategori,nilai,benar,total:soal.length}));
 location.href='hasil.html';
}
function tick(){
 waktu--;let m=Math.floor(waktu/60),s=waktu%60;
 const timer=document.getElementById('timer');
 timer.textContent=`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
 if(waktu<=60)timer.classList.add('warning');
 if(waktu<=0)selesai();
}
renderQuestion();setInterval(tick,1000);