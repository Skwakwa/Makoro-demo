const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰';});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰';}));
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('calculate').addEventListener('click',()=>{
  const h=Number(document.getElementById('wall-height').value), l=Number(document.getElementById('wall-length').value), waste=Number(document.getElementById('waste').value);
  const result=document.getElementById('result'), detail=document.getElementById('result-detail');
  if(!Number.isFinite(h)||!Number.isFinite(l)||h<=0||l<=0){result.textContent='Check dimensions';detail.textContent='Enter a wall height and length greater than zero.';return;}
  const area=h*l, base=area*54, total=Math.ceil(base*(1+waste/100));
  result.textContent=total.toLocaleString('en-ZA')+' bricks';
  detail.textContent=area.toFixed(2)+' m² wall area · '+Math.ceil(base).toLocaleString('en-ZA')+' base bricks + '+waste+'% allowance.';
});
document.getElementById('quote-form').addEventListener('submit',e=>{
  e.preventDefault();const f=e.currentTarget;
  const name=f.name.value.trim(),phone=f.phone.value.trim(),interest=f.interest.value,message=f.message.value.trim();
  const body=`Hello Makoro Bricks and Tanks Polokwane,\n\nI'd like to request information/a quote.\nName: ${name}\nPhone: ${phone}\nInterested in: ${interest}\nProject details: ${message||'Please contact me to discuss.'}`;
  window.open('https://wa.me/27637156522?text='+encodeURIComponent(body),'_blank','noopener');
});
document.querySelectorAll('[data-enquiry]').forEach(a=>a.addEventListener('click',()=>{document.getElementById('interest').value='Makoro Tank';}));
