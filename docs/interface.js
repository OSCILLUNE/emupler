(()=>{
'use strict';
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
const menu=$('#menu'),btn=$('#menu-btn');
function navigation(on){menu.classList.toggle('open',on);btn.setAttribute('aria-expanded',on);btn.setAttribute('aria-label',on?'Close menu':'Menu')}
btn.onclick=()=>navigation(!menu.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){navigation(false);btn.focus()}});
document.addEventListener('click',e=>{if(!btn.contains(e.target))navigation(false)});
document.addEventListener('focusin',e=>{if(!$('.topbar').contains(e.target))navigation(false)});
if(!$('#systems'))return;
const mark=(list,item)=>list.forEach(n=>n.setAttribute('aria-pressed',n===item));
const inputs=$('.search input'),rows=all('.item'),kinds=all('[data-kind]');
let kind='All',page=0,selected=rows[0];
function selectRow(row){
 selected=row;mark(rows,row);
 all('[data-detail]').forEach(n=>n.hidden=n.dataset.detail!==row?.dataset.code);
 $('#empty').hidden=!!row
}
function filter(){
 const q=inputs.value.toLowerCase().trim();
 const matches=rows.filter(b=>(kind==='All'||b.dataset.type===kind)&&b.dataset.index.includes(q));
 const first=page*5,group=matches.slice(first,first+5);
 rows.forEach(b=>b.hidden=!group.includes(b));
 if(!group.includes(selected))selectRow(group[0]);
 $('.prev').disabled=!page;$('.next').disabled=first+5>=matches.length;
 $('#count').textContent=matches.length?(first+1)+'–'+(first+group.length)+' of '+matches.length:'No systems found';
}
rows.forEach(row=>row.onclick=()=>selectRow(row));
function changeKind(k){kind=k;mark(kinds,kinds.find(e=>e.dataset.kind===kind));page=0;filter()}
kinds.forEach(b=>b.onclick=()=>changeKind(b.dataset.kind));
$('#empty button').onclick=()=>{inputs.value='';changeKind('All');inputs.focus()};
inputs.oninput=()=>{page=0;filter()};
$('.prev').onclick=()=>{page--;filter()};$('.next').onclick=()=>{page++;filter()};
all('[data-system]').forEach(a=>a.onclick=()=>{
 inputs.value='';changeKind('All');
 selected=rows.find(b=>b.dataset.code===a.dataset.system);page=Math.floor(rows.indexOf(selected)/5);filter();selectRow(selected)
});
filter();
const tabs=all('[data-mode]'),actions=all('[data-zone-list]');
function highlight(b){
 const keys=b.dataset.zoneList.split(' ');
 mark(actions,b);all('[data-zone]').forEach(n=>n.classList.toggle('on',keys.includes(n.dataset.zone)));
}
function context(b){
 mark(tabs,b);
 all('[data-actions]').forEach(n=>{n.hidden=n.dataset.actions!==b.dataset.mode;if(!n.hidden)highlight(n.firstElementChild)})
}
tabs.forEach(b=>b.onclick=()=>context(b));
actions.forEach(b=>b.onclick=()=>highlight(b));context(tabs[0]);
})();
