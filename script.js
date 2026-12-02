// Add the school's verified WhatsApp number (country code + number, digits only) before launch.
const WHATSAPP_NUMBER = "91XXXXXXXXXX";
const menuButton=document.querySelector('.menu');
const nav=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'✕':'☰'});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰'}));
document.getElementById('year').textContent=new Date().getFullYear();
document.querySelectorAll('[data-package]').forEach(a=>a.addEventListener('click',()=>{document.querySelector('[name="course"]').value=a.dataset.package}));
document.getElementById('enquiryForm').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget);const msg=["Hello Lucky Driving School! I'd like to enquire about driving lessons.",`Name: ${d.get('name')}`,`Phone: ${d.get('phone')}`,`Package: ${d.get('course')}`,`Preferred time: ${d.get('time')}`,`AC car: ${d.get('ac')}`,`Message: ${d.get('message')||'Not provided'}`].join('\n');if(WHATSAPP_NUMBER.includes('X')){alert('Please add the school’s verified WhatsApp number in script.js before accepting enquiries.');return}window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,'_blank','noopener')});
