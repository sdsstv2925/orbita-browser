function paint() {
  const c=document.querySelector('canvas'), ctx=c.getContext('2d')
  const w=c.width=1920, h=c.height=1200
  let seed=81456
  const rnd=()=> (seed=seed*16807%2147483647)/2147483647
  function grad(y, end, stops){
    const g=ctx.createLinearGradient(0,y,0,end)
    stops.forEach(([at,color])=>g.addColorStop(at,color))
    return g
  }
  function disk(x,y,r,fill) {
    ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
  }
  function glow(x,y,r,color) {
    const g=ctx.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7).length===7?color.slice(0,7)+'00':'#ffffff00')
    disk(x,y,r,g)
  }
  ctx.fillStyle=grad(0,945,[[0,'#080d27'],[.47,'#292868'],[.75,'#6453ae'],[.94,'#f08dae'],[1,'#ffd9a8']])
  ctx.fillRect(0,0,w,h)
  glow(280,300,770,'#304b9daa')
  glow(1490,484,600,'#8e63e790')
  glow(990,951,445,'#ffbfa2')
  for(let i=0;i<1400;i++){
    const x=rnd()*w,y=rnd()*815,r=rnd()**5*1.65+.35
    ctx.globalAlpha=rnd()*.8*(1-y/1000)
    disk(x,y,r,'#fff')
    if(r>1.92) {
      ctx.fillRect(x-6,y-.55,12,1.1);ctx.fillRect(x-.55,y-7,1.1,14)
      glow(x,y,14,'#e5e3ff')
    }
  }
  ctx.globalAlpha=1
  const moon=grad(170,505,[[0,'#f6d2fb'],[.24,'#ce96ed'],[.68,'#8664d54d'],[1,'#8664d500']])
  disk(1500,338,168,moon)
  ctx.strokeStyle='#ffdcfa80';ctx.lineWidth=2;ctx.beginPath();ctx.arc(1500,338,168,3.8,5.95);ctx.stroke()
  for (const [x,y,len] of [[315,378,193],[1232,218,101],[440,172,78]]){
    const g=ctx.createLinearGradient(x,y,x+len,y-len*.45)
    g.addColorStop(0,'#ffffffdd');g.addColorStop(1,'#ffffff00')
    ctx.strokeStyle=g;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+len,y-len*.45);ctx.stroke()
    glow(x,y,7,'#fff')
  }
  const sea=943
  function ridge(points,top,bottom,trees) {
    ctx.fillStyle=grad(600,sea,[[0,top],[1,bottom]])
    let prev=points[0],x0=0
    const heights=[]
    function segment(a,b,ya,yb,amp) {
      if(b-a<2){heights[a]=ya;return}
      const m=(a+b)>>1, yy=(ya+yb)/2+(rnd()-.5)*amp
      segment(a,m,ya,yy,amp*.58);segment(m,b,yy,yb,amp*.58)
    }
    for(let i=1;i<points.length;i++){
      const x=Math.floor(i*w/(points.length-1))
      segment(x0,x,prev,points[i],48)
      x0=x;prev=points[i]
    }
    ctx.beginPath();ctx.moveTo(0,sea)
    heights.forEach((v,x)=>ctx.lineTo(x,v))
    ctx.lineTo(w,sea);ctx.fill()
    if(trees) heights.forEach((v,x)=>{
      if(x%4 || v>=sea)return
      const t=rnd()*trees*Math.min(1,(sea-v)/80)
      for(let j=0;j<4;j++) {
        const y=v-t+j*.19*t,r=t*(.06+j*.022)
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-r,y+t*.49);ctx.lineTo(x+r,y+t*.49);ctx.fill()
      }
    })
  }
  ridge([700,753,712,784,814,870,840,871,904,851,870,830,770,722,764,667,729],'#7655ae','#c183bb')
  ridge([668,729,804,796,867,908,929,903,873,867,810,808,722,685],'#3e3686','#845fa6')
  ridge([718,789,832,890,917,954,977,903,862,825,756,621],'#262761','#4e4086',17)
  ridge([777,837,894,938,976,992,931,910,826,744],'#111536','#232258',48)
  ctx.save();ctx.beginPath();ctx.rect(0,sea,w,h-sea);ctx.clip();ctx.translate(0,sea*2);ctx.scale(1,-1)
  ctx.drawImage(c,0,0);ctx.restore()
  ctx.fillStyle=grad(sea,h,[[0,'#38265b22'],[1,'#171632ee']]);ctx.fillRect(0,sea,w,h-sea)
  for(let i=0;i<1800;i++){
    const x=rnd()*w,y=rnd()*260
    ctx.fillStyle=rnd()>.55?'#19123930':'#ffe6ee1c'
    ctx.fillRect(x,sea+y,5+rnd()*72,1+rnd()*2)
  }
  ctx.fillStyle='#0c112d'
  for(const side of [0,1]){
    ctx.save()
    if(side){ctx.translate(w,65);ctx.scale(-1,1)}
    ctx.beginPath();ctx.moveTo(0,905);ctx.lineTo(422,1105);ctx.lineTo(660,h);ctx.lineTo(0,h);ctx.fill()
    for(let i=0;i<135;i++){
      const x=rnd()*560,y=911+x*.47,t=rnd()*240*(1-x/560)+30
      for(let j=0;j<16;j++){
        const a=y-t+j*.056*t,r=t*(.023+j*.008)
        ctx.beginPath();ctx.moveTo(x,a);ctx.lineTo(x-r,a+t*.22);ctx.lineTo(x+r,a+t*.22);ctx.fill()
      }
    }
    ctx.restore()
  }
}
paint()
