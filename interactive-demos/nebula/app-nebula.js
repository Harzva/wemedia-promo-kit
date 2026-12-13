// UI-KB · Mika F integration. Copyright 2026 wangzan101, Apache-2.0.
// Adapted the original setLink / pick behavior to a real, protected host draft.
// Upstream revision and changes are recorded in SOURCES.md. No submission hook.
(() => {
  'use strict';
  const base = document.currentScript?.src || new URL('app-nebula.js',document.baseURI).href;
  const mounts = new WeakMap();
  const clean = x => typeof x === 'string' ? x.trim() : '';
  const icon = p => /^(?:\.\/|\/)?(?:[\w-]+\/)*[\w-]+\.(?:png|svg|webp|ico|jpe?g)$/i.test(clean(p)) ? new URL(p,location.href).href : '';
  let loading;
  function rendererReady() {
    if (window.createMikaNebula) return Promise.resolve();
    return loading ||= new Promise((resolve,reject) => {
      const script = document.createElement('script');
      script.src = new URL('nebula-renderer.js',base);
      script.onload = resolve;
      script.onerror = () => { loading = null; reject(new Error('星云绘制脚本加载失败')); };
      document.head.append(script);
    });
  }
  function mount(host, options) {
    const {input, setDraft, confirmReplace, interval} = options;
    if (!host || !input) throw new TypeError('Pass a host element and the existing text input');
    mounts.get(host)?.destroy();
    const root = host.shadowRoot || host.attachShadow({mode:'open'});
    const life = new AbortController();
    const on = (target,event,listener) => target.addEventListener(event,listener,{signal:life.signal});
    const style = document.createElement('link');
    style.rel = 'stylesheet'; style.href = options.stylesheet || new URL('./app-nebula.css',base).href;
    const template = document.createElement('template');
    template.innerHTML = '<section class="phone modeF" aria-label="推荐任务">' +
      '<div class="stage"><canvas id="cv" aria-hidden="true"></canvas><div class="hits"></div></div>' +
      '<div class="under"><h1 class="greet"></h1><div class="value"></div><div class="link">' +
      '<button type="button" hidden class="chip sample out"><img alt=""><span class="text"></span><span class="go" aria-hidden="true">›</span></button>' +
      '</div></div><div class="suggestions" role="group" aria-label="更多示例"></div></section>';
    const sheetReady = new Promise(resolve => { style.onload = resolve; style.onerror = resolve; });
    root.replaceChildren(style,template.content);
    const el = selector => root.querySelector(selector);
    const scene = el('section'), cv = el('canvas'), hits = el('.hits'), sample = el('.sample');
    const suggestions = el('.suggestions');
    scene.classList.toggle('embedded',!!options.embedded);
    const clock = new Date().getHours();
    el('.greet').textContent = options.greeting || (clock<5 || clock>=23 ? '夜深了' : clock<11 ? '早上好' : clock<13 ? '中午好' : clock<18 ? '下午好' : '晚上好');
    el('.value').textContent = options.subtitle || '选个品牌或平台，或者直接告诉我想做什么';
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let sourceItems, engine, current, inserted, pending, glow, serial = 0, composing = false, forced = false, first = true;
    const rows = new Map(), buttons = new Map(), tried = new Set();
    const reduced = () => media.matches || forced || interval === 0;
    function resetLink() {
      ++serial;
      clearTimeout(pending); clearTimeout(glow);
      sample.className = 'chip sample out'; sample.hidden = true; sample.disabled = true;
      current = null;
    }
    function show(id) {
      const item = rows.get(id);
      if (!item || life.signal.aborted) return;
      const key = ++serial;
      clearTimeout(pending); clearTimeout(glow);
      const put = () => {
        if (key !== serial) return;
        current = item.id;
        sample.hidden = false; sample.disabled = false;
        sample.dataset.idea = item.id;
        sample.style.setProperty('--c',item.accent);
        const picture = sample.querySelector('img');
        picture.hidden = !item.iconSrc;
        picture.onerror = () => {picture.hidden = true;};
        if (item.iconSrc) picture.src = item.iconSrc;
        sample.querySelector('.text').textContent = item.kind === 'brand' ? item.app+' · '+item.label : item.label;
        sample.setAttribute('aria-label','填入示例，'+item.app+'，'+item.label);
        const reveal = () => {
          if (key !== serial) return;
          sample.classList.remove('out');
          if (!reduced()) {
            sample.classList.add('glow');
            glow = setTimeout(() => sample.classList.remove('glow'),1600);
          }
        };
        if (reduced()) reveal();
        else requestAnimationFrame(() => requestAnimationFrame(reveal));
      };
      const delay = !sample.hidden && !reduced();
      sample.classList.add('out'); sample.classList.remove('glow');
      if (delay) pending = setTimeout(put,320);
      else put();
    }
    function syncFocus() {
      const typing = input.matches(':focus') || suggestions.contains(root.activeElement) || composing;
      suggestions.inert = !typing;
      scene.classList.toggle('focus',typing);
      engine?.setFocused(typing || !!root.activeElement || paused);
    }
    let paused = false;
    function select(id,{fromChip=false}={}) {
      const row = rows.get(id);
      if (!row || input.disabled || input.readOnly || composing) return false;
      const old = input.value, a = input.selectionStart, b = input.selectionEnd, dir = input.selectionDirection;
      if (old.length && old!==inserted && old!==row.prompt) {
        const ok = confirmReplace ? confirmReplace({id,label:row.label}) : window.confirm('用“'+row.label+'”替换当前草稿？');
        if (ok!==true || input.value!==old) {
          input.focus({preventScroll:true});
          if (input.value===old) input.setSelectionRange(a,b,dir);
          return false;
        }
      }
      if (setDraft) setDraft(row.prompt,id);
      else input.value = row.prompt;
      inserted = row.prompt;
      tried.add(id);
      input.focus({preventScroll:true});
      input.setSelectionRange(input.value.length,input.value.length);
      syncFocus();
      if (!fromChip) engine?.highlight(id);
      return true;
    }
    function coords(event) {
      const rect = cv.getBoundingClientRect();
      return [event.clientX-rect.left,event.clientY-rect.top];
    }
    on(cv,'pointermove', e => {
      if (e.pointerType==='mouse') cv.style.cursor = engine?.hit(...coords(e)) ? 'pointer' : '';
    });
    on(cv,'click', e => {
      const id = engine?.hit(...coords(e));
      if (id) select(id);
    });
    on(sample,'click',()=>select(current,{fromChip:true}));
    // The shortcuts sit above the editor. Keep normal Tab order and multiline editing intact.
    on(input,'keydown',event=>{
      if (event.key!=='ArrowUp' || input.value || composing || event.isComposing ||
          event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !suggestions.firstElementChild) return;
      event.preventDefault();
      suggestions.firstElementChild.focus();
    });
    on(suggestions,'keydown',event=>{
      if (event.key==='Escape') {
        event.preventDefault();
        input.focus({preventScroll:true});
      }
    });
    on(input,'focus',syncFocus);
    on(input,'blur',()=>queueMicrotask(syncFocus));
    on(input,'compositionstart',()=>{composing=true;syncFocus()});
    on(input,'compositionend',()=>{composing=false;syncFocus()});
    on(input,'input',()=>{inserted=null});
    on(root,'focusin',syncFocus);
    on(root,'focusout',()=>queueMicrotask(syncFocus));
    const position = points => {
      for (const {id,x,y,z,s} of points) {
        const n=buttons.get(id);
        if (!n) continue;
        n.style.transform = 'translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%)';
        n.style.zIndex = String(Math.round((z+1)*100));
        n.style.setProperty('--size',Math.max(27,38*s)+'px');
      }
    };
    function update(items) {
      engine?.destroy(); engine = null;
      sourceItems=items;
      resetLink(); rows.clear(); buttons.clear(); hits.replaceChildren();
      for (const it of Array.isArray(items)?items:[]) {
        const id=clean(it?.id),label=clean(it?.label),prompt=clean(it?.prompt);
        if (!id || !label || !prompt || it.enabled===false || rows.has(id) || (input.maxLength>=0 && prompt.length>input.maxLength)) continue;
        const app=clean(it.app)||label, accent=/^#[0-9a-f]{6}$/i.test(it.accent)?it.accent:'#477add';
        const kind=clean(it.kind), iconSrc=icon(it.iconSrc);
        rows.set(id,{id,app,label,prompt,accent,kind,iconSrc});
        // A brand without an official logo is still selectable by name in the composer.
        if (kind==='brand' && !iconSrc) continue;
        const n=document.createElement('button');
        n.type='button'; n.dataset.idea=id; n.dataset.kind=kind; n.className='idea-orb';
        n.setAttribute('aria-label',app+'，'+label);
        n.style.cssText='position:absolute;left:0;top:0;width:var(--size,38px);height:var(--size,38px);background:transparent;border:0;padding:0;pointer-events:none;border-radius:10px';
        n.onclick=()=>select(id);
        n.onfocus=()=>{if (n.matches(':focus-visible')) show(id)};
        hits.append(n);buttons.set(id,n);
        if (buttons.size===24) break;
      }
      suggestions.replaceChildren();
      // F's focused input opens a separate, manually scrollable row of examples.
      const all=[...rows.values()];
      const brands=all.filter(row=>row.kind==='brand');
      for (const row of (brands.length ? brands : all).slice(0,5)) {
        const chip = document.createElement('button');
        chip.type='button'; chip.dataset.idea=row.id; chip.setAttribute('aria-label',row.app+'，'+row.label);
        if (row.iconSrc) {
          const img=document.createElement('img');
          img.alt=''; img.src=row.iconSrc; img.onerror=()=>img.remove();
          chip.append(img);
        }
        chip.append(row.kind==='brand' ? row.app+' '+row.label : row.label);
        chip.onmousedown=e=>e.preventDefault();
        chip.onclick=()=>select(row.id,{fromChip:true});
        suggestions.append(chip);
      }
      suggestions.inert=!input.matches(':focus');
      scene.hidden=!rows.size;
      if (rows.size && !first) boot();
    }
    function boot() {
      if (life.signal.aborted || !rows.size || !window.createMikaNebula) return;
      const orbit=[...buttons.keys()].map(id=>rows.get(id));
      const brands=orbit.filter(row=>row.kind==='brand').map(row=>row.id);
      const featured=(options.featured || (brands.length ? brands : [...buttons.keys()].slice(0,3)))
        .filter(id=>buttons.has(id)&&!tried.has(id));
      engine=window.createMikaNebula(cv,orbit,{onArrive:show,onProject:position,
        focused:input.matches(':focus')||paused,reduced:reduced(),featured,interval,desktopScale:options.desktopScale});
      if (reduced() && !current) show(rows.keys().next().value);
    }
    function applyMotion() {
      scene.classList.toggle('reduced',reduced());
      engine?.setReduced(reduced());
      if (reduced() && !current) show(rows.keys().next().value);
    }
    on(media,'change',applyMotion);
    const api={
      select,update,positions:()=>engine?.positions() || [],
      replay(){update(sourceItems)},
      pause(value){paused=!!value;syncFocus()},
      setReduced(value){forced=!!value;applyMotion()},
      destroy(){
        life.abort();engine?.destroy();engine=null;resetLink();
        if(mounts.get(host)===api){mounts.delete(host);root.replaceChildren()}
      }
    };
    mounts.set(host,api);
    update(options.items);
    scene.classList.toggle('reduced',reduced());
    api.ready=Promise.all([sheetReady,rendererReady()]).then(()=>{first=false;boot()});
    return api;
  }
  window.AppNebula=Object.freeze({mount});
})();
