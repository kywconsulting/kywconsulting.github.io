(function(){var h=document.documentElement,k='lang',v;try{v=localStorage.getItem(k)}catch(e){}
function set(l){h.lang=l;var b=document.querySelector('.lang');if(b){b.textContent=l==='ko'?'English':'한국어';b.lang='';b.setAttribute('aria-label',l==='ko'?'Switch to English':'한국어로 보기')}}
set(v||(/^ko/i.test(navigator.language)?'ko':'en'));
document.addEventListener('DOMContentLoaded',function(){set(h.lang);document.querySelector('.lang').addEventListener('click',function(){var l=h.lang==='ko'?'en':'ko';try{localStorage.setItem(k,l)}catch(e){}set(l)})})})();
