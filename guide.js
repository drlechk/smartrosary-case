const $=id=>document.getElementById(id);
const steps=[...document.querySelectorAll('.step')];
const params=new URLSearchParams(location.search);
let pos=Math.max(0,Math.min(steps.length,parseInt(params.get('step'),10)||0));
let colour=params.get('colour')==='2'?1:0;
const theme=$('sr-mode');
function setTheme(dark) {
  document.documentElement.dataset.srTheme=dark?'dark':'light';
  theme.textContent=dark?'☀':'☾';
  theme.setAttribute('aria-pressed',String(dark));
}
let mode;
try{mode=localStorage.getItem('dashboard-theme');}catch{}
setTheme(mode?mode==='dark':matchMedia('(prefers-color-scheme: dark)').matches);
theme.onclick=()=>{
  setTheme(document.documentElement.dataset.srTheme!=='dark');
  try{localStorage.setItem('dashboard-theme',document.documentElement.dataset.srTheme);}catch{}
};
$('lang').onchange=e=>location.assign(e.target.value+'.html?step='+pos+'&colour='+(colour+1)+location.hash);
const preview=$('preview');
preview.onclick=()=>{
  const open=preview.getAttribute('aria-pressed')!=='true';
  preview.setAttribute('aria-pressed',String(open));
  preview.querySelector('img').src=open?'design/open.png':'design/case.png';
  preview.querySelector('span').textContent=open?preview.dataset.close:preview.dataset.open;
};
const track=$('track'), next=$('next');
const colours=[...$('colours').children];
colours.forEach((b,i)=>b.onclick=()=>{colour=i;render();});
function go(i){
  pos=i;
  render();
  if($('guide').getBoundingClientRect().top<66) $('guide').scrollIntoView();
}
steps.forEach((s,i)=>{
  const b=document.createElement('button');
  b.textContent=i+1;
  b.title=b.ariaLabel=s.querySelector('h3').innerText;
  b.onclick=()=>go(i);
  track.append(b);
});
function render(){
  const done=pos===steps.length;
  steps.forEach((s,i)=>{
    s.hidden=pos!==i;
    track.children[i].setAttribute('aria-current',pos===i?'step':'false');
    track.children[i].classList.toggle('past',pos>i);
    $('picture').children[i].hidden=i!==Math.min(pos,steps.length-1);
  });
  colours.forEach((b,i)=>{
    b.setAttribute('aria-pressed',String(i===colour));
    steps[1].querySelectorAll('p')[i].hidden=i!==colour;
  });
  $('counter').textContent=(done?'✓':pos+1)+' / '+steps.length;
  $('complete').hidden=!done;
  $('back').disabled=pos===0;
  next.textContent=done?next.dataset.reset:pos===steps.length-1?next.dataset.done:next.dataset.next+' →';
}
$('back').onclick=()=>go(Math.max(0,pos-1));
next.onclick=()=>go((pos+1)%(steps.length+1));
render();
