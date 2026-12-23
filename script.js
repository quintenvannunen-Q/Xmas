{
const $=i=>document.getElementById(i);
const presents=[
  {id:'arcana',title:'Arcana Unleashed',cover:'arcana.jpg'},
  {id:'wow',title:'World of Warcraft',cover:'wow.jpg'},
  {id:'quickstone',title:'Frontiers of Eberron: Quickstone',cover:'quickstone.jpg'},
  {id:'maps1',title:'Czepeku Fantasy Maps',cover:'maps.jpg'},
  {id:'maps2',title:'Czepeku Fantasy Maps',cover:'maps.jpg'},
  {id:'maps3',title:'Czepeku Fantasy Maps',cover:'maps.jpg'},
  {id:'maps4',title:'Czepeku Fantasy Maps',cover:'maps.jpg'}
];
presents.forEach(b=>{b.pre=new Image;b.pre.src=b.cover});
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const known=a=>Array.isArray(a)?[...new Set(a)].filter(i=>presents.some(b=>b.id===i)):[];
let shown=known(load('xmas-shown',[])),busy=false,sure=false;
const get=i=>presents.find(b=>b.id===i);
const paint=(el,b)=>{const m=new Image;m.src=b.cover;m.alt='Picture of '+b.title;el.replaceChildren(m)};
function draw(){
  const n=presents.length-shown.length;
  $('go').disabled=busy||!n;
  $('go').textContent=n?(shown.length?'Open another present':'Open a present'):'Every present is open';
  $('left').textContent=n?'':'Merry Christmas!';
  $('again').hidden=!shown.length||busy;
  $('again').textContent=sure?'Yes, start over':'Wrap them all again';
  // Only opened presents are listed, so the page never shows how many are left
  const open=busy?shown.slice(0,-1):shown;
  $('shelf').hidden=!open.length;
  $('slots').replaceChildren(...open.map(i=>{
    const b=get(i),li=document.createElement('li'),d=document.createElement('div'),p=document.createElement('p');
    li.className='slot';paint(d,b);p.textContent=b.title;li.append(d,p);return li;
  }));
}
function rest(){
  const l=shown.at(-1);$('stage').classList.toggle('open',!!l);
  if(l){paint($('book'),get(l));$('name').textContent=get(l).title}
  else $('name').textContent='Your presents are wrapped and waiting';
  draw();
}
$('go').onclick=()=>{
  const pool=presents.filter(b=>!shown.includes(b.id));if(busy||!pool.length)return;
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
