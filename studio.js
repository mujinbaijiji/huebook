
const baseDemo=experiment
experiment=function(type,term=''){
baseDemo(type,term)
let container=$('#play'),scene=$('#scene'),readout=$('#reading'),inputs=[...container.querySelectorAll('input')],origin=inputs.map(el=>el.value),oldPaint=inputs[0].oninput
let phase=null;let cleanup=()=>{};let ring=['mono','near','pair','split','tri','rect','ok','hue'].includes(type),split=type=='split',lesson=!!$('article #play'),spread=30,touched=false,timerId=0,generation=0
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b)),mod=v=>(v%360+360)%360,colorsAt=(h,s=.53,v=.89)=>fmt({mode:'hsv',h:mod(h),s,v}),svg=(w,h,body)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" class="diagram">'+body+'</svg>',pt=(a,d=124)=>[176+d*Math.sin(a*Math.PI/180),176-d*Math.cos(a*Math.PI/180)],line=(a,b,extra='')=>'<path d="M'+a+' L'+b+'" stroke="#292338" stroke-width="2" '+extra+'/>',dot=(p,c,i=0,size=11)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+size+'" fill="'+c+'" stroke="#211b32" stroke-width="2.6" data-point="'+i+'"/>',txt=(a,b,c)=>'<text x="'+a+'" y="'+b+'" font-size="13" font-weight="600" text-anchor="middle" fill="#443857">'+c+'</text>'
const ui=document.createElement('div');ui.className='direct';scene.before(ui)
let info=document.createElement('div');info.className='coach';$('#sliders').after(info)
function feedback(t,yes=false){info.textContent=t;info.classList.toggle('pass',yes)}
function value(i=0){return +inputs[i].value}
function setVal(i,v){inputs[i].value=r(v)}
function repaint(){oldPaint();draw()}
function stop(){cleanup();cancelAnimationFrame(timerId);generation++;if($('#spinBtn'))$('#spinBtn').textContent='演示旋转'}
function pointer(el,start,move,end=()=>{}){
let id=null
function pos(e){let b=el.getBoundingClientRect();return [(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height,e]}
el.classList.add('directTouch')
el.onpointerdown=e=>{if(id!=null||e.button!==0)return;stop();if(start(...pos(e))===false)return;id=e.pointerId;el.setPointerCapture(id);touched=true}
el.onpointermove=e=>{if(id===e.pointerId)move(...pos(e))}
el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{if(e.pointerId===id){id=null;end()}}
}
function act(label,f){let b=document.createElement('button');b.textContent=label;b.onclick=()=>{stop();touched=true;f();repaint()};return b}
let tools=document.createElement('div');tools.className='demoTools';ui.after(tools)
let draw=()=>{},resetExtra=()=>{}
if(ring){
setVal(0,split?32:type=='ok'?25:210)
let rot=document.createElement('div');rot.className='dial';ui.append(rot)
let side=document.createElement('div');side.className='angles';ui.append(side);ui.classList.add('wheelLayout')
let offsets=()=>({pair:[0,180],split:[0,180-spread,180+spread],near:[0,-30,30],tri:[0,120,240],rect:[0,60,180,240],ok:[0,90,180,270]}[type]||[0])
let off=0,edge=0
function angle(x,y){return mod(Math.atan2(x-.5,.5-y)*180/Math.PI)}
function rotate(x,y){if(Math.hypot(x-.5,y-.5)<.09)return;let a=angle(x,y);if(edge){spread=clamp(r(30+(mod(a-off+180)-180)*edge),12,75)}else{let h=mod(r(a-off));setVal(0,split&&Math.abs(h-188)<=2?188:h)}repaint()}
pointer(rot,(x,y,e)=>{let a=angle(x,y),d=Math.hypot(x-.5,y-.5)*352,h=value(),j=offsets().findIndex(o=>Math.hypot(...pt(h+o).map((n,i)=>n-[x,y][i]*352))<21);if(d<94||d>173)return false
edge=0;off=j<0?0:a-h;if(j>0&&split&&e.shiftKey){edge=j==1?-1:1;off=a-(spread-30)*edge}
if(j<0)rotate(x,y)},rotate)
let arc=(a,b,d)=>'<path d="M'+pt(a,d)+' A '+d+' '+d+' 0 0 1 '+pt(b,d)+'" stroke="#7150c9" stroke-width="3" fill="none"/>'
draw=()=>{
let h=value(),o=phase===null?offsets():phase<=1?[0,180*phase]:[0,180-spread*(phase-1),180+spread*(phase-1)],pts=o.map(n=>pt(h+n)),opp=mod(h+180)
let body=rep(12,j=>line(pt(j*30,148),pt(j*30,153))+txt(...pt(j*30,163).map((n,i)=>i?n+4:n),j*30+'°'))
body+=phase!==null?(phase<=1?arc(h,h+180*phase,82):arc(opp-spread*(phase-1),opp+spread*(phase-1),83)+line(pt(h),pt(opp),'stroke-dasharray="4 5"')+dot(pt(opp),'white',-1,5)):split?line(pt(h),pt(opp),'stroke-dasharray="4 5"')+dot(pt(opp),'white',-1,5)+arc(opp-spread,opp+spread,83):''
body+=pts.length>1?'<polygon points="'+pts.join(' ')+'" fill="#765bcd12" stroke="#312947" stroke-width="2.3"/>':line(pt(h),[176,176])
if(split&&phase===null&&h!==188)body+=dot(pt(188,149),'#7653cc',-2,4)
body+=dot(pts[0],'#fff',0,17)+pts.map((p,i)=>dot(p,colorsAt(h+o[i]),i,i?11:12)).join('')+'<circle cx="176" cy="176" r="35" fill="white" stroke="#ddd5ec"/>'+txt(176,172,'主色')+txt(176,190,h+'°')
rot.innerHTML=svg(352,352,body)
side.innerHTML='<b>拖动圆环上的色点</b>'+o.map((n,i)=>'<div class=degreeRow><i style="background:'+colorsAt(h+n)+'"></i><span>'+(i?(n>0?'+':'')+n+'°':'主色')+'</span><b>'+mod(h+n)+'°</b></div>').join('')+(split?'<div class=equation>正对面 '+opp+'°<br>向两侧各分开 '+spread+'°</div>':'')
if(phase!==null){
let caption=phase<=1?'先从主色顺时针转 '+r(phase*180)+'°':'从互补色 '+opp+'° 向两侧各转 '+r((phase-1)*spread)+'°'
side.innerHTML='<b>'+caption+'</b>'+o.map((n,i)=>'<div class=degreeRow><i style="background:'+colorsAt(h+n)+'"></i><span>'+(!i?'主色':phase===1?'互补色':phase<1?'旋转中':'分裂色')+'</span><b>'+mod(r(h+n))+'°</b></div>').join('')
scene.innerHTML='<div class=samples>'+o.map(n=>'<div style="background:'+colorsAt(h+n)+'">'+mod(r(h+n))+'°</div>').join('')+'</div>';readout.textContent=caption;feedback('点击圆环即可接手操作。');return}
if(split){let a=mod(opp-spread),b=mod(opp+spread);scene.innerHTML='<div class=samples>'+[h,a,b].map(n=>'<div style="background:'+colorsAt(n)+'">'+n+'°</div>').join('')+'</div>'
readout.textContent=h+'° + 180° ≡ '+opp+'°　·　'+opp+'° ± '+spread+'° 得到 '+a+'°、'+b+'°（绕回 0°）'
feedback(h===188&&spread===30?'✓ 找到了！188° 的正对面是 8°，两侧分别是 338° 和 38°。':h===188?'主色已到 188°。把分裂角调回 30°，验证经典组合。':'目标 188° · '+(mod(188-h)<=180?'顺时针 ':'逆时针 ')+Math.min(mod(188-h),mod(h-188))+'°。白色小点标记互补色。',h===188&&spread===30)
$('#spreadVal').textContent=spread+'°';$('#spread').value=spread}
else feedback('点圆环任意位置选色，拖动色点连续旋转。下方滑块支持键盘微调。')
}
let spin=document.createElement('button');spin.id='spinBtn';spin.textContent='演示旋转';spin.onclick=()=>{if(spin.textContent=='暂停'){stop();return}let start=performance.now(),from=value(),token=++generation;spin.textContent='暂停';function frame(now){if(token!==generation||!rot.isConnected)return;let q=Math.min(1,(now-start)/6400);setVal(0,mod(r(from+360*q)));repaint();if(q<1)timerId=requestAnimationFrame(frame);else stop()}timerId=requestAnimationFrame(frame)}
tools.append(spin,act('逆时针 1°',()=>setVal(0,mod(value()-1))),act('顺时针 1°',()=>setVal(0,mod(value()+1))))
if(split){
const guide=document.createElement('button');guide.textContent='演示 180° 再分开';guide.className='dark';tools.prepend(guide)
cleanup=()=>{if(phase!==null){phase=null;guide.textContent='演示 180° 再分开';repaint()}}
guide.onclick=()=>{let active=phase!==null;stop();if(active)return;guide.textContent='停止演示';let from=performance.now(),token=++generation;function animate(now){if(generation!==token||!rot.isConnected)return;let u=now-from;phase=u<=2400?u/2400:u<=3350?1:1+Math.min(1,(u-3350)/1850);draw();if(u<5800)timerId=requestAnimationFrame(animate);else stop()}timerId=requestAnimationFrame(animate)}
let apply=act('看印花效果',()=>{colors=[colorsAt(value()+180-spread),colorsAt(value()),colorsAt(value()+180+spread),'#fff8f0'];location.hash='print'});tools.append(apply)
tools.insertAdjacentHTML('afterend','<label class="spread">分裂角　<b id=spreadVal></b><input type=range id=spread min=12 max=75 value=30></label>');$('#spread').oninput=e=>{stop();spread=+e.target.value;repaint()};resetExtra=()=>spread=30}
if(type!='ok')scene.classList.add('short')
}


else if(type=='rgb'||type=='cmy'){
let light=type=='rgb',labels=light?'RGB':'CMYK',original=[[119,79],[77,149],[161,149]],points=original.map(p=>p.slice()),index
if(lesson){setVal(0,255);setVal(1,0);setVal(2,0)}
ui.classList.add('wheelLayout');ui.innerHTML='<div class="mixBoard"></div><div class="switches"></div>'
let board=ui.firstChild
function move(x,y){points[index]=[clamp(x*240,42,198),clamp(y*236,42,194)];draw()}
pointer(board,(x,y,e)=>{index=points.findIndex(([a,b])=>Math.hypot(a-240*x,b-236*y)<28);return index>=0},move)
resetExtra=()=>points=original.map(p=>p.slice())
draw=()=>{
board.style.background=light?'#000':'#fff'
board.innerHTML=svg(240,236,points.map(([a,b],j)=>'<circle style="mix-blend-mode:'+(light?'screen':'multiply')+'" cx="'+a+'" cy="'+b+'" r="66" fill="rgb('+[0,1,2].map(i=>light?(i==j?value(i):0):r(255*(i==j?1-value(i)/100:1)*(1-value(3)/100)**(1/3))).join(',')+')"/>').join('')+points.map(([a,b],i)=>dot([a,b],'white',i,13)+txt(a,b+4,labels[i])).join(''))
ui.lastChild.innerHTML='<b>拖动字母，改变重叠</b>'+inputs.map((v,i)=>'<button aria-pressed="'+(+v.value>0)+'">'+labels[i]+'　'+v.value+'　'+(+v.value?'关闭':'开启')+'</button>').join('')
ui.lastChild.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{setVal(i,value(i)?0:+inputs[i].max);repaint()})
let success=light&&value()==255&&value(1)==255&&!value(2)
feedback(success?'✓ 红光和绿光相加得到黄光。再打开蓝光，观察白色。':light?'下方色条显示三束光全部重合时的结果。试着只开启红光与绿光。':'下方色条是三层色料全部重合并加入黑版的理想结果。',success)
};scene.classList.add('short')
}
else if(['curve','blue','red','green','ev'].includes(type)){
let j=['red','green','blue'].indexOf(type),ev=type=='ev',tint=['#db4161','#269065','#317ee0'][j]||'#7147bb'
let gradient=['#242333','#5a556a','#92747b','#c8b798','#d5c2d1','#f4eae2','#fdfafa']
ui.classList.add('wheelLayout');ui.innerHTML='<div class=plot></div><div class=swatchCompare></div>'
let panel=ui.firstChild
function adjust(x,y){let p=clamp((224-248*y)/204,0,1);setVal(0,ev?Math.log2(Math.max(.125,p*8)):j>=0?(Math.abs(p-.5)<.018?0:p*255-128):p*255);repaint()}
pointer(panel,adjust,adjust)
let map=q=>ev?Math.min(1,q*2**value()):q<=.5?2*q*(j>=0?(128+value())/255:value()/255):1-2*(1-q)*(1-(j>=0?(128+value())/255:value()/255))
function adjustColor(c){let s=ev?'lrgb':'rgb',o=cv(s)(c);[...'rgb'].forEach((k,i)=>{if(j<0||j===i)o[k]=map(o[k])});return fmt(o)}
draw=()=>{
let m=ev?.125:.5,d=map(m),x=24+204*m,y=224-d*204
panel.innerHTML=svg(248,248,'<rect x="24" y="20" width="204" height="204" fill="white"/>'+rep(5,i=>line([24,20+i*51],[228,20+i*51],'opacity=".09"')+line([24+i*51,20],[24+i*51,224],'opacity=".09"'))+line([24,224],[228,20],'stroke-dasharray="4 5" opacity=".4"')+'<polyline points="'+rep(65,i=>(24+204*i/64)+','+(224-map(i/64)*204)+' ')+'" stroke="'+tint+'" stroke-width="3" fill="none"/>'+dot([x,y],tint)+txt(126,242,ev?'线性输入':'输入')+txt(12,16,'出'))
ui.lastChild.innerHTML='<b>原图</b>'+pattern(gradient[4],'#74b5c3','#adb991',300,108,gradient[5])+'<b>调整后</b>'+pattern(...[gradient[4],'#74b5c3','#adb991'].map(adjustColor),300,108,adjustColor(gradient[5]))
let arr=Array.from({length:9},(_,i)=>adjustColor(greyColor(i/8)))
scene.innerHTML='<div class=samples>'+arr.map(c=>'<div style="background:'+c+'"></div>').join('')+'</div>'
readout.textContent=ev?'曝光 '+value()+' EV　·　纯白 '+arr.filter(c=>c=='#ffffff').length+' 格':'输入 128　·　输出 '+r(d*255)+'　·　中灰 '+arr[4]
feedback(ev?'在曲线图上滑动改变曝光。亮部靠近上边界时检查纹理。':j>=0?(value()==0?'✓ 三通道重新平衡，中灰不再偏色。':'上下拖动彩色控制点。当前中灰偏'+(value()>0?['红','绿','蓝']:['青','品红','黄'])[j]+'，试着回到虚线。'):'上下拖动控制点改变中间调。虚线代表输入和输出相同。',j>=0&&value()==0)}
function greyColor(q){return fmt({mode:'rgb',r:q,g:q,b:q})}
scene.classList.add('short')
}
else if(type=='lab'||type=='diff'){
let full=type=='lab';ui.classList.add('wheelLayout');ui.innerHTML='<div class=plane></div><div class=angles></div>';let plane=ui.firstChild
function adjust(x,y){if(full){setVal(1,110*x-55);setVal(2,55-110*y)}else setVal(0,40*x);repaint()}
pointer(plane,adjust,adjust)
draw=()=>{let l=full?value():85,a=full?value(1):value(),b=full?value(2):3,cc=(a,b)=>fmt({mode:'lab',l,a,b}),position=(a,b)=>[full?110+2*a:5.5*a,full?110-2*b:110]
plane.innerHTML=svg(220,220,rep(22,i=>'<rect x="'+10*i+'" width="11" height="220" fill="'+cc(full?i*5-52.5:i*40/22,3)+'"/>')+(full?rep(22,j=>rep(22,i=>'<rect x="'+10*i+'" y="'+10*j+'" width="10.5" height="10.5" fill="'+cc(i*5-52.5,52.5-j*5)+'"/>')):'')+line([0,110],[220,110],'opacity=".4"')+(full?line([110,0],[110,220],'opacity=".4"')+txt(110,17,'黄 +b*')+txt(110,213,'蓝 −b*')+txt(22,100,'绿')+txt(198,100,'红'):'')+dot(position(18,3),'none',0,11)+dot(position(a,b),'white',1,6))
ui.lastChild.innerHTML='<b>试样减标准样</b>'+[l-85,a-18,b-3].map((d,i)=>'<div class=degreeRow><span>Δ'+'Lab'[i]+'*</span><b>'+d+'</b> '+(d==0?'一致':(d>0?['偏亮','偏红','偏黄']:['偏暗','偏绿','偏蓝'])[i])+'</div>').join('')
let yes=a==18&&b==3&&l==85;feedback(yes?'✓ 色值相同，ΔE 为零。':full?'拖白点到黑圈内，再调整 L*，让三项差值都变为零。':'左右拖动试样白点，与标准样黑圈对齐。',yes)}
}


