{
const $=i=>document.getElementById(i);
const books=[
  {id:'arcana',title:'Arcana Unleashed',cover:'arcana.jpg'},
  {id:'wow',title:'World of Warcraft',cover:'wow.jpg'},
  {id:'quickstone',title:'Frontiers of Eberron: Quickstone',cover:'quickstone.jpg'},
  {id:'warlord',title:'The Warlord',cover:'warlord.jpg'}
];
books.forEach(b=>{b.pre=new Image;b.pre.src=b.cover});
const wrapped='<svg viewBox="0 0 250 350" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h250v350H0z" fill="#1b6a4d"/><path d="M108 0h34v350h-34zM0 158h250v34H0z" fill="#f4c04e"/><path d="M125 175c-30-52-78-46-66-16 8 16 40 20 66 16zM125 175c30-52 78-46 66-16-8 16-40 20-66 16z" fill="#ffd982" stroke="#b87718" stroke-width="4"/><circle cx="125" cy="174" r="13" fill="#b87718"/></svg>';
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const known=a=>Array.isArray(a)?[...new Set(a)].filter(i=>books.some(b=>b.id===i)):[];
let shown=known(load('xmas-shown',[])),busy=false,sure=false;
const get=i=>books.find(b=>b.id===i);
const paint=(el,b)=>{const m=new Image;m.src=b.cover;m.alt='Cover of '+b.title;el.replaceChildren(m)};
function draw(){
  const n=books.length-shown.length;
  $('go').disabled=busy||!n;
  $('go').textContent=n?(shown.length?'Show me another book':'Show me a book'):'Every book is unwrapped';
  $('left').textContent=n?`${n} ${n===1?'book':'books'} still wrapped`:'Merry Christmas!';
  $('again').hidden=!shown.length||busy;
  $('again').textContent=sure?'Yes, start over':'Wrap them all again';
  $('slots').replaceChildren(...books.map((_,i)=>{
    const li=document.createElement('li'),d=document.createElement('div'),p=document.createElement('p');li.className='slot';
    const b=shown[i]&&!(busy&&i===shown.length-1)?get(shown[i]):null;
    if(b){paint(d,b);p.textContent=b.title}else{d.innerHTML=wrapped;p.textContent='Still a surprise'}
    li.append(d,p);return li}));
}
function rest(){
  const l=shown.at(-1);$('stage').classList.toggle('open',!!l);
  if(l){paint($('book'),get(l));$('name').textContent=get(l).title}
  else $('name').textContent='Four books are wrapped and waiting';
  draw();
}
$('go').onclick=()=>{
  const pool=books.filter(b=>!shown.includes(b.id));if(busy||!pool.length)return;
  const b=pool[Math.floor(Math.random()*pool.length)],s=$('stage'),was=s.classList.contains('open');
  busy=true;sure=false;shown.push(b.id);save('xmas-shown',shown);
  s.classList.remove('open');$('name').textContent='What could it be?';draw();
  setTimeout(()=>s.classList.add('shake'),was?450:0);
  setTimeout(()=>{s.classList.remove('shake');paint($('book'),b);s.classList.add('open')},was?1000:550);
  setTimeout(()=>{busy=false;$('name').textContent=b.title;draw()},was?1800:1350);
};
$('again').onclick=()=>{if(!sure){sure=true;return draw()}sure=false;shown=[];save('xmas-shown',shown);rest();$('go').focus()};
$('snow').innerHTML=Array.from({length:36},(_,i)=>{const r=3+i%4*1.5;return `<i style="left:${i*37%100}%;width:${r}px;height:${r}px;animation-duration:${8+i%7}s;animation-delay:-${i*1.7%14}s"></i>`}).join('');
const hot=window.claude?.hot;hot?.snapshot?.(()=>({shown}));
const start=d=>{if(d?.shown&&!shown.length)shown=known(d.shown);rest()};
hot?.ready?hot.ready(start):start(hot?.data);
}
