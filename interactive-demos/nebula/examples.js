// Offline demo. Selecting an item and copying its draft are separate actions.
const input = document.querySelector('#draft');
const byId = id => document.getElementById(id);
const examples = window.WEMIKA_INTENT_DEMO_IDEAS;
const demo = AppNebula.mount(byId('spot'), {input, items:examples, desktopScale:1.4, featured:window.WEMIKA_FEATURED});
const statusLine = byId('draft-status'), idleStatus = statusLine.textContent;
let resetStatus;
function announce(message) {
  clearTimeout(resetStatus);
  statusLine.textContent = message; statusLine.classList.add('notice');
  resetStatus=setTimeout(()=>{statusLine.textContent=idleStatus;statusLine.classList.remove('notice')},2500);
}
byId('focus-input')?.addEventListener('click',()=>input.focus());
byId('reset').onclick=()=>{ demo.replay(); };
byId('clear').onclick=()=>{
  if (input.value && !confirm('清空当前草稿？')) return;
  input.value='';
  input.dispatchEvent(new Event('input',{bubbles:true}));
  input.focus();
};
const motion=byId('motion'), preference=matchMedia('(prefers-reduced-motion: reduce)');
let quiet=false;
function setMotion() {
  const value=quiet||preference.matches;
  demo.setReduced(quiet);
  motion.setAttribute('aria-pressed',String(value));
  motion.setAttribute('aria-label',motion.title=preference.matches?'系统已开启减少动态效果':value?'恢复星云动画':'减少星云动画');
}
motion.onclick=()=>{
  if(preference.matches){announce('已跟随系统减少动态效果');return;}
  quiet=!quiet; setMotion();
};
preference.addEventListener('change',setMotion);
if(preference.matches) setMotion();
byId('copy').onclick=async()=>{
  if(!input.value){input.focus();announce('先点亮图标，或写下任务');return;}
  try {await navigator.clipboard.writeText(input.value);announce('草稿已复制');}
  catch {input.focus();input.select();announce('已选中草稿，请手动复制');}
};
const list=document.createElement('dialog');
list.className='all-tasks';
list.setAttribute('aria-label','所有推荐任务');
list.innerHTML='<header>推荐任务<button type="button" aria-label="关闭">×</button></header>';
list.querySelector('button').onclick=()=>list.close();
for(const task of examples) {
  const row=document.createElement('button');
  row.type='button';
  const img=document.createElement(task.iconSrc?'img':'span');
  if (task.iconSrc) {
    img.src=task.iconSrc;img.alt='';img.width=28;img.height=28;
    img.onerror=()=>{img.hidden=true};
  }
  const name=document.createElement('span');
  name.textContent=task.app;
  row.append(img,task.label,name);
  row.onclick=()=>{list.close();demo.select(task.id)};
  list.append(row);
}
document.body.append(list);
list.onclose=()=>demo.pause(false);
byId('show-all').onclick=()=>{demo.pause(true);list.showModal();list.scrollTop=0};
input.addEventListener('focus',()=>document.body.classList.add('is-typing'));
input.addEventListener('blur',()=>document.body.classList.remove('is-typing'));
document.addEventListener('keydown',e=>{if(e.key==='Tab')document.body.classList.add('is-keyboard')},true);
document.addEventListener('pointerdown',()=>document.body.classList.remove('is-keyboard'),true);
demo.ready.catch(()=>announce('图标暂时不可用，仍可输入任务'));
