let motif=null,rawView=false,rememberPalette=null,sets=read('palettes',[])
const wrapAngle=x=>((x%360)+360)%360,hexRGB=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))
async function loadMotif(file){
 const bitmap=await createImageBitmap(file)
 const scale=Math.min(1,1400/Math.max(bitmap.width,bitmap.height)),can=document.createElement('canvas')
 can.width=Math.max(1,r(bitmap.width*scale));can.height=Math.max(1,r(bitmap.height*scale))
 const c=can.getContext('2d');c.drawImage(bitmap,0,0,can.width,can.height);bitmap.close()
 const source=c.getImageData(0,0,can.width,can.height),d=source.data, samples=[]
 for(let i=0;i<d.length;i+=4*Math.max(1,Math.floor(d.length/70000)))if(d[i+3]>64)samples.push([d[i],d[i+1],d[i+2]])
 if(!samples.length)throw Error('empty')
 let centers=[samples[0]]
 function closest(a,b,c,score=false){
 let id=0,min=Infinity
 for(let j=0;j<centers.length;j++){let p=centers[j],ds=(a-p[0])**2+(b-p[1])**2+(c-p[2])**2;if(ds<min){min=ds;id=j}}
 return score?min:id
 }
 while(centers.length<4){let far=-1,next;for(let p of samples){let dist=closest(...p,true);if(dist>far){next=p;far=dist}}centers.push(next)}
 let counts
 for(let t=0;t<10;t++){
 let sums=centers.map(()=>[0,0,0]);counts=[0,0,0,0]
 for(let p of samples){let j=closest(...p);counts[j]++;for(let k=0;k<3;k++)sums[j][k]+=p[k]}
 centers=sums.map((v,j)=>counts[j]?v.map(x=>r(x/counts[j])):centers[j])
 }
 const bg=counts.indexOf(Math.max(...counts)),order=[0,1,2,3].filter(i=>i!=bg).sort((a,b)=>counts[b]-counts[a]).concat(bg)
 centers=order.map(j=>centers[j])
 const ids=new Uint8Array(d.length/4)
 for(let i=0;i<d.length;i+=4)ids[i/4]=closest(d[i],d[i+1],d[i+2])
 return {source,centers,ids,palette:centers.map(p=>fmt('rgb('+p.join(',')+')'))}
}
function paintMotif(canvas,tones){
 let {source,centers,ids}=motif,{width,height,data}=source
 if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
 let ctx=canvas.getContext('2d')
 if(rawView){ctx.putImageData(source,0,0);return}
 let out=ctx.createImageData(width,height),pixels=out.data,delta=tones.map((h,i)=>hexRGB(h).map((v,j)=>v-centers[i][j]))
 for(let i=0;i<data.length;i+=4){let change=delta[ids[i/4]];pixels[i]=data[i]+change[0];pixels[i+1]=data[i+1]+change[1];pixels[i+2]=data[i+2]+change[2];pixels[i+3]=data[i+3]}
 ctx.putImageData(out,0,0)
}
function lab(){
 const names=['单色','类似色','互补色','分裂互补','三角','正方形','矩形','自由配色']
 const rules=[[0,0,0],[0,-30,30],[0,180],[0,150,210],[0,120,240],[0,90,180,270],[0,60,180,240]]
 const point=h=>{let o=cv('hsv')(h);return [o.h??0,o.s*100,o.v*100]}
 const toHex=([h,s,v])=>fmt({mode:'hsv',h,s:s/100,v:v/100})
 let pts=[],active=0,turn=0,bg=colors[3],queued=0
 main.innerHTML=title('配色实验','拖动 1 号，整组一起旋转、向外展开或向内收拢。单独拖动副色只改变该点。')+`
 <div class=tabs id=rules>${names.map(n=>'<button>'+n+'</button>').join('')}</div>
 <div class=labGrid><section class=box>
 <div id=disk tabindex=0 role=group aria-label="实心色盘，方向键调整角度"><canvas width=680 height=680></canvas><svg viewBox="0 0 360 360"></svg></div>
 <div class=row id=selectDots></div>
 <div id=editDots></div><div class=row><input id=spotHex aria-label="选中色 HEX" maxlength=7><input id=spotColor aria-label="选中色" type=color><button id=starSpot>收藏单色</button></div>
 <p class=muted id=ruleNote></p>
 </section><section class=box>
 <div class=between><h3>实时换色</h3><input type=file accept="image/png,image/webp,image/jpeg" hidden id=motifFile><button id=uploadMotif>上传图片</button></div>
 <div id=fabricLive></div><div class=row id=roles></div>
 <div class=row><button id=rotateRoles>轮换用色</button><label class=row>底色<input type=color id=ground></label><button id=restore>恢复小萝卜</button></div>
 <div class=row id=customTools><button id=comparePic>看原图</button><button id=extract>取回原图配色</button></div>
 <p class=muted id=fabricHelp></p>
 <div class=row><button class=dark id=exportPic>导出图案</button><button id=saveAll>保存整组</button><button id=toCloth>印花编辑</button></div>
 <hr style="border:0;border-top:1px solid #eee"><h3>角度计算</h3>
 <div id=angleRows></div><p class=muted>以 1 号为主色。输入目标角度或偏移量，自动换算到 0–359.9°。例如 350° + 30° = 20°。</p>
 <div class=row><button id=addDot>增加色点</button><button id=removeDot>移除选中点</button></div>
 </section></div><section class="box section"><h3>我的配色方案</h3><div id=setList></div></section>`
 $('.labGrid').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT')e.target.blur()})
 const disk=$('#disk'),canvas=disk.firstChild,ctx=canvas.getContext('2d'),pixels=ctx.createImageData(680,680)
 for(let i=0;i<680*680;i++){
 let x=(i%680-339.5)/340,y=(Math.floor(i/680)-339.5)/340,s=Math.min(1,Math.hypot(x,y)),h=wrapAngle(Math.atan2(x,-y)*180/Math.PI)/60
 for(let j=0;j<3;j++){let k=(h+[5,3,1][j])%6;pixels.data[i*4+j]=255*(1-s*Math.max(0,Math.min(1,k,4-k)))}
 pixels.data[i*4+3]=255}
 ctx.putImageData(pixels,0,0)
 const digits=v=>+v.toFixed(1)
 function base(h){let [a,s,v]=point(h);if(!s)s=45;if(!v)v=88;pts=rules[harmony].map((d,i)=>[wrapAngle(a+d),s,harmony?v:v*[1,.7,.45][i]])}
 function snap(){return {pts:pts.map(p=>p.slice()),harmony,bg,turn}}
 function restore(o){pts=o.pts.map(p=>p.slice());bg=o.bg;turn=o.turn;harmony=o.harmony;active=0;rawView=false;renderAll()}
 function original(){motif=null;bg='#fff8f0';turn=0;active=0;rawView=false;pts=['#ebc0d3','#92c0c7','#c4c8b0'].map(point);harmony=7;renderAll()}
 function extract(){bg=motif.palette[3];pts=motif.palette.slice(0,3).map(point);harmony=7;active=0;turn=0;rawView=false;renderAll()}
 // Keep unclipped radial differences when a secondary hits the rim or center.
 const radialGap=new WeakMap()
 function move(h,s,v){
 s=Math.max(0,Math.min(100,s))
 let shift=h-pts[active][0]
 if(active===0)pts.slice(1).forEach(p=>{
   const gap=radialGap.get(p)??(p[1]-pts[0][1])
   radialGap.set(p,gap)
   p[0]=wrapAngle(p[0]+shift)
   p[1]=Math.max(0,Math.min(100,s+gap))
 })
 else harmony=7
 pts[active]=[wrapAngle(h),Math.max(0,Math.min(100,s)),Math.max(0,Math.min(100,v))]
 rawView=false;renderAll()
 }
 ;[...$('#rules').children].forEach((b,i)=>b.onclick=()=>{harmony=i;if(i!==7){let [h,s,v]=pts[0];pts=rules[i].map((d,j)=>[wrapAngle(h+d),s,i?v:v*[1,.7,.45][j]])}turn=active=0;rawView=false;renderAll()})
 $('#editDots').innerHTML=['H 色相 °','S 饱和度 %','B 明度 %'].map((label,i)=>'<label>'+label+'<input type=range step=".1" min=0 max="'+(i?100:359.9)+'"><input aria-label="'+label+'" step=".1" type=number></label>').join('')
 const inputs=[...document.querySelectorAll('#editDots input')]
 inputs.forEach((el,i)=>{el[i%2?'onchange':'oninput']=()=>{if(!Number.isFinite(el.valueAsNumber))return renderAll();let p=pts[active].slice();p[Math.floor(i/2)]=+el.value;move(...p)}})
 $('#spotHex').onchange=e=>{let t=e.target.value.trim();if(/^#?[0-9a-f]{6}$/i.test(t))move(...point('#'+t.replace('#','')));else{msg('请输入 6 位 HEX');renderAll()}}
 $('#spotColor').oninput=e=>move(...point(e.target.value))
 $('#starSpot').onclick=()=>{set(scheme[active]);save()}
 const mini=document.createElement('div');mini.id='miniMotif';$('#disk').after(mini)
 let positions=[],drag=null
 function polar(e){let b=disk.getBoundingClientRect(),x=(e.clientX-b.left)*360/b.width-180,y=(e.clientY-b.top)*360/b.height-180;return [wrapAngle(Math.atan2(x,-y)*180/Math.PI),Math.min(100,Math.hypot(x,y)/1.56),x+180,y+180]}
 function handle(e){let [h,s]=polar(e);move(s<.4?pts[active][0]:h,s,pts[active][2])}
 disk.onpointerdown=e=>{if(e.button!==0||drag!==null)return;let [h,s,x,y]=polar(e),i=positions.map(([a,b],j)=>[Math.hypot(x-a,y-b),j]).sort((a,b)=>a[0]-b[0])[0];drag=e.pointerId;disk.setPointerCapture(drag);if(i[0]<15){active=i[1];renderAll()}else handle(e)}
 disk.onpointermove=e=>{if(e.pointerId===drag)handle(e)}
 disk.onlostpointercapture=disk.onpointerup=disk.onpointercancel=()=>drag=null
 disk.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();let [h,s,v]=pts[active];move(h+({ArrowRight:1,ArrowLeft:-1}[e.key]||0),s+({ArrowUp:1,ArrowDown:-1}[e.key]||0),v)}}
 function rows(){
 let a=$('#angleRows')
 if(a.children.length!==pts.length){
 a.innerHTML=pts.map((_,i)=>'<div><button>'+(i+1)+'</button><label>角度 <input type=number step=".1" aria-label="色点'+(i+1)+'角度"></label>'+(i?'<label>偏移 <input type=number step=".1" aria-label="色点'+(i+1)+'偏移"></label>':'<b>主色</b>')+'</div>').join('')
 ;[...a.children].forEach((row,i)=>{row.firstChild.onclick=()=>{active=i;renderAll()};row.querySelectorAll('input').forEach((el,j)=>el.onchange=()=>{
 if(Number.isFinite(el.valueAsNumber)){active=i;move((j?pts[0][0]:0)+el.valueAsNumber,pts[i][1],pts[i][2])}else renderAll()})})
 }
 ;[...a.children].forEach((row,i)=>{row.firstChild.style.background=scheme[i];row.firstChild.style.color=ink(scheme[i]);row.querySelectorAll('input').forEach((el,j)=>{if(document.activeElement!==el||el.value!=='')el.value=digits(wrapAngle(pts[i][0]-(j?pts[0][0]:0)))%360})})
 }
 function renderAll(){
 scheme=pts.map(toHex);let at=i=>scheme[(turn+i)%scheme.length];labColors=[at(0),at(1),at(pts.length===2?1:2),bg]
 let p=pts[active]
 canvas.style.filter='brightness('+p[2]+'%)'
 positions=pts.map(([h,s])=>[180+1.56*s*Math.sin(h*Math.PI/180),180-1.56*s*Math.cos(h*Math.PI/180)])
 disk.lastChild.innerHTML=rep(12,i=>'<text x="'+(180+170*Math.sin(i*Math.PI/6))+'" y="'+(184-170*Math.cos(i*Math.PI/6))+'" font-size="11" text-anchor="middle">'+i*30+'°</text>')+'<polygon points="'+positions.join(' ')+'" fill="none" stroke="white" stroke-width="3"/><polygon points="'+positions.join(' ')+'" fill="none" stroke="#282238" stroke-width="1.4"/>'+positions.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(i===active?14:10)+'" stroke="'+(i===active?'#15111d':'white')+'" stroke-width="2" fill="'+scheme[i]+'"/><text font-size="12" font-weight="700" x="'+x+'" y="'+(y+4)+'" text-anchor="middle" fill="'+ink(scheme[i])+'">'+(i+1)+'</text>').join('')
 $('#selectDots').innerHTML=scheme.map((c,i)=>'<button style="background:'+c+';color:'+ink(c)+'" class="'+(active===i?'chosen':'')+'">'+(i+1)+' '+c.toUpperCase()+'</button>').join('')
 ;[...$('#selectDots').children].forEach((b,i)=>b.onclick=()=>{active=i;renderAll()})
 ;[...$('#rules').children].forEach((b,i)=>b.classList.toggle('on',i===harmony))
 inputs.forEach((el,i)=>el.value=digits(p[Math.floor(i/2)])%(i<2?360:101))
 $('#spotHex').value=scheme[active].toUpperCase();$('#spotColor').value=scheme[active];$('#ground').value=bg
 $('#ruleNote').textContent=active===0?'主色联动 · 色相同步旋转，饱和度同步增减，明度独立。到达圆心或外缘的色点会停在边界。':'正在调整 '+(active+1)+' 号 · 修改后进入自由配色。再转 1 号，整组会保持新的角度差。'
 $('#addDot').disabled=pts.length>=6;$('#removeDot').disabled=pts.length<=2
 rows();rememberPalette={...snap(),seed:hex}
 $('#customTools').style.display=motif?'flex':'none';$('#toCloth').hidden=!!motif
 $('#comparePic').textContent=rawView?'返回换色':'看原图'
 $('#roles').innerHTML=labColors.map((c,i)=>'<span><i style="background:'+c+'"></i>'+(motif?['色区 A','色区 B','色区 C','底色']:['萝卜','叶 A','叶 B','底色'])[i]+' '+c+'</span>').join('')
 $('#fabricHelp').textContent=motif?'按相近颜色分为最多四区，最大色区作为底色。适合平面花稿，照片为近似效果。仅本机处理，导出最长边 1400 px。':'图案使用三色和底色，点「轮换用色」试其他组合。可上传 PNG、JPG、WebP。'
 if(!motif)mini.innerHTML=pattern(...labColors.slice(0,3),360,112,bg).replaceAll('radish','miniRadish')
 if(motif){if(!$('#miniMapped'))mini.innerHTML='<canvas id=miniMapped width=320 height=140></canvas>';if(!$('#mapped'))$('#fabricLive').innerHTML='<canvas id=mapped></canvas>';cancelAnimationFrame(queued);queued=requestAnimationFrame(()=>{if(motif&&$('#mapped')){let src=$('#mapped');paintMotif(src,labColors);let ctx=$('#miniMapped').getContext('2d'),scale=Math.min(320/src.width,140/src.height);ctx.clearRect(0,0,320,140);ctx.drawImage(src,(320-src.width*scale)/2,0,src.width*scale,src.height*scale)}})}
 else $('#fabricLive').innerHTML=pattern(...labColors.slice(0,3),460,270,bg)
 }
 $('#addDot').onclick=()=>{harmony=7;let [h,s,v]=pts.at(-1);pts.push([wrapAngle(h+35),s,v]);active=pts.length-1;renderAll()}
 $('#removeDot').onclick=()=>{harmony=7;pts.splice(active,1);if(!active)pts.forEach(p=>radialGap.delete(p));turn=active=0;renderAll()}
 $('#rotateRoles').onclick=()=>{turn=(turn+1)%pts.length;rawView=false;renderAll()}
 $('#ground').oninput=e=>{bg=e.target.value;rawView=false;renderAll()}
 $('#restore').onclick=original
 $('#uploadMotif').onclick=()=>$('#motifFile').click()
 $('#motifFile').onchange=async e=>{let file=e.target.files[0];if(!file)return;e.target.value='';try{let data=await loadMotif(file);if(disk.isConnected){motif=data;extract()}}catch{msg('请换一张有可见内容的 PNG、JPEG 或 WebP 图片')}}
 $('#comparePic').onclick=()=>{rawView=!rawView;renderAll()}
 $('#extract').onclick=extract
 $('#toCloth').onclick=()=>{colors=labColors.slice();location.hash='print'}
 $('#exportPic').onclick=()=>{let a=document.createElement('a');if(motif){let c=$('#mapped');paintMotif(c,labColors);a.download='Huebook.png';a.href=c.toDataURL()}else{a.download='Huebook.svg';a.href='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(pattern(...labColors.slice(0,3),920,740,bg))}a.click()}
 function list(){
 let box=$('#setList');box.innerHTML=sets.length?'':'<p>保存色点、角度、用色顺序和底色。图片不会保存。</p>'
 sets.forEach((o,i)=>{let card=document.createElement('div');card.className='row';card.innerHTML='<button>'+names[o.harmony]+'　'+[...o.pts.map(toHex),o.bg].map(c=>'<i style="background:'+c+'"></i>').join('')+'</button><button>移除</button>';card.firstChild.onclick=()=>{restore(o);disk.scrollIntoView({block:'center'})};card.lastChild.onclick=()=>{sets.splice(i,1);write('palettes',sets);list()};box.append(card)})
 }
 $('#saveAll').onclick=()=>{sets.unshift(snap());write('palettes',sets);list();msg('已保存在本页下方')}
 if(rememberPalette&&rememberPalette.seed===hex)restore(rememberPalette)
 else{harmony=3;base(hex);renderAll()}
 list()
}
// CIELAB D50 via D50-adapted sRGB matrices. Round only at final display.
const linearByte=Float64Array.from({length:256},(_,n)=>n<=10?n/3294.6:((n/255+.055)/1.055)**2.4)
const encodedByte=Float64Array.from({length:65536},(_,i)=>255*(i/65535<=.0031308?12.92*i/65535:1.055*(i/65535)**(1/2.4)-.055))
function adjustAxes(d,dl,da,db,dv){
 const f=x=>x>216/24389?Math.cbrt(x):(24389/27*x+16)/116
 const inv=x=>x>6/29?x*x*x:27*(116*x-16)/24389
 const enc=x=>encodedByte[Math.max(0,Math.min(65535,Math.round(x*65535)))]
 for(let i=0;i<d.length;i+=4){
 let R=d[i],G=d[i+1],B=d[i+2]
 if(dl||da||db){
 let a=linearByte[R],b=linearByte[G],c=linearByte[B]
 let x=inv(f((.4360747*a+.3850649*b+.1430804*c)/.96422)+dl/116+da/500)*.96422
 let y=inv(f(.2225045*a+.7168786*b+.0606169*c)+dl/116)
 let z=inv(f((.0139322*a+.0971045*b+.7141733*c)/.82521)+dl/116-db/200)*.82521
 R=enc(3.1338561*x-1.6168667*y-.4906146*z);G=enc(-.9787684*x+1.9161415*y+.033454*z);B=enc(.0719453*x-.2289914*y+1.4052427*z)
 }
 if(dv){let top=Math.max(R,G,B),v=Math.max(0,Math.min(255,top+dv*2.55));if(top){R*=v/top;G*=v/top;B*=v/top}else R=G=B=v}
 d[i]=R;d[i+1]=G;d[i+2]=B
 }
}
