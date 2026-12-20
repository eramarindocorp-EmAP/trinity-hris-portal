const modal=document.getElementById('modal');
const open=()=>{modal.hidden=false;document.body.style.overflow='hidden'};
const close=()=>{modal.hidden=true;document.body.style.overflow=''};
document.getElementById('loginBtn').addEventListener('click',open);
document.getElementById('heroLogin').addEventListener('click',open);
document.getElementById('closeModal').addEventListener('click',close);
modal.addEventListener('click',e=>{if(e.target===modal)close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
document.getElementById('lang').addEventListener('click',()=>{
 const b=document.getElementById('lang');
 b.textContent=b.textContent==='ID / EN'?'EN / ID':'ID / EN';
 document.documentElement.lang=b.textContent==='EN / ID'?'en':'id';
});