else {
let x0,v0,originalScene,showBefore=false
function start(x,y){x0=x;v0=value();if(type=='area'){setVal(0,(1-x)*100);repaint()}}
function move(x,y){let e=inputs[0];setVal(0,type=='area'?(1-x)*100:v0+(x-x0)*(e.max-e.min)*(type=='register'?2:1.5));repaint()}
pointer(scene,start,move)
let instructions={contrast:'左右拖动背景，看两块相同的粉色如何变化。',motif:'在印花上左右拖动，改变第二组叶片颜色。',density:'横向拖开花型，观察每个萝卜之间的空白。',register:'左右拖动叶片版，让叶片和根部对齐。',cloth:'在布面上左右拖动，改变底色。',area:'拖动两色交界，调整色块的面积。',tone:'横向划过色带，浏览 12 种不同色调。',meta:'在色块上横向滑动，切换两种光源。',dot:'在网点上横向拖动，改变半径。',alpha:'左右拖动粉色层，观察底色怎样透出来。'}
if(type=='motif')setVal(0,0)
if(type=='tone'||type=='motif'||type=='meta'||type=='profile'||type=='contrast'||type=='cloth'){
let presets=type=='tone'?paletteTone:type=='meta'?['光源 A','光源 B']:type=='profile'?['指定','转换']:type=='contrast'?['相同背景','不同背景']:type=='motif'?['叶片同色','交替叶色']:['暖底','冷底']
presets.forEach((s,i)=>tools.append(act(s,()=>setVal(0,presets.length==12?i:i*inputs[0].max))))
}
if(type=='motif'){tools.append(act('套用到印花预览',()=>{colors=['#e1b3c7','#62a8ae',fmt(C.interpolate(['#62a8ae','#cdd298'])(value()/100)),'#fff9f0'];location.hash='print'}))}
if(type=='spectrum'||type=='xyz'||type=='linear'||type=='bits'||type=='ev'){
ui.innerHTML='<div class=bars></div>'
}
draw=()=>{let v=value(),pass=type=='register'&&v===0||type=='motif'&&v>=90||type=='wcag'&&C.wcagContrast('#e1b3c7',fmt({mode:'rgb',r:v/100,g:v/100,b:v/100}))>=4.5
feedback(pass?({register:'✓ 已套准，水平偏移为零。',motif:'✓ 叶片已明显分成两组，萝卜的粉色保持不变。',wcag:'✓ 达到普通文字 AA 对比度。'}[type]):instructions[type]||'在图上左右拖动观察变化，也可以用下方滑块精调。',pass)
if(type=='area'){let cut=scene.querySelector('.samples');cut.style.background='linear-gradient(to right,#c5e4dd '+(100-v)+'%,#db4463 '+(100-v)+'%)';cut.innerHTML='<i style="position:absolute;left:clamp(0px,calc('+(100-v)+'% - 13px),calc(100% - 26px));top:40%;height:28px;width:26px;background:white;border:2px solid #222;border-radius:22px"></i>'}
if(type=='motif'||type=='register'||type=='density'||type=='warm'||type=='cloth')scene.classList.add('fabricScene')
if(type=='contrast'||type=='alpha'){scene.querySelectorAll('i').forEach(el=>el.style.width='43%')}
if(type=='spectrum'){ui.firstChild.innerHTML=[.8*v,15,7.5].map((n,i)=>'<div style="width:'+n+'%;background:'+['#ef7470','#8bbc76','#719bd2'][i]+'">'+n.toFixed(1)+'</div>').join('')}
if(['xyz','linear','bits'].includes(type)){let f=q=>type=='xyz'?v*q/100:type=='bits'?Math.round(q*(2**v-1))/(2**v-1):cv('rgb')({mode:'lrgb',r:q,g:q,b:q}).r;ui.innerHTML=svg(300,110,line([12,96],[288,96])+line([12,96],[12,6])+line([12,96],[288,6],'stroke-dasharray="4 4" opacity=".35"')+'<polyline fill="none" stroke="#7553be" stroke-width="2.5" points="'+rep(257,i=>(12+i/256*276)+','+(96-90*f(i/256))+' ')+'"/>'+dot([12+276*(type=='linear'?v/100:.5),96-90*f(type=='linear'?v/100:.5)],'#c6afff',0,5))}
tools.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('picked',type=='tone'?i==v:i*+inputs[0].max==v))}
}
if(split){let status=document.createElement('div');status.className='liveHint';ui.before(status);let redraw=draw;draw=()=>{redraw();status.textContent=phase!==null?readout.textContent:value()===188&&spread===30?'✓ 188° 正对 8°，再分开得到 338°、38°。':'将双圈主色转到紫色刻度 188°，分裂角保持 30°。';status.classList.toggle('pass',value()===188&&spread===30&&phase===null)}}
let init=inputs.map(v=>v.value)
inputs.forEach((e,i)=>{e.oninput=()=>{stop();touched=true;repaint()};e.setAttribute('aria-label',e.parentElement.querySelector('span').firstChild.textContent)})
$('#reset').onclick=()=>{stop();resetExtra();init.forEach((v,i)=>inputs[i].value=v);repaint()}
repaint()
}

