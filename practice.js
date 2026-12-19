let labColors=[]
const standardLesson=course
course=i=>{
 standardLesson(i)
 if(i===4)$('article .note').insertAdjacentHTML('afterend',link('grade','用自己的照片练习对标'))
 if(i!==0)return
 const play=$('#play')
 play.insertAdjacentHTML('beforebegin','<div class=tabs id=media><button class=on>屏幕 · RGB 加色</button><button>纸张 · CMYK 叠印</button></div>')
 const buttons=[...$('#media').children]
 buttons.forEach((b,j)=>b.onclick=()=>{
 $('.inkQuiz')?.remove();buttons.forEach(x=>x.classList.toggle('on',x===b))
 if(!j){play.onclick=play.oninput=null;course(0);return}
 experiment('cmy')
 play.insertAdjacentHTML('afterbegin','<strong>把青墨和黄墨叠到白纸上，看看交叠处是什么颜色。再加黑墨，观察绿色怎么变。</strong>')
 const scene=$('#scene')
 play.insertAdjacentHTML('afterend','<div class="box inkQuiz"><b>纸上小测 · 同样的青墨和黄墨，加入黑墨后会怎样？</b><div class=row><button>更亮</button><button>更暗</button></div><p></p></div>')
 document.querySelectorAll('.inkQuiz button').forEach((el,q)=>el.onclick=()=>{$('.inkQuiz p').textContent=q?'答对了。黑墨减少反射光，绿色会变暗。':'试试先按「青 + 黄」，再按「加 40% 黑墨」，对比同一张白纸。'})
 scene.insertAdjacentHTML('beforebegin','<div id=paper></div><div class=row id=inks></div>')
 const controls=[...play.querySelectorAll('#sliders input')]
 function sheet(){
 let [c,m,y,k]=controls.map(v=>+v.value/100)
 let swatch=(arr)=>'#'+arr.map(n=>r(n).toString(16).padStart(2,'0')).join('')
 let rows=[[255,255,255],[255,240,207],[205,226,229]]
 $('#paper').innerHTML='<div class="samples">'+rows.map((paper,i)=>{
 let printed=swatch(paper.map((p,j)=>p*(1-[c,m,y][j])*(1-k)))
 return '<div style="background:'+swatch(paper)+';display:flex;flex-direction:column;justify-content:center;gap:9px"><div style="background:'+printed+';width:72%;height:70px;border-radius:9px;flex:none"></div>'+['白纸','米黄纸','浅蓝纸'][i]+'</div>'}).join('')+'</div>'
 $('#reading').textContent='同一组墨量在三种纸上的示意。下方色条为白纸结果。K 统一压暗画面，示意不含网点扩大与 ICC。'
 }
 ;[['青 + 黄',100,0,100,0],['加 40% 黑墨',100,0,100,40],['品红 + 黄',0,100,100,0],['空白纸',0,0,0,0]].forEach(([name,...v])=>{let btn=document.createElement('button');btn.textContent=name;btn.onclick=()=>{controls.forEach((el,i)=>el.value=v[i]);controls[0].oninput();sheet()};$('#inks').append(btn)})
 play.oninput=sheet;play.onclick=sheet;sheet()
 })
}
function grade(){
main.innerHTML=title('对标调色','左边放目标，右边放原片。分别点选相同材质、相近受光的位置，再按建议逐项调整。')+`
<section class=gradeLayout><div id=desk>
<div id=gradeView>${['参考图','我的照片'].map((t,i)=>'<div class=frame><div class=between><b>'+t+'</b><input hidden type=file accept="image/jpeg,image/png,image/webp" id=file'+i+'><button onclick="document.getElementById(\'file'+i+'\').click()">换图</button></div><div class=picture><canvas id=pic'+i+'></canvas><i class=mark></i></div><div class=meter id=read'+i+'></div></div>').join('')}</div>
<div class=tabs id=regions><button class=on>浅色布面</button><button>暗部</button><button>主体色</button></div>
<div class=diagnosis id=diagnosis></div>
<div class=row><button id=before>查看原片</button><button id=resetGrade>调色归零</button><button id=demo>恢复练习图</button><button id=downloadPhoto class=dark>导出效果图</button></div>
<p class=muted>示例为原创静物插画。支持 JPG、PNG、WebP 或视频截图，仅读取本机文件。预览及导出为 sRGB，最长边 1600 px，原图不变。</p>
</div>
<div class=box><h3>调节面板</h3><div id=adjustments></div><p class=muted>双击滑杆归零。这里的数值仅用于练习，迁移到软件时看变化方向和画面。</p></div>
</section>
<div class="section box"><h3>跟着软件做一遍</h3><div id=apps class=tabs><button class=on>飞思 Capture One</button><button>剪映专业版</button></div><div id=tutorial></div></div>`
const docs=[
['飞思 · 从基准校正到风格匹配',[
'先建一个新变体，保留原片。让参考与待调片并排显示。先找同一件衣服上受光相近、没有过曝的区域。',
'同款同布料可以用 Normalize。勾选 Exposure 和 White Balance，先用取样工具在参考图选标准色，再用应用工具点目标图对应位置。光线相同只校曝光时，取消 White Balance。',
'在白平衡中校正色温和色调，在曝光里调整体亮度。浅色布面已接近但褶皱太黑，就到 High Dynamic Range 抬 Shadows。白布失去纹理时回收 Highlights。',
'到 Color Editor 选取印花颜色，查看选区后微调 Hue、Saturation 和 Lightness。粉花与肤色一起变化时先建局部蒙版，再处理印花。',
'有 Match Look 的版本，可拖入参考图，选待调照片后点 Apply。先看 Normalize，再逐组检查明暗与颜色。拍产品时用实物标准色复核，避免把参考图的色偏也复制过来。'
],'<a class=link href="https://support.captureone.com/hc/en-us/articles/360002597998-The-Normalize-tool-overview">Normalize 官方说明</a>　<a class=link href="https://support.captureone.com/hc/en-us/articles/22188770298269-Match-Look-Tool">Match Look 官方说明</a>'],
['剪映桌面端 · 先对一帧，再看整个镜头',[
'导入参考图和素材。把参考图放上方轨道，与代表帧交替查看。练习时也可以把两张截图放进本页。交付前隐藏或移除参考轨。',
'选中待调片段，打开调节的基础参数。对照浅色布面，偏黄就往冷调，偏绿就往品红调。逐步修曝光，先别套滤镜。',
'看暗部和浅色布面的差距。暗部单独偏暗就抬阴影，白布太亮就降高光。需要细调时，用 RGB 曲线固定中间调，再轻拉两端。',
'在 HSL 里找最靠近印花的色段，例如红、品红或青。先夸张改变一下饱和度确认影响范围，恢复后再小幅修色相、饱和度和明度。注意同色段的肤色。',
'播放片头、中段、片尾。只把基础风格复制到相似镜头，曝光和白平衡逐段复查。先导出一小段，在实际观看设备上看高光和肤色。'
],'<a class=link href="https://www.capcut.cn/">剪映官网 · 调色功能</a>']]
function select(id,i){[...$(id).children].forEach((b,j)=>b.classList.toggle('on',j==i))}
function tutor(i){select('#apps',i);let [name,steps,source]=docs[i];$('#tutorial').innerHTML='<b>'+name+'</b><ol class=lessonSteps>'+steps.map(t=>'<li>'+t+'</li>').join('')+'</ol>'+source+'<p class=muted>软件版本和语言可能影响工具位置。此处模拟调整方向，不复刻 RAW 解码、视频色彩管理或专有算法。</p>'}
;[...$('#apps').children].forEach((b,i)=>b.onclick=()=>tutor(i));tutor(0)
$('#desk').insertAdjacentHTML('beforeend','<details open><summary>第一次练习 · 试着把三个位置都调近</summary><ol class=lessonSteps><li>看浅色区域，先把曝光推到约 +0.7 EV。比较 ΔL* 与零的距离。</li><li>试着把色温往冷调、色调往绿移。每调一次，看 a* 和 b* 差距有没有缩小。</li><li>切到暗部检查层次，再选主体色看粉球。只改选中色饱和度，观察青球有没有跟着变。</li><li>按「查看原片」回看。单点变好，整张图却不自然时，优先保住产品真实色与纹理。</li></ol><p class=muted>以上起点仅适用于内置练习图。换图后请重新选取三个区域。</p></details>')
let pics=[$('#pic0'),$('#pic1')],contexts=pics.map(c=>c.getContext('2d',{willReadFrequently:true})),raw,region=0,points,show=false,frame,active=0
const fields=[['曝光 EV',-2,2,.05],['色温 · 冷 / 暖',-60,60,1],['色调 · 绿 / 品红',-60,60,1],['对比度',-60,60,1],['高光',-80,80,1],['阴影',-80,80,1],['全局饱和度',-100,100,1],['选中色相偏移 °',-90,90,1],['选中色饱和度',-100,100,1],['选中色明暗',-60,60,1],['L* 明度偏移',-30,30,.5],['a* 绿 − / 红 +',-40,40,.5],['b* 蓝 − / 黄 +',-40,40,.5],['HSB · B 明度偏移 %',-40,40,1]]
$('#adjustments').innerHTML=fields.map(([t,min,max,step],i)=>(i==10?'<div class=note style="padding:10px;font-size:14px">全局精调 · Lab D50 与 HSB<br>b* 控制蓝黄。B 是最大 RGB 通道占比，按百分点调整。</div>':i==7?'<div class=note style="padding:9px;font-size:14px" id=targetHue></div>':'')+'<label><span class=between>'+t+'<b>0</b></span><input type=range aria-label="'+t+'" min="'+min+'" max="'+max+'" step="'+step+'" value=0></label>').join('')
let knobs=[...document.querySelectorAll('#adjustments input')],clip=n=>Math.max(0,Math.min(1,n))
function setCanvas(i,w,h){pics[i].width=w;pics[i].height=h}
function sampleImage(){
 setCanvas(0,840,640);let c=contexts[0]
 function grad(x,y,w,h,a,b){let f=c.createLinearGradient(x,y,w,h);f.addColorStop(0,a);f.addColorStop(1,b);return f}
 c.fillStyle=grad(80,0,760,640,'#fff7ee','#d6c5b3');c.fillRect(0,0,840,640)
 c.fillStyle=grad(0,355,200,640,'#e0cdbd','#fff9f0');c.fillRect(0,355,840,285)
 function shadow(x,y,w,h){c.save();c.translate(x,y);c.scale(w,h);let f=c.createRadialGradient(0,0,0,0,0,1);f.addColorStop(0,'#412b29bb');f.addColorStop(1,'#52312400');c.fillStyle=f;c.fillRect(-1,-1,2,2);c.restore()}
 function ball(x,y,d,l,a,b){shadow(x+35,y+d-3,d*1.6,d*.32);let g=c.createRadialGradient(x-d*.5,y-d*.6,3,x,y,d);g.addColorStop(0,l);g.addColorStop(.63,a);g.addColorStop(1,b);c.fillStyle=g;c.beginPath();c.arc(x,y,d,0,7);c.fill()}
 shadow(460,466,350,64)
 for(let j=0;j<4;j++){let x=242+j*48,y=135+j*48,w=355-j*96,h=330-j*48;c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+w/2);c.arc(x+w/2,y+w/2,w/2,Math.PI,2*Math.PI);c.lineTo(x+w,y+h);c.closePath();c.shadowColor='#4a281c55';c.shadowOffsetX=12;c.shadowBlur=14;c.fillStyle=grad(x,y,x+w,y+h,['#ffdfbf','#ffb0b8','#fbe8bf','#9ac9be'][j],['#ba8062','#ba6375','#d8a45b','#48847c'][j]);c.fill();c.shadowColor='transparent'}
 ball(216,413,123,'#ffe1de','#e993a2','#b95d76');ball(640,430,82,'#bfe0dc','#61a7a9','#386774');ball(508,502,47,'#fff5cc','#f0bb55','#ac7138')
 let img=c.getImageData(0,0,840,640),d=img.data
 for(let i=0;i<d.length;i+=4){let n=(Math.random()-.5)*5;for(let j=0;j<3;j++)d[i+j]+=n}
 c.putImageData(img,0,0);setCanvas(1,840,640)
 for(let i=0;i<d.length;i+=4){let avg=(d[i]+d[i+1]+d[i+2])/3;for(let j=0;j<3;j++)d[i+j]=(.68*d[i+j]+.32*avg)*[.88,.79,.73][j]-6}
 raw=img;points=[[[.18,.2],[.18,.2]],[[.43,.737],[.43,.737]],[[.245,.62],[.245,.62]]];region=0;zero()
}
function sample(i,slot,src){
 let c=pics[i], [u,v]=points[slot][i],x=Math.max(0,Math.min(c.width-5,r(u*c.width)-2)),y=Math.max(0,Math.min(c.height-5,r(v*c.height)-2)),a=[0,0,0]
 let d=src?src.data:contexts[i].getImageData(x,y,5,5).data
 for(let j=0;j<25;j++)for(let k=0;k<3;k++)a[k]+=d[4*(src?(y+Math.floor(j/5))*c.width+x+j%5:j)+k]/6375
 return {mode:'rgb',r:a[0],g:a[1],b:a[2]}
}
function hue(r,g,b){let m=Math.max(r,g,b),d=m-Math.min(r,g,b);if(d<1)return 0;return ((m==r?(g-b)/d:m==g?2+(b-r)/d:4+(r-g)/d)*60+360)%360}
function paint(){
 let [ev,temp,tint,contrast,hi,lo,sat,shift,fine,bright,dl,da,db,dv]=knobs.map(k=>{k.previousElementSibling.lastChild.textContent=k.value;return +k.value})
 let target=cv('hsv')(sample(1,2,raw)),h=target.h||0,local=target.s>.06
 $('#targetHue').textContent=local?'局部调整 · 取自主体色 '+r(h)+'° 附近 ±45°':'先在「主体色」点选有颜色的区域，启用局部调整'
 let out=contexts[1].createImageData(raw.width,raw.height),src=raw.data,d=out.data
 let lut=Array.from({length:256},(_,i)=>{let x=i/255,l=(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)*2**ev;return 255*(l<=.0031308?12.92*l:1.055*l**(1/2.4)-.055)})
 let angle=shift*Math.PI/180,cos=Math.cos(angle),sn=Math.sin(angle)/Math.sqrt(3)
 for(let i=0;i<d.length;i+=4){
 let R=src[i],G=src[i+1],B=src[i+2],w=0
 if(local&&(shift||fine||bright)){let delta=Math.abs(hue(R,G,B)-h);w=clip(1-Math.min(delta,360-delta)/45)*clip((Math.max(R,G,B)-Math.min(R,G,B))/30)}
 let a=lut[R]+temp*.65+tint*.22,b=lut[G]-tint*.55,c=lut[B]-temp*.65+tint*.22
 let y=.2126*a+.7152*b+.0722*c,l=clip(y/255),base=y+(y-128)*contrast/100+hi*l*l*.65+lo*(1-l)**2*.65+w*bright
 let mult=(1+sat/100)*(1+w*fine/100),f=1+w*(cos-1),s=w*sn
 d[i]=base+mult*((a-y)*f+s*(c-b));d[i+1]=base+mult*((b-y)*f+s*(a-c));d[i+2]=base+mult*((c-y)*f+s*(b-a));d[i+3]=255
 }
 if(dl||da||db||dv)adjustAxes(d,dl,da,db,dv)
 contexts[1].putImageData(show?raw:out,0,0);report()
}
function report(){
 select('#regions',region)
 let labs=pics.map((c,i)=>{let rgb=sample(i,region),o=cv('lab')(rgb),hsv=cv('hsv')(rgb),[x,y]=points[region][i];Object.assign(c.nextElementSibling.style,{left:x*100+'%',top:y*100+'%'});$('#read'+i).innerHTML='<i class=chip style="background:'+fmt(rgb)+'"></i>'+fmt(rgb)+' · RGB '+[rgb.r,rgb.g,rgb.b].map(n=>r(n*255)).join(' ')+'<span>L* '+o.l.toFixed(1)+'　a* '+o.a.toFixed(1)+'　<strong>b* '+o.b.toFixed(1)+'</strong></span><span>H '+(hsv.h==null?'—':r(hsv.h)%360+'°')+'　S '+r(100*hsv.s)+'%　<strong>B '+(100*hsv.v).toFixed(1)+'%</strong></span>';return o})
 let [a,b]=labs,L=b.l-a.l,A=b.a-a.a,B=b.b-a.b,D=C.differenceCiede2000()(a,b)
 let tips=[]
 if(Math.abs(L)>2)tips.push((L>0?'偏亮，降低':'偏暗，提高')+['曝光，注意白色纹理','阴影，避免抬灰黑位','选中色明暗'][region])
 if(region!==2){
 if(Math.abs(B)>2)tips.push(B>0?'偏黄，降低 b* 或把色温往冷调':'偏蓝，提高 b* 或把色温往暖调')
 if(Math.abs(A)>2)tips.push(A>0?'偏红，色调稍往绿移':'偏绿，色调稍往品红移')
 }else{
 let c=cv('lch')(a),e=cv('lch')(b),delta=((c.h||0)-(e.h||0)+540)%360-180
 if(Math.abs(delta)>3&&Math.min(c.c,e.c)>5)tips.push('尝试向'+(delta>0?'右':'左')+'微调色相，检查相近色区域')
 if(Math.abs(c.c-e.c)>2)tips.push((c.c>e.c?'增加':'降低')+'选中色饱和度')
 }
 $('#diagnosis').innerHTML='<b>'+(show?'原片':'当前图')+' − 参考图　ΔE00 '+D.toFixed(1)+'</b><p>'+['L*','a*','b*'].map((n,i)=>'Δ'+n+' '+[L,A,B][i].toFixed(1)).join('　')+'　ΔB '+((cv('hsv')(sample(1,region)).v-cv('hsv')(sample(0,region)).v)*100).toFixed(1)+' 个百分点'+'</p><p>'+(tips.length?'当前取样'+tips.join('。同时')+'。':'这个点已较接近，换个位置检查。')+'</p><p class=muted>5 × 5 像素均值，Lab D50。单点只提示方向。不同材质、光源或构图不能靠一个点判断整张图。</p>'
}
function compare(flag){show=flag;$('#before').textContent=flag?'返回调整后':'查看原片';$('#before').classList.toggle('picked',flag);paint()}
function zero(){knobs.forEach(el=>el.value=0);compare(false)}
knobs.forEach(el=>{el.oninput=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(pics[0].isConnected)compare(false)})};el.ondblclick=()=>{el.value=0;compare(false)}})
pics.forEach((c,i)=>{
 c.onclick=e=>{let b=c.getBoundingClientRect();points[region][i]=[clip((e.clientX-b.left)/b.width),clip((e.clientY-b.top)/b.height)];paint()}
 $('#file'+i).onchange=async e=>{let file=e.target.files[0];if(!file)return;e.target.value='';try{
 let img=await createImageBitmap(file);if(!c.isConnected){img.close();return}
 let factor=Math.min(1,1600/Math.max(img.width,img.height));setCanvas(i,Math.max(5,r(img.width*factor)),Math.max(5,r(img.height*factor)))
 let ctx=contexts[i];ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);img.close()
 points.forEach((p,j)=>p[i]=[[.25,.25],[.25,.7],[.5,.5]][j])
 if(i){raw=ctx.getImageData(0,0,c.width,c.height);zero()}else report()
 msg('请在两图上分别点选对应位置')
 }catch{msg('无法读取，请换用 JPG、PNG 或 WebP')}}
})
;[...$('#regions').children].forEach((b,i)=>b.onclick=()=>{region=i;report()})
$('#before').onclick=()=>compare(!show);$('#resetGrade').onclick=zero;$('#demo').onclick=sampleImage
$('#downloadPhoto').onclick=()=>{compare(false);let a=document.createElement('a');a.download='Huebook-grade.png';a.href=pics[1].toDataURL();a.click()}
sampleImage()
}
