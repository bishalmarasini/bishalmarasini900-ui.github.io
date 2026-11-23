/* Original scroll-driven aircraft study, drawn locally without dependencies. */
(() => {
  const canvas=document.getElementById('flightParticles'); if(!canvas)return;
  const ctx=canvas.getContext('2d'); if(!ctx)return;
  const story=document.querySelector('.flight-story'), caption=document.getElementById('aircraft-form');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=v=>Math.max(0,Math.min(1,v)); let w=1,h=1,pending=false;
  const outlines=[
    [[0,-1],[.04,-.77],[.06,-.15],[1,.05],[1,.13],[.06,.03],[.035,.67],[.32,.8],[.32,.87],[.025,.8],[0,.96]],
    [[0,-1],[.07,-.86],[.09,-.23],[.9,.18],[.94,.32],[.09,.04],[.06,.62],[.38,.83],[.38,.93],[.04,.78],[0,.94]],
    [[0,-1],[.05,-.76],[.1,-.25],[.83,.56],[.86,.7],[.12,.43],[.11,.72],[.36,.87],[.36,.96],[.04,.84],[0,.95]]
  ];
  function perimeter(half){return half.concat(half.slice(1,-1).reverse().map(([x,y])=>[-x,y]));}
  function sample(poly,n){let lengths=[],sum=0;for(let i=0;i<poly.length;i++){let a=poly[i],b=poly[(i+1)%poly.length];sum+=Math.hypot(b[0]-a[0],b[1]-a[1]);lengths.push(sum);}return Array.from({length:n},(_,k)=>{let d=k/n*sum,i=lengths.findIndex(v=>v>=d),a=poly[i],b=poly[(i+1)%poly.length],prev=i?lengths[i-1]:0,t=(d-prev)/(lengths[i]-prev);return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];});}
  let seed=4103;const random=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};
  const shapes=outlines.map(o=>sample(perimeter(o),900));
  const noise=Array.from({length:900},()=>[random()-.5,random()-.5,random()]);
  const stars=Array.from({length:110},()=>[random(),random(),random()]);
  function draw(){pending=false;const light=document.documentElement.dataset.theme==='light';canvas.dataset.palette=light?'light':'dark';ctx.clearRect(0,0,w,h);ctx.fillStyle=light?'#edf2f1':'#080d11';ctx.fillRect(0,0,w,h);
    const mobile=innerWidth<=760,rect=story.getBoundingClientRect();
    let progress=reduced.matches?.42:clamp((innerHeight*.35-rect.top)/Math.max(1,rect.height-innerHeight*.65));
    const segment=progress*2,a=Math.min(1,Math.floor(segment)),t=clamp(segment-a),blend=t*t*(3-2*t);
    caption.textContent=['Glider','Transport aircraft','Swept-wing aircraft'][Math.min(2,Math.round(segment))];
    stars.forEach(([x,y,z])=>{ctx.fillStyle=light?`rgba(35,79,102,${.15+z*.35})`:`rgba(144,197,223,${.15+z*.4})`;ctx.fillRect(x*w,y*h,1,1);});
    const size=Math.min(w*.43,h*.36),angle=-.32+progress*.75,tilt=.85+.12*Math.sin(progress*Math.PI);
    const transform=(x,y)=>[w*.5+(x*Math.cos(angle)-y*Math.sin(angle))*size,h*.48+(x*Math.sin(angle)+y*Math.cos(angle))*size*tilt];
    // Fine structural lines keep the aircraft legible between particle transitions.
    ctx.strokeStyle=light?'#37667c50':'#8bb8c228';ctx.lineWidth=.7;
    for(const line of [[[0,-.93],[0,.9]],[[-.88,.12],[.88,.12]],[[-.3,.83],[.3,.83]]]){ctx.beginPath();line.forEach(([x,y],i)=>{const q=transform(x,y);i?ctx.lineTo(...q):ctx.moveTo(...q);});ctx.stroke();}
    for(let i=0;i<900;i++){let n=noise[i],x=shapes[a][i][0]*(1-blend)+shapes[a+1][i][0]*blend,y=shapes[a][i][1]*(1-blend)+shapes[a+1][i][1]*blend;
      const scatter=Math.sin(t*Math.PI)*.065;x+=n[0]*(.025+scatter);y+=n[1]*(.025+scatter);
      let q=transform(x,y),bright=i%47===0,r=bright?2.3: .45+n[2]*.9;
      if(bright){let g=ctx.createRadialGradient(q[0],q[1],0,q[0],q[1],15);g.addColorStop(0,light?'#27829d55':'#d7f4ff77');g.addColorStop(1,light?'#27829d00':'#b0e6ff00');ctx.fillStyle=g;ctx.fillRect(q[0]-15,q[1]-15,30,30);}
      ctx.fillStyle=light?(i%13===0?'#9b4d23':bright?'#123f56':`rgba(28,91,119,${.5+n[2]*.5})`):(i%13===0?'#e9b88f':bright?'#eefaff':`rgba(157,210,237,${.35+n[2]*.6})`);ctx.beginPath();ctx.arc(q[0],q[1],r,0,Math.PI*2);ctx.fill();
    }
    // Interior fuselage and wing particles provide depth without filling the silhouette.
    for(let i=0;i<260;i++){let n=noise[i],yy=(i/260)*1.85-.95,xx=n[0]*.085,q=transform(xx,yy);ctx.fillStyle=light?'#245c78b0':'#a4d9ed80';ctx.fillRect(q[0],q[1],1.1,1.1);}
    canvas.dataset.progress=progress.toFixed(3);
  }
  function request(){if(!pending){pending=true;requestAnimationFrame(draw);}}
  function resize(){const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio,2);w=r.width;h=r.height;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);request();}
  addEventListener('themechange',request);new ResizeObserver(resize).observe(canvas);addEventListener('scroll',request,{passive:true});reduced.addEventListener('change',request);resize();
})();
