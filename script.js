document.querySelectorAll('.pat').forEach(function(p){var n=+p.dataset.n,h='';for(var i=0;i<n;i++)h+='<svg class="o" viewBox="0 0 100 120"><use href="#owl"/></svg>';p.innerHTML=h});
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}})},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
var bar=document.getElementById('bar'),wrap=document.querySelector('.heroWrap'),hero=document.getElementById('hero'),h1=document.getElementById('h1');
function onScroll(){
 var m=document.documentElement.scrollHeight-innerHeight;bar.style.width=(scrollY/m*100)+'%';
 var p=Math.min(1,Math.max(0,scrollY/(wrap.offsetHeight-innerHeight)));
 hero.style.setProperty('--p',p);h1.style.setProperty('--s',1+p*.35);
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
// ads / film mode
var root=document.documentElement,bA=document.getElementById('mAds'),bF=document.getElementById('mFilm');
function setMode(m){root.dataset.mode=m;bA.setAttribute('aria-pressed',m!=='film');bF.setAttribute('aria-pressed',m==='film');try{localStorage.setItem('pnk-mode',m)}catch(e){}}
bA.onclick=function(){setMode('ads')};bF.onclick=function(){setMode('film')};
var saved=null;try{saved=localStorage.getItem('pnk-mode')}catch(e){}
setMode(saved==='film'?'film':'ads');
// work filter
var ft=document.getElementById('ftog'),fc=document.getElementById('fchips'),cur='all';
ft.onclick=function(){var o=fc.classList.toggle('open');ft.setAttribute('aria-expanded',o)};
function applyFilter(){document.querySelectorAll('.wt').forEach(function(w){w.classList.toggle('hide',cur!=='all'&&w.dataset.cat!==cur)});
 document.querySelectorAll('.fchips button').forEach(function(b){b.classList.toggle('on',b.dataset.f===cur)})}
document.querySelectorAll('.fchips button').forEach(function(b){b.onclick=function(){cur=b.dataset.f;applyFilter()}});
bA.addEventListener('click',function(){cur='all';applyFilter()});bF.addEventListener('click',function(){cur='all';applyFilter()});
// draggable owl stickers
var cols=['#7dff82','#ff10a6','#e8b8dc','var(--text)'];
for(var i=0;i<6;i++){(function(i){
 var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 100 120');s.setAttribute('class','stk o');
 var r=(i%2?1:-1)*(6+i*4);s.style.setProperty('--r',r+'deg');s.style.transform='rotate('+r+'deg)';s.style.color=cols[i%4];
 s.style.left=(8+i*15)+'%';s.style.top=(18+(i%3)*22)+'vh';s.innerHTML='<use href="#owl"/>';
 hero.appendChild(s);
 var ox,oy,sx,sy;
 s.addEventListener('pointerdown',function(e){s.setPointerCapture(e.pointerId);s.classList.add('drag');ox=e.clientX;oy=e.clientY;sx=s.offsetLeft;sy=s.offsetTop;e.preventDefault()});
 s.addEventListener('pointermove',function(e){if(!s.classList.contains('drag'))return;s.style.left=(sx+e.clientX-ox)+'px';s.style.top=(sy+e.clientY-oy)+'px'});
 s.addEventListener('pointerup',function(){s.classList.remove('drag')});
})(i)}
