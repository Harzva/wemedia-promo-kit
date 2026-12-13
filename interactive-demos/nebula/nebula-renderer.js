/* App Nebula motion renderer.
 * Copyright 2026 wangzan101 · Apache-2.0 · Mika v0.1.53.
 * Adapted from docs/design/prototypes/2026-11-30-empty-chat-nebula.html (mode F).
 * https://github.com/wangzan101/Mika
 * Upstream commit: 4ae8751b440686ed470c4bac8e496531c2f8cc5c
 * Independent edits: DOM API, rescaling, reduced-motion and lifecycle handling.
 * Copyright and license details are retained in SOURCES.md and Mika-App-Nebula-source.zip.
 */
(() => {
  'use strict';
  const TAU = 6.283, GOLDEN_ANGLE = 2.39996;
  const BASE_RADIUS = 132, BASE_WIDTH = 390, BASE_HEIGHT = 420, TILT = 0.42, INTRO_MS = 3600;
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothOut = t => 1 - Math.pow(1 - t, 3);

  function channels(value) {
    const c = String(value || '').trim();
    let m = /^#([\da-f])([\da-f])([\da-f])$/i.exec(c);
    if (m) return [1,2,3].map(i => parseInt(m[i] + m[i], 16));
    m = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(c);
    if (m) return [1,2,3].map(i => parseInt(m[i], 16));
    m = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i.exec(c);
    return m ? [1,2,3].map(i => clamp(Number(m[i]), 0, 255)) : [111,128,222];
  }
  function roundedSquare(ctx, x, y, w, r) {
    const l = x - w/2, t = y - w/2;
    ctx.beginPath();
    if (ctx.roundRect) { ctx.roundRect(l,t,w,w,r); return; }
    r = Math.min(r,w/2);
    ctx.moveTo(l+r,t); ctx.arcTo(l+w,t,l+w,t+w,r); ctx.arcTo(l+w,t+w,l,t+w,r);
    ctx.arcTo(l,t+w,l,t,r); ctx.arcTo(l,t,l+w,t,r); ctx.closePath();
  }

  function createMikaNebula(canvas, sourceItems, options = {}) {
    if (!(canvas instanceof HTMLCanvasElement)) throw new TypeError('Expected a canvas element');
    const ctx = canvas.getContext('2d', {alpha:true});
    if (!ctx) throw new Error('Canvas 2D is unavailable');

    let width=1, height=1, dpr=1, fit=1, radius=BASE_RADIUS;
    let angle=.6, breath=0, frameTime=performance.now(), raf=0, wait=400;
    let introRemaining=INTRO_MS, beam=null, focused=!!options.focused, reduced=!!options.reduced;
    let disposed=false, hidden=document.hidden, featureCursor=0;
    const featured=Array.isArray(options.featured)?options.featured.slice(0,4).map(String):[];
    const normalInterval=Number.isFinite(options.interval)?Math.max(0,options.interval):null;
    const nodes=[], imageEntries=new Set(), cached=[];
    const rand = Math.random;
    const stars = Array.from({ length: 70 }, () => { const u = rand() * 2 - 1, t = rand() * 6.283, rr = Math.sqrt(1 - u * u), k = 1.15 + rand() * .45; return { x: Math.cos(t) * rr * k, y: u * k, z: Math.sin(t) * rr * k, size: rand() * 1.2 + .3, tw: rand() * 6.28 }; });
    const safeCall=(fn,...args)=>{if(typeof fn==='function'){try{fn(...args);}catch(e){queueMicrotask(()=>{throw e;});}}};

    function resize() {
      if(disposed)return;
      const rect=canvas.getBoundingClientRect();
      width=Math.max(1,rect.width||canvas.clientWidth||BASE_WIDTH);
      height=Math.max(1,rect.height||canvas.clientHeight||BASE_HEIGHT);
      dpr=clamp(window.devicePixelRatio||1,1,3);
      const pw=Math.max(1,Math.round(width*dpr)), ph=Math.max(1,Math.round(height*dpr));
      if(canvas.width!==pw||canvas.height!==ph){canvas.width=pw;canvas.height=ph;}
      ctx.setTransform(dpr,0,0,dpr,0,0);
      // At desktop widths scale all original dimensions by one factor.
      // The projection, aspect ratio, times and depth ordering stay unchanged.
      const maxScale=clamp(Number(options.desktopScale)||1,1,1.65);
      fit=Math.min(maxScale,width/BASE_WIDTH,height/BASE_HEIGHT);
      radius=BASE_RADIUS*fit;
      if(!hidden){if(reduced)drawStatic();else requestFrame();}
    }

    function loadImage(node) {
      const src=String(node.item.iconSrc||'').trim(); if(!src)return;
      let url;
      try{url=new URL(src,document.baseURI);}catch{return;}
      const here=new URL(document.baseURI);
      if(url.protocol!=='data:'&&url.origin!==here.origin)return;
      const image=new Image(), entry={image}; imageEntries.add(entry); node.image=image;
      image.onload=()=>{
        if(disposed||!image.naturalWidth||!image.naturalHeight)return;
        try{
          // Upstream makes the muted layer square and draws the image at
          // native aspect. This matters for rectangular platform marks.
          const w=clamp(image.naturalWidth,1,1024);
          const gray=Object.assign(document.createElement('canvas'), {width:w,height:w});
          const g=gray.getContext('2d');
          if(g){g.filter='saturate(.28) contrast(.88) brightness(1.06)';g.drawImage(image,0,0,w,image.naturalHeight*w/image.naturalWidth);node.grayImage=gray;}
        }catch{node.grayImage=image;}
        if(!hidden){if(reduced)drawStatic();else requestFrame();}
      };
      image.onerror=()=>{node.image=null;node.grayImage=null;if(!hidden){if(reduced)drawStatic();else requestFrame();}};
      image.src=url.href;
    }

    function setItems(items) {
      nodes.length=0;
      imageEntries.forEach(e=>{e.image.onload=null;e.image.onerror=null;e.image.removeAttribute('src');});
      imageEntries.clear(); beam=null; featureCursor=0;
      const valid=Array.isArray(items)?items.filter(x=>x&&x.id!=null):[];
      if(!valid.length){cached.length=0;wait=Infinity;drawStatic();safeCall(options.onProject,[]);return;}
      const count=valid.length;
      for(let i=0;i<count;i++){
        const item=valid[i], y=1-(i+.5)*2/count, r=Math.sqrt(Math.max(0,1-y*y)), t=i*GOLDEN_ANGLE;
        const node={item,id:String(item.id),x:Math.cos(t)*r,y,z:Math.sin(t)*r,open:0,ripple:0,reveal:0,rise:false,image:null,grayImage:null};
        nodes.push(node); loadImage(node);
      }
      angle=.6; breath=0; introRemaining=INTRO_MS; wait=400; featureCursor=0;
      if(reduced)enterReduced();else{frameTime=performance.now();requestFrame();}
    }

    function project() {
      const ca=Math.cos(angle),sa=Math.sin(angle),ct=Math.cos(TILT),st=Math.sin(TILT);
      const cx=width/2,cy=height/2-6*fit;
      cached.length=0;
      for(const node of nodes){
        const x=node.x*ca+node.z*sa, rz=-node.x*sa+node.z*ca;
        const y=node.y*ct-rz*st,z=node.y*st+rz*ct,depth=(z+1)/2;
        cached.push({node,id:node.id,x:cx+x*radius,y:cy+y*radius,z,s:.58+.5*depth,depth});
      }
      cached.sort((a,b)=>a.z-b.z);
      safeCall(options.onProject,cached.map(({id,x,y,z,s})=>({id,x,y,z,s})));
      return cached;
    }
    function rotate(x,y,z){
      const ca=Math.cos(angle),sa=Math.sin(angle),ct=Math.cos(TILT),st=Math.sin(TILT);
      const rx=x*ca+z*sa, rz=-x*sa+z*ca, ry=y*ct-rz*st;
      return {x:rx,y:ry,z:y*st+rz*ct};
    }

    function drawBackground(positions) {
      const cx=width/2,cy=height/2-6*fit;
      const base=ctx.createRadialGradient(cx,cy,10*fit,cx,cy,radius*1.5);
      base.addColorStop(0,'rgba(120,110,255,.07)');base.addColorStop(1,'rgba(120,110,255,0)');
      ctx.fillStyle=base;ctx.fillRect(0,0,width,height);
      for(const p of positions){
        if(p.node.open<.02)continue;
        const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,90*p.s*fit),c=channels(p.node.item.accent).join(',');
        g.addColorStop(0,'rgba('+c+','+(.16*p.node.open)+')');g.addColorStop(1,'rgba('+c+',0)');
        ctx.fillStyle=g;ctx.fillRect(p.x-100*fit,p.y-100*fit,200*fit,200*fit);
      }
      for(const star of stars){
        const q=rotate(star.x,star.y,star.z);if(q.z<-.2)continue;
        const a=(.25+.5*(q.z+1)/2)*(.6+.4*Math.sin(breath*1.3+star.tw));
        ctx.fillStyle='rgba(90,90,110,'+(a*.45)+')';
        ctx.beginPath();ctx.arc(cx+q.x*radius,cy+q.y*radius,star.size*fit,0,TAU);ctx.fill();
      }
      ctx.strokeStyle='rgba(0,0,0,.05)';ctx.lineWidth=fit;
      [1,1.28].forEach(k=>{ctx.beginPath();ctx.ellipse(cx,cy,radius*k,radius*k*Math.sin(TILT)*1.05,0,0,TAU);ctx.stroke();});
    }

    function drawCenter(cx,cy) {
      const b=(Math.sin(breath)+1)/2,h=ctx.createRadialGradient(cx,cy,20*fit,cx,cy,(70+b*10)*fit);
      h.addColorStop(0,'rgba(0,0,0,.06)');h.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=h;ctx.beginPath();ctx.arc(cx,cy,(80+b*10)*fit,0,TAU);ctx.fill();
      ctx.save();ctx.shadowColor='rgba(0,0,0,.25)';ctx.shadowBlur=20*fit;ctx.shadowOffsetY=6*fit;
      ctx.fillStyle='#141414';roundedSquare(ctx,cx,cy,58*fit,17*fit);ctx.fill();ctx.restore();
      ctx.fillStyle='#fff';
      [-8.5,8.5].forEach(dx=>{ctx.beginPath();ctx.roundRect(cx+dx*fit-5.5*fit,cy-9*fit,11*fit,19*fit,5.5*fit);ctx.fill();});
    }

    function drawFallback(node,x,y,w,alpha) {
      const c=channels(node.item.accent),label=Array.from(String(node.item.app||node.item.label||'?')).slice(0,2).join('')||'?';
      ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle='#d6d6d2';roundedSquare(ctx,x,y,w,w*.27);ctx.fill();
      ctx.globalAlpha=alpha*.82;ctx.fillStyle='rgb('+c.join(',')+')';roundedSquare(ctx,x,y,w*.78,w*.22);ctx.fill();
      if(w>=28*fit){ctx.globalAlpha=alpha;ctx.fillStyle='#fff';ctx.font='600 '+Math.max(9,12*fit)+'px -apple-system, BlinkMacSystemFont, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,x,y+.5*fit,w*.72);}
      ctx.restore();
    }

    function drawNode(p) {
      const n=p.node,o=n.open,brand=n.item.kind==='brand';
      const w=38*fit*p.s*(brand?1.1:1),r=w*.27;
      const a=Math.min(1,lerp(brand?.68:.35,1,p.depth)+o*.3);
      const l=p.x-w/2,t=p.y-w/2,img=n.image?.complete&&n.image.naturalWidth?n.image:null,gimg=n.grayImage||img;
      ctx.save();ctx.globalAlpha=a;
      if(p.z<-.35)ctx.filter='blur('+((-p.z-.35)*(brand?.8:2.2)*fit).toFixed(1)+'px)';
      if(n.ripple>0){ctx.strokeStyle=String(n.item.accent||'#7180de');ctx.globalAlpha=n.ripple*.6;ctx.lineWidth=1.5*fit;roundedSquare(ctx,p.x,p.y,w+(1-n.ripple)*34*fit,r+6*fit);ctx.stroke();ctx.globalAlpha=a;}
      if(o>.05){ctx.shadowColor=String(n.item.accent||'#7180de');ctx.shadowBlur=18*o*fit;ctx.shadowOffsetY=3*o*fit;}
      else{ctx.shadowColor='rgba(0,0,0,.10)';ctx.shadowBlur=6*fit;ctx.shadowOffsetY=2*fit;}
      roundedSquare(ctx,p.x,p.y,w,r);ctx.fillStyle='#e6e6e2';ctx.fill();
      ctx.shadowColor='transparent';ctx.shadowBlur=0;ctx.shadowOffsetY=0;
      ctx.save();roundedSquare(ctx,p.x,p.y,w,r);ctx.clip();
      if(img){
        if(o<.98){
          ctx.globalAlpha=a*(brand?.84:.78);
          ctx.drawImage(brand?img:gimg,l,t,w,w);
          if(!brand){ctx.globalAlpha=a*.32;ctx.fillStyle='#fff';ctx.fillRect(l,t,w,w);}
        }
        if(o>.02){
          const reveal=1-Math.pow(1-n.reveal,3),cut=t+w*(1-reveal);
          ctx.save();ctx.beginPath();ctx.rect(l,cut,w,w);ctx.clip();ctx.globalAlpha=a*o;ctx.drawImage(img,l,t,w,w);ctx.restore();
          if(reveal<1){const edge=ctx.createLinearGradient(0,cut-5*fit,0,cut+3*fit);edge.addColorStop(0,'rgba(255,255,255,0)');edge.addColorStop(.6,'rgba(255,255,255,.95)');edge.addColorStop(1,'rgba(255,255,255,0)');ctx.globalAlpha=a;ctx.fillStyle=edge;ctx.fillRect(l,cut-5*fit,w,8*fit);}
        }
      }else drawFallback(n,p.x,p.y,w,a);
      ctx.globalAlpha=a*(1-o*.6);ctx.strokeStyle='rgba(0,0,0,.06)';ctx.lineWidth=fit;roundedSquare(ctx,p.x,p.y,w-fit,r);ctx.stroke();
      ctx.restore();ctx.restore();
    }

    function drawBeam(positions) {
      if(!beam)return;
      const p=positions.find(x=>x.node===beam.node);if(!p)return;
      const x0=width/2,y0=height/2-6*fit,dx=p.x-x0,dy=p.y-y0,len=Math.hypot(dx,dy)||1;
      const cx=x0+dx/2-dy/len*34*fit*beam.side,cy=y0+dy/2+dx/len*34*fit*beam.side;
      const t1=smoothOut(beam.t),t0=Math.max(0,t1-.45);
      const at=t=>[(1-t)**2*x0+2*(1-t)*t*cx+t*t*p.x,(1-t)**2*y0+2*(1-t)*t*cy+t*t*p.y];
      const color=String(beam.node.item.accent||'#7180de');
      for(let i=0;i<22;i++){const a=lerp(t0,t1,i/22),b=lerp(t0,t1,(i+1)/22),[x1,y1]=at(a),[x2,y2]=at(b);ctx.strokeStyle=color;ctx.globalAlpha=i/22*.85;ctx.lineWidth=(.6+1.6*i/22)*fit;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();}
      ctx.globalAlpha=1;const [hx,hy]=at(t1),g=ctx.createRadialGradient(hx,hy,0,hx,hy,10*fit);
      g.addColorStop(0,color);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(hx,hy,10*fit,0,TAU);ctx.fill();
      ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(hx,hy,2*fit,0,TAU);ctx.fill();
    }

    function drawFrame(){
      const ps=project();ctx.clearRect(0,0,width,height);drawBackground(ps);
      ps.filter(p=>p.z<0).forEach(drawNode);drawCenter(width/2,height/2-6*fit);
      if(beam)drawBeam(ps);ps.filter(p=>p.z>=0).forEach(drawNode);
    }
    function drawStatic(){if(disposed)return;const ps=project();ctx.clearRect(0,0,width,height);drawBackground(ps);ps.filter(p=>p.z<0).forEach(drawNode);drawCenter(width/2,height/2-6*fit);ps.filter(p=>p.z>=0).forEach(drawNode);}
    function requestFrame(){if(!disposed&&!hidden&&!reduced&&!raf)raf=requestAnimationFrame(step);}

    function scheduleNext(beamFeatured){
      if(disposed||reduced||hidden||focused){wait=Infinity;return;}
      if(beamFeatured || featureCursor<featured.length){wait=2800;return;}
      wait=normalInterval==null?(2200+rand()*1200)*1.8:normalInterval;
    }
    function autoNode(intro){
      const candidates=cached.filter(p=>p.z>(intro?-.1:.15)&&p.node.open<.15);
      return candidates.length?candidates[Math.floor(rand()*candidates.length)].node:null;
    }
    function launch(intro){
      let node=null,fast=false;
      if(intro){node=autoNode(true);fast=true;}
      else if(featureCursor<featured.length)node=nodes.find(n=>n.id===featured[featureCursor])||null;
      else node=autoNode(false);
      if(!node){if(!intro&&featureCursor<featured.length)featureCursor++;wait=600;return;}
      beam={node,t:0,fast,side:rand()<.5?-1:1,manual:false,notify:!fast};
    }
    function scheduleAfterArrival(fast,beamFeatured){
      if(fast&&introRemaining>0&&!focused&&!reduced&&!hidden){wait=120;return;}
      if(fast&&featureCursor<featured.length&&!focused&&!reduced&&!hidden){wait=200;return;}
      scheduleNext(beamFeatured);
    }
    function arrive(){
      if(!beam)return;
      const b=beam;beam=null;b.node.open=1;b.node.reveal=0;b.node.ripple=1;b.node.rise=false;
      const isFeatured = !b.fast && !b.manual && featureCursor<featured.length;
      if(isFeatured) featureCursor++;
      if(b.notify&&!b.fast)safeCall(options.onArrive,b.node.id);
      scheduleAfterArrival(b.fast,isFeatured);
    }
    function startBeam(node,{fast=false,manual=false,notify=true}={}){
      beam={node,t:0,fast,manual,notify,side:rand()<.5?-1:1};
      if(reduced)arrive();else if(!hidden)requestFrame();
    }

    function step(now){
      raf=0;if(disposed||hidden||reduced)return;
      const dt=Math.min(48,Math.max(0,now-frameTime));frameTime=now;
      const intro=introRemaining>0;
      if(intro)introRemaining=Math.max(0,introRemaining-dt);
      // F decelerates into the quiet phase after the 3.6 s entrance.
      const spin = focused ? 0 : intro ? .00030*(.35+.65*introRemaining/INTRO_MS) : .00012*.45;
      angle+=dt*spin;breath+=dt*.0016;
      if(!focused){wait-=dt;if(!beam&&wait<=0)launch(intro);}
      nodes.forEach(n=>{
        if(n.rise){n.open=Math.min(.9,n.open+dt/900);if(n.open>=.9)n.rise=false;}
        else if(n.open>0&&(!beam||beam.node!==n))n.open=Math.max(0,n.open-dt*.00016);
        if(n.ripple>0)n.ripple=Math.max(0,n.ripple-dt*.0011);
        if(n.open>0&&n.reveal<1)n.reveal=Math.min(1,n.reveal+dt/520);
        if(n.open===0)n.reveal=0;
      });
      if(beam){beam.t+=dt/(beam.fast?520:900);if(beam.t>=1)arrive();}
      drawFrame();requestFrame();
    }

    function enterReduced(){
      if(raf)cancelAnimationFrame(raf);raf=0;beam=null;
      nodes.forEach(n=>{n.open=0;n.reveal=0;n.ripple=0;n.rise=false;});
      if(nodes[0]){nodes[0].open=1;nodes[0].reveal=1;safeCall(options.onArrive,nodes[0].id);}
      drawStatic();
    }
    function setFocused(value){
      focused=Boolean(value);frameTime=performance.now();
      if(focused&&!beam)wait=Infinity;else if(!focused&&!beam&&!reduced)wait=1200;
      if(!focused&&!hidden&&!reduced)requestFrame();
    }
    function setReduced(value){
      const next=Boolean(value);if(next===reduced)return;reduced=next;
      if(reduced)enterReduced();
      else{nodes.forEach(n=>{n.open=0;n.reveal=0;n.ripple=0;});introRemaining=0;wait=1200;if(!hidden){if(reduced)drawStatic();else requestFrame();}}
    }
    function uniqueTarget(id){
      const found=cached.filter(p=>p.id===String(id)).sort((a,b)=>b.z-a.z);
      return found.length?found[0].node:null;
    }
    function highlight(id){
      const node=uniqueTarget(id);if(!node)return false;
      if(reduced){nodes.forEach(n=>{if(n!==node)n.open=0;});node.open=1;node.reveal=1;node.ripple=0;safeCall(options.onArrive,node.id);drawStatic();}
      else startBeam(node,{manual:true,notify:true});
      return true;
    }
    function hit(x,y){
      const found=cached.filter(p=>p.z>-.2&&Math.abs(p.x-x)<=38*fit*p.s*.58&&Math.abs(p.y-y)<=38*fit*p.s*.58).sort((a,b)=>b.z-a.z);
      return found.length?found[0].id:null;
    }
    function positions(){return cached.map(({id,x,y,z,s})=>({id,x,y,z,s}));}
    function handleVisibility(){
      hidden=document.hidden;
      if(hidden){if(raf)cancelAnimationFrame(raf);raf=0;}
      else if(!reduced){frameTime=performance.now();requestFrame();}else drawStatic();
    }
    function destroy(){
      if(disposed)return;disposed=true;if(raf)cancelAnimationFrame(raf);raf=0;
      observer?.disconnect();window.removeEventListener('resize',resize);
      document.removeEventListener('visibilitychange',handleVisibility);
      imageEntries.forEach(e=>{e.image.onload=null;e.image.onerror=null;e.image.removeAttribute('src');});
      imageEntries.clear();nodes.length=0;cached.length=0;ctx.clearRect(0,0,width,height);
    }

    const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(resize):null;
    const mediaQuery=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):null;
    if(observer)observer.observe(canvas);else window.addEventListener('resize',resize);
    document.addEventListener('visibilitychange',handleVisibility);
    resize();
    if(mediaQuery?.matches&&!reduced)reduced=true;

    setItems(sourceItems);

    return Object.freeze({destroy,setFocused,setReduced,highlight,hit,positions,setItems});
  }

  window.createMikaNebula=createMikaNebula;
})();
