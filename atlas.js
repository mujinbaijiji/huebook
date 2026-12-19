const chapters=['视觉感知','数字色值','配色法则','色调美学','摄影调色','光与材料','色彩科学','印花生产']
const entries=`同时对比|Simultaneous contrast|contrast|两块完全相同的粉色，置于不同明暗或色相的底色上，看起来会有差异。视觉系统会参照周围环境判断颜色。|把粉色包边放在米白与深蓝底布上。先预测哪边更亮，再把背景差异降至零。
明度|Lightness|light|明度描述相对于同样照明下白色的明暗感。CIELAB 用 L* 表示，通常以 0 表示黑，100 表示参考白。|眯眼看一组印花。若轮廓几乎消失，尝试拉开主体和底布的明度。
色相|Hue · H|hue|红、黄、绿、蓝等颜色类别可以排成圆环。HSB 的红在 0°，青在 180°，360° 又回到红。|比较 350° 与 10°，最短距离只有 20°。完全无彩色没有唯一色相。
饱和度|Saturation · S|sat|在 HSV 中，饱和度等于最大与最小通道之差除以最大值，黑色约定为零。不同模型中的 S 不能直接比较。|保持 H 和 V，逐渐减小 S。看看叶子从鲜艳变灰时，粉色是否更突出。
彩度|Chroma · C|chroma|在 LCH 里，彩度是颜色到中性轴的距离。相同明度下，彩度越高，颜色通常越鲜明。|先安排明度，再给视觉焦点更高彩度。不同色相可显示的彩度上限不同。
面积对比|Proportion|area|大面积颜色建立总体印象，小面积强色能形成焦点。色样各占一半时的判断，未必适用于细包边。|把玫红从一半缩到一条细线。比较哪一版更适合婴童睡袋。配色比例没有固定答案。
视觉层级|Visual hierarchy|area|视觉焦点同时受明暗、彩度、面积和位置影响。小面积的高对比图形也能先被看见。|缩小商品图，观察第一眼看见的是品牌、包边还是图案。只保留一个最强对比点。
色适应|Chromatic adaptation|warm|在同一光照下停留一段时间，视觉系统会逐渐调整对白色的判断。刚从暖灯房间到日光下，颜色感受会变化。|对色前让眼睛适应观察环境，尽量避免鲜艳墙面反光。示意图仅表现色偏。
文字对比度|WCAG contrast|wcag|网页文字可读性与前景、背景的相对亮度有关。WCAG AA 普通文字至少 4.5∶1，大号文字至少 3∶1。|浅粉作背景时，把字从浅灰调到深灰，观察比值。色相差异大也可能难读。
#
RGB 加色|Red Green Blue|rgb|显示器通过红绿蓝三通道组合产生颜色。8 位时每个通道从 0 到 255。通道相等时，在标准 sRGB 中呈中性灰。|红和绿都最大得到黄色。再增加蓝通道，观察何时变白。
十六进制|HEX|rgb|六位 HEX 每两位记录一个通道。E1、B3、C7 分别等于十进制 225、179、199。网页常规 HEX 按 sRGB 理解。|用转换器输入 #E1B3C7，再把最后两位改成 FF，观察蓝通道增加的效果。
Mac 取色|0–1 · 归一化 RGB|rgb|确认数码测色计选用 sRGB。小数乘以 255 后四舍五入可得到 8 位数值，反算时会有量化误差。|0.884、0.701、0.780 对应 225、179、199。在转换器的 Mac 小数栏输入验证。
透明度|Alpha · RGBA|alpha|Alpha 为 0 时完全透明，1 时完全不透明。半透明粉色在两种底色上会合成两种不同颜色。|当印花文件有透明像素，先分别放在白底和深色底上查边缘。
位深|8 bit / 16 bit|bits|每通道位数控制可用编码级数。提高位深有助于减少反复调色时的断层。色域范围由所用空间决定。|看渐变里的台阶。柔和背景宜在高位深文件中调色，最后按交付要求导出。
HSB 与 HSV|Hue Saturation Brightness / Value|sat|两者通常指同一模型，B 或 V 取归一化 RGB 的最大通道。纯蓝和纯黄都可达到 100%，视觉亮度却差很多。|用它快速选色，再到 OKLCH 中检查系列颜色的明暗。
HSL 与 HWB|Lightness / Whiteness Blackness|hsl|HSL 的 L 是最大与最小 RGB 通道的平均值。HWB 用最小通道表示白度，用 1 减最大通道表示黑度。|固定 H 和 S 改变 HSL 的 L。比较纯色加白与加黑的方向。
sRGB 与广色域|Display P3 / Adobe RGB / ProPhoto RGB|chroma|这些 RGB 空间的原色、白点或传递函数有所不同。同一组三通道数值可能对应不同的颜色。|保留原始配置文件，给通用网页交付时转换到 sRGB 并复查鲜艳颜色。示意图仅显示 sRGB。
视频颜色|YCbCr / YUV / Rec.709 / Rec.2020|sat|数字视频常以 Y′CbCr 分开保存亮度信号和色差信号。YUV 源于模拟电视。Rec.709 与 Rec.2020 定义不同的原色等参数。|商品视频偏灰时，先核对源文件与导出设置的色彩标记和信号范围，再调整饱和度。
#
单色配色|Monochromatic|mono|围绕同一色相改变明暗与纯度。轮廓主要由层次区分。|试一版粉色系印花，让叶子比萝卜深一档。缩小后检查是否仍能辨认。
类似色|Analogous|near|在色环上取一组邻近色。相邻角度越小，越依赖明暗与面积建立区别。|试用玫粉、珊瑚和橙粉。保留一种最鲜艳的颜色做焦点。
互补色|Complementary|pair|在指定色环上相差 180°。HSB 的红对青、黄对蓝。换用传统绘画色环，互补关系会改变。|两边都很鲜艳时可能抢眼，先把其中一种缩成小面积。
分裂互补色|Split complementary|split|从主色对面向两侧各偏一个角度。常用 30°，即主色加 150° 和 210°。|青蓝 188° 对应 338° 和 38°。小萝卜照片取样约 333° 和 70°，属于近似关系。低饱和处色相易受光影影响。
三角配色|Triadic|tri|在同一色环上等距取三色，每对最短距离为 120°。几何对称不保证视觉重量相等。|让一个颜色承担底色，另两种分别用于轮廓与点缀。
矩形与方形|Tetradic / Square|rect|两组互补色构成矩形，四点等距时成为正方形。可以把它理解为两套不同的冷暖呼应。|做多色花版时，先降低其中一对的饱和度，避免四个焦点同时竞争。
冷暖关系|Warm & cool|warm|冷暖常靠相互比较判断。同一粉色靠近橙色时可能显冷，靠近蓝紫时又显暖。|让暖粉主体与偏冷的青叶搭配，再换暖灰底。看粉色是否仍然突出。
主色与强调色|Dominant / Accent|area|主色决定系列印象，强调色吸引注意力。底布面积最大时，也要参与配色判断。|先试 60、30、10 的面积分配，再按实际包边宽度和印花密度改动。
色彩节奏|Rhythm|motif|相同形状反复出现，颜色的交替和间隔构成节奏。固定一项、改变一项有利于识别系列。|固定萝卜粉，把两组叶色逐渐拉开。观察重复感从安静变活泼的过程。
#
PCCS 色调|Tone · 日本配色体系|tone|PCCS 将明度和彩度组合为色调，可跨色相讨论相近的气质。常用 12 个有彩色调。|在下方切换色调，比较同一组三色。屏幕示意用于辨别差异，正式编号请核对实体色票。
浅淡与柔和|Pale / Light / Soft|tone|Pale 通常明度高且彩度低。Light 保持轻快并有更多色感。Soft 比浅淡色更有重量。|婴童图案可以先从淡色底开始，用柔和色画轮廓。不要让叶子在白底上消失。
鲜艳与明快|Vivid / Bright / Strong|tone|Vivid 彩度突出，Bright 偏明快，Strong 保留较强色感。高彩度色适合测试视觉焦点。|给一套浅色包装只换一个高彩度标志，观察焦点是否压过产品名。
深浓与暗色|Deep / Dark / Dark grayish|tone|Deep 在偏暗中仍有浓郁色感，Dark 明度较低，Dark grayish 更靠近深灰。|试着把纯黑文字换成深蓝灰，再检查文字对比度。
灰调层次|Light grayish / Grayish / Dull|tone|浅灰调轻，灰调接近中性，浊色调仍有一定色感。灰调之间往往靠细微冷暖和明暗分层。|深浅接近时，先拉开明度，再决定是否提高彩度。
加白、加黑与加灰|Tint / Shade / Tone|tint|传统配色中，Tint 指加白，Shade 指加黑，Tone 可指加灰。这里用数字插值示意，真实颜料结果会不同。|同一玫红混入三种中性色，比较哪种适合底布。
孟塞尔体系|Munsell H V/C|light|用色相 Hue、明度 Value、彩度 Chroma 标记。例如 5R 5/6 依次表示色相、明度和彩度。|比较实物色票时先找接近的明度，再找色相和彩度。其数值不能按 HSB 百分比读取。
自然色彩系统|NCS|hue|NCS 依据对基本色的视觉相似程度组织颜色。色相 Y90R 表示在黄与红之间更接近红。|室内和材料设计常见。跨体系沟通时附上实物样本与照明要求。
低调与高调|Low key / High key|light|画面整体集中于暗部是低调，集中于亮部是高调。两者都可以保留少量反向明暗的焦点。|浅色床品主图保留较深的细节，让高调画面仍能看清布料边缘。
#
白平衡|White balance|warm|对白色参照作校正，让光源造成的整体偏色减弱。色温方向处理蓝黄，色调方向常处理绿与品红。|让中间灰块尽量中性，同时检查粉色。米白布料不适合直接当灰卡。
曝光|Exposure · EV|ev|线性光信号增加一档相当于乘二，超过显示上限后细节会被剪掉。|将曝光推高，看浅色布料的两档亮色何时合并。
曲线|Tone curve|curve|横轴表示输入，纵轴表示输出。对角线保持原值，抬高中间点会提亮中间调。|试着提亮灰阶中部，检查两端是否仍有区别。
蓝通道与黄色|Blue curve|blue|提高蓝通道会增加蓝色倾向，降低则偏黄。作用强度可以随明暗区域变化。|观察灰阶上的中间色块，寻找既不蓝也不黄的位置。
红通道与青色|Red curve|red|红通道降低时，绿蓝相对更强，画面往青色移动。|试着给中间调加入青色，比较中性灰与暖肤色的反应。
绿通道与品红|Green curve|green|提高绿通道偏绿，降低偏品红。它是调整偏绿色环境反光的一个方向。|把灰块从偏绿拉回中性。留心本来就偏绿的图案是否失去色感。
黑场与白场|Clipping|ev|当多个像素都被压到黑或推到白，它们原有的明暗区别就会消失。|增大曝光，数一数亮部还剩几种白。成片中布料纹理消失时先检查剪切。
局部调色|Mask · 二级调色|motif|先通过蒙版或选色范围限定区域，再改变局部色相、亮度或饱和度。|只改变第二组叶子的颜色。留意粉色与底布仍维持原值。
画面匹配|Shot matching|contrast|一组图片先对齐曝光与中性色，再比较关键产品色及其周围环境。读数相同也可能看起来不同。|让两个背景接近，观察同一色样看起来怎样变化。
#
光谱与反射|Spectrum · SPD|spectrum|对于普通非荧光物体，反射光谱取决于光源光谱和材料的反射率。照明缺少某段波长时，材料无法凭反射补回它。|拖动示意光源，观察三个简化波段的反射量。真实测色需要完整光谱。
色温|CCT · Kelvin|warm|常见白光中较低的相关色温看起来偏暖，较高的偏冷。相同色温的光源也可能有不同光谱。|比较暖白与冷白下的中灰。这里仅示意外观，不把屏幕颜色当成标准光源。
D50 与 D65|标准照明体|warm|D50 与 D65 是规定了光谱分布的日光照明体，相关色温约为 5000 K 与 6500 K。|比较偏暖与偏冷白点示意。验收时使用约定的对色灯箱，普通同色温灯不能替代。
显色性|CRI · Ra|spectrum|显色性描述光源相对参照光呈现物体颜色的表现。平均显色指数不能说明每一种具体布料的还原程度。|降低红段能量，观察红色材料的反射变化。不要用这个三段模型计算 Ra。
减色混合|CMY / RYB|cmy|青、品红、黄理想色料分别吸收红、绿、蓝光。传统绘画也常使用红黄蓝 RYB，实际混色取决于颜料光谱。|先用青色，再加黄色，观察绿色。三者最大时，理想结果为黑色。
颜料与染料|Pigment / Dye|cmy|颜料常以不溶颗粒分散，染料常以分子形式着色。两者对纤维、粘合和固色的要求不同。|试着叠加吸收通道。真实混料还要考虑散射、浓度和纤维，不能依示意图开配方。
透明与遮盖|Opacity|alpha|透明层让底色参与最终外观。遮盖力强的材料通常较少受底色干扰。|将同一粉色层放到两种底布上。数字透明度用于理解关系，不能测算实际油墨遮盖力。
结构色|Structural color|hue|有些材料通过微结构产生干涉或衍射，观察方向改变时可能变色。|用色相滑块模拟变彩方向。实物应转动样片并在多个角度记录外观。
同色异谱|Metamerism|meta|两个样本光谱不同，在一种照明下颜色相同，另一种照明下可能不同。|切换两种照明示意，观察样本分离。单独一组 RGB 无法预测换光后的色差。
#
CIELAB|Lab · L* a* b*|lab|L* 表示明度，a* 正向偏红、负向偏绿，b* 正向偏黄、负向偏蓝。比较时要统一参考白和观察者。|把 a* 从负值调到正值，再单独试 b*。留意哪一轴更容易让粉色变橙。
LCH|CIELCh ab|chroma|将 Lab 的 a* 和 b* 换成极坐标，得到彩度 C* 与色相角 h。L* 保持不变。|观察固定 L* 与色相角时，彩度如何让灰色逐渐显色。
OKLab 与 OKLCH|Perceptual color|ok|OKLCH 用明度、彩度与色相描述 OKLab。它适合建立近似均匀的数字色阶，角度与 HSB 无法直接互换。|保持 L 与 C，旋转色相。和 HSB 相同 V 的一组对照。
XYZ 与 xyY|CIE tristimulus|xyz|XYZ 是三刺激值。xyY 将色度与亮度分开，x 和 y 分别为 X 和 Y 在三者总和中的占比。|改变光强，观察 Y 改变时色度坐标几乎不动。黑色时分母为零，色度未定义。
三色视觉|LMS|rgb|L、M、S 表示对长、中、短波相对敏感的三类视锥响应，敏感范围相互重叠。它们与屏幕 RGB 通道不一一对应。|组合三种屏幕原色，体验三通道配色。这里显示设备数值，不是视锥响应曲线。
色域|Gamut|gamut|色域是指定设备或空间能表示的颜色范围。固定明度和色相后，可用彩度有上限。|增加 OKLCH 彩度，找到第一次超出 sRGB 的位置。超出后显示的是裁切预览。
线性光|Linear RGB / Gamma|linear|普通 sRGB 编码经过非线性变换。直接平均通道值与在线性光中混合，会得到不同的灰。|把黑白混到一半，比较两种算法。等量线性光得到的灰更亮。
色差|ΔE76 / ΔE00 / CIEDE2000|diff|ΔE76 使用 Lab 直线距离，ΔE00 加入明度、彩度、色相等修正。不同公式的验收值不能直接互换。|只改变打样的红绿方向，比较两个公式。是否合格取决于双方约定。
色貌与环境|CAM16|contrast|色貌模型把观察环境和适应状态纳入颜色外观预测。单一色值无法描述全部观看体验。|改变色样周围的明暗。此处展示环境影响，不进行 CAM16 数值计算。
#
四色分色|CMYK / K|cmy|K 是黑版。实际印刷会根据纸张、油墨、总墨量等条件确定黑版和其他色版的组合。|固定彩墨，逐步增加黑版。此处用简化乘法示意，不能作为印刷分色文件。
网点|Halftone|dot|印刷常以网点覆盖率表现层次。网点扩大可能让成品比预期更深。|扩大圆点，再退远看整体灰度。示意点阵不代表实际加网角度。
色彩管理|ICC / Profile|profile|指定配置文件保留编码值并改变解释方式。转换配置文件尽量保持外观，通道值通常改变。|比较同一组数值按 sRGB 和 P3 解释的差别，再切换成保外观转换。
潘通与实物样|Pantone TCX / TPG / C / U|warm|TCX 为棉布样，TPG 为纸质标样。图形印刷中 C、U 对应涂布与非涂布纸。相似编号不保证跨材料一致。|观察照明变化。面料沟通要写明系列、编号、版次，附标准样。屏幕色不能可靠反查唯一色号。
底布影响|Substrate|cloth|留白区域会直接露出底布。即使印花颜色保持一致，底布也会改变整体的冷暖与对比。|在米白和冷白之间拖动。留心粉色边缘的相对冷暖。
印花疏密|Repeat scale|density|重复单元的间距会改变图案面积和底布露出的比例。只等比缩放整幅连续纹样，覆盖率通常不变。|让萝卜大小固定，只改变中心间距，看看留白怎样影响整体轻重。
花版套色|Registration|register|多色分版需要在对应位置叠合。套位偏差可能产生白缝、重叠或边缘色边。|移动叶片版，看茎和萝卜何时分离。实际套位公差需询问工厂。
标准样与打样|Lab dip / Strike-off|diff|染色小样常称 lab dip，印花试样常称 strike-off。核对底布、工艺、光源、衬底与测量方式后再比较。|固定标准样，调节打样。先观察偏色方向，再看总色差。
系列配色|Colorway|motif|同一花型保留图形和结构，更换颜色构成不同配色版本。固定一个识别色有助于整组统一。|比较不同叶片与粉色的关系。进入印花预览，制作并下载自己的版本。`.trim().split(/\n#\s*\n/).flatMap((g,i)=>g.trim().split('\n').map(s=>[i,...s.split('|')]))

let category=-1,query='',selected=0
const paletteTone=['淡 Pale','浅 Light','柔 Soft','鲜 Vivid','亮 Bright','强 Strong','深 Deep','暗 Dark','暗灰 Dark grayish','浅灰 Light grayish','灰 Grayish','浊 Dull']
function experiment(type,term=''){
let kind=type,defs={
contrast:['背景差异',75],light:['明度 L*',70],hue:['色相 H',333,359],sat:['饱和度 S',32],chroma:['彩度 C*',24,42],area:['强调色占比 %',14],warm:['偏暖　·　中性　·　偏冷',25],wcag:['文字灰度',46],
rgb:['红 R',225,255,'绿 G',179,255,'蓝 B',199,255],alpha:['不透明度 %',55],bits:['位数 bit',3,8,1],hsl:['亮度 L',65],tone:['色调',term.includes('深浓')?6:term.includes('鲜艳')?3:term.includes('灰调')?9:0,11],tint:['混入比例 %',45],
ev:['曝光 EV',1,3,-3],curve:['曲线中点',165,255],red:['红通道偏移',40,100,-100],green:['绿通道偏移',40,100,-100],blue:['蓝通道偏移',-40,100,-100],motif:['两组叶片的差异',85],density:['花型间距',50],register:['叶片水平偏移',7,24,-24],cloth:['暖白　·　冷白',25],
spectrum:['红段相对能量 %',70],cmy:['青 C',90,100,'品红 M',0,100,'黄 Y',70,100,'黑 K',0,100],meta:['光源 A　·　光源 B',0,1],lab:['L*',75,100,'a*',20,55,'b*',4,55],ok:['色相角',320,359],xyz:['光强 %',50],gamut:['彩度 C × 100',18,42],linear:['白色比例 %',50],diff:['打样 a*',23,40],dot:['圆点半径',6,11],profile:['指定　·　转换',0,1]}
let d=defs[type]||['主色色相',188,359],values=[],ranges=''
for(let j=0;j<d.length;j+=3){let min=type=='lab'&&j>0?-55:d.length===4?d[3]:0;values.push(d[j+1]);ranges+='<label><span class=between>'+d[j]+'<b></b></span><input type=range min="'+min+'" max="'+(d[j+2]||100)+'" value="'+d[j+1]+'"></label>';if(d.length===4)break}
$('#play').innerHTML='<div class=between><small>动手实验</small><button id=reset>重置</button></div><div id=scene></div><div id=reading></div><div id=sliders>'+ranges+'</div>'
let sliders=[...document.querySelectorAll('#sliders input')]
$('#reset').onclick=()=>{sliders.forEach((e,i)=>e.value=values[i]);paint()}
sliders.forEach(e=>e.oninput=paint);paint()
function paint(){
let [x,y,z,k]=sliders.map(e=>{e.previousElementSibling.lastChild.textContent=e.value;return +e.value}),p=x/100,t='',s='',grey=n=>fmt({mode:'rgb',r:n,g:n,b:n}),mix=(a,b,q=p)=>fmt(C.interpolate([a,b])(q)),hsv=(h,s=.53,v=.89)=>fmt({mode:'hsv',h,s,v}),group=(colors,names=[])=>'<div class="samples">'+colors.map((c,i)=>'<div style="background:'+c+';color:'+ink(c)+'">'+(names[i]??(colors.length<5?c.toUpperCase():''))+'</div>').join('')+'</div>',series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i/(n-1))),pink='#e1b3c7',teal='#62a8ae',piece=(a,b,c=pink)=>'<div class=samples>'+[a,b].map((bg,i)=>'<div style="background:'+bg+'"><i style="background:'+(Array.isArray(c)?c[i]:c)+'"></i></div>').join('')+'</div>'
switch(type){
case 'contrast':s=piece(grey(.55+.42*p),grey(.55-.42*p));t='左右中心都是 #E1B3C7。把差异拉到 0 验证。';break
case 'warm':case 'cloth':case 'motif':s=pattern(pink,teal,type=='motif'?mix(teal,'#cdd298'):'#a5b584',440,154,type=='motif'?'#fff9f0':mix('#f6d9ad','#dceafa'));t=type=='motif'?'只改变交替出现的叶片，萝卜保持原色。':'底色变化示意 · 粉色图案数值保持不变。';break
case 'light':s=group([0,x,100].map(l=>fmt({mode:'lab',l,a:0,b:0})),['L* 0','L* '+x,'L* 100']);break
case 'hue':case 'sat':case 'hsl':{let c=type=='hue'?hsv(x):type=='sat'?hsv(334,p):fmt({mode:'hsl',h:334,s:.62,l:p});s=group([c]);t='当前颜色 '+c+'　·　拖到两端比较';break}
case 'chroma':s=group([0,x,42].map(c=>fmt({mode:'lch',l:68,c,h:340})));t='L* 68　 h 340°　·　中间色块可调';break
case 'area':s='<div class=samples><div style="background:#c5e4dd;flex:0 0 '+(100-x)+'%"></div><div style="background:#db4463"></div></div>';t='薄荷绿 '+(100-x)+'%　·　玫红 '+x+'%';break
case 'wcag':{let c=grey(p),ratio=C.wcagContrast(c,pink);s='<div class=samples><div style="font-size:18px;background:'+pink+';color:'+c+'">柔软的夏日 · Huebook</div></div>';t=ratio.toFixed(2)+' : 1　普通文字 AA '+(ratio>=4.5?'达标':'未达标');break}
case 'rgb':{let c=fmt('rgb('+[x,y,z]+')');s=group([c]);t=[x,y,z].map(n=>(n/255).toFixed(3)).join(' / ')+'　·　'+c.toUpperCase();break}
case 'alpha':s=piece('#fff','#232340',[mix('#fff',pink),mix('#232340',pink)]);t='两块粉色使用相同的透明度';break
case 'bits':s=group(series(2**x,q=>mix('#804163','#fff1e3',q)),Array(4).fill(''));t=2**x+' 级渐变示意';break
case 'tone':{let [a,b]=[[50,88],[69,77],[32,70],[94,52],[89,68],[69,47],[66,33],[42,24],[16,22],[16,81],[12,56],[29,50]][x];s=group([336,42,155,212,268].map(h=>fmt({mode:'hsl',h,s:a/100,l:b/100})));t=paletteTone[x]+'　·　HSL 近似示意，非标准色票';break}
case 'tint':s=group(['white','black','gray'].map(c=>mix('#cb3765',c)),['加白','加黑','加灰']);break
case 'ev':case 'curve':case 'red':case 'green':case 'blue':{
let a=['red','green','blue'].indexOf(type),colors=series(9,q=>{let b=q*(1-q)*4,v=type=='ev'?fmt({mode:'lrgb',r:q*q*2**x,g:q*q*2**x,b:q*q*2**x}):grey(type=='curve'?(q<.5?2*q*x/255:x/255+2*(q-.5)*(1-x/255)):q);if(a>=0){let o=cv('rgb')(v);o['rgb'[a]]+=p*b;return fmt(o)}return v});s=group(colors);t='中间色块 '+colors[4]+'　·　纯白 '+colors.filter(c=>c=='#ffffff').length+' 格';break}
case 'density':case 'register':{let d=type=='density'?63+x*.72:92;s='<svg viewBox="0 0 440 154" style="background:#fff4e7">'+rep(16,j=>rad(40+(j%8)*d,35+Math.floor(j/8)*80,0,pink,teal).replace('<path','<path transform="translate('+(type=='register'?x:0)+' 0)"'))+'</svg>';t=type=='density'?'单个图案尺寸不变，改变横向间隔。':'叶片偏移 '+x+' 单位，归零时套准。';break}
case 'spectrum':s=group(['#e85f53','#63aa78','#579ed7'].map((c,i)=>mix('#171717',c,i===0?p:.75)),[x+'%','75%','75%']);t='假设反射率分别为 80%、20%、10%，反射量约 '+r(.8*x)+'、15、7.5。';break
case 'cmy':{let f=n=>(1-n/100)*(1-k/100);s=group([fmt({mode:'rgb',r:f(x),g:f(y),b:f(z)})]);t='理想减色演示 · 无 ICC';break}
case 'meta':s=group(x?['#d5a4ab','#c8b0bd']:[pink,pink],['样本一','样本二']);t=x?'光源 B 下出现差别（示意）':'光源 A 下颜色一致（示意）';break
case 'lab':case 'diff':{let a={mode:'lab',l:85,a:18,b:3},b=y==null?{...a,a:x}:{mode:'lab',l:x,a:y,b:z};s=group([fmt(a),fmt(b)],['标准样','试样']);t='ΔE76 '+Math.hypot(b.l-a.l,b.a-a.a,b.b-a.b).toFixed(2)+'　ΔE00 '+C.differenceCiede2000()(a,b).toFixed(2)+(C.displayable(b)?'':' · 已裁切');break}
case 'ok':let cs=[0,90,180,270].map(n=>({mode:'oklch',l:.75,c:.09,h:x+n}));s='<div class="compare">'+group(cs.map(c=>fmt({...cv('hsv')(c),s:.65,v:.92})),['HSB','','',''])+group(cs.map(c=>fmt(c)),['OKLCH','','',''])+'</div>';t='上排固定 S 65%、B 92%，下排固定 L 0.75、C 0.09。每列取相同 HSB 色相。';break
case 'xyz':s=group([fmt({mode:'lrgb',r:p,g:p,b:p})]);t=x?'D65 中性灰　x 0.313　y 0.329　Y '+p:'Y 0　色度未定义';break
case 'gamut':{let o={mode:'oklch',l:.72,c:x/100,h:12};s=group([fmt(o)]);t='C '+p+(C.displayable(o)?'　在 sRGB 内':'　超出 sRGB，已裁切');break}
case 'linear':s=group([grey(p),fmt({mode:'lrgb',r:p,g:p,b:p})]);t='左侧直接混合编码值，右侧在线性光下混合。';break
case 'dot':s='<div style="height:150px;background:radial-gradient(circle,#32576b '+x+'px,white '+(x+.4)+'px) 0 0/22px 22px"></div>';t='圆点理论覆盖率约 '+r(100*Math.PI*x*x/484)+'%';break
case 'profile':{let c='#ce6752',o=x?cv('p3')(c):{...cv('rgb')(c),mode:'p3'};s=group([c,fmt(o)],['原始 sRGB','P3 转回预览']);t='P3 数值 '+[o.r,o.g,o.b].map(n=>r(n*255)).join(' / ')+(x?' · 保外观':' · 保数值');break}
default:{let a=({mono:[0,0,0],pair:[0,180],split:[0,150,210],near:[-30,0,30],tri:[0,120,240],rect:[0,60,180,240]})[type].map(n=>(n+x+360)%360);s=group(a.map((h,i)=>hsv(h,.5,type=='mono'?.96-i*.22:.9)),a.map(h=>h+'°'));t='HSB 色相环 · 旋转主色，角度间隔保持不变'}
}
$('#scene').innerHTML=s;$('#reading').textContent=t||'拖动滑块，比较变化前后的色块。'
}}

function dict(){
if(/^#dict\/\d+$/.test(location.hash)){selected=+location.hash.split('/')[1];if(!entries[selected])selected=0;category=-1;query=''}
main.innerHTML='<section class="dhead"><div><small>HUEBOOK　/　COLOR ATLAS</small><h2>色彩词典</h2><p>'+entries.length+' 个词条，每个都能动手试。</p></div><input type=search id=search placeholder="搜索色差、分裂互补、HSB…" aria-label="搜索词典"></section><div class=tabs id=cats></div><div class=atlas><aside class=box><div class=between><b id=count></b><button id=random>随机学习</button></div><div id=list></div></aside><section id=entry class=box></section></div><p class=section>延伸阅读　<a class=link href="https://www.w3.org/TR/css-color-4/">W3C 数字色彩标准</a>　<a class=link href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html">文字对比度</a>　<a class=link href="https://yalebooks.yale.edu/book/9780300179354/interaction-of-color/">色彩互动学</a>　<a class=link href="https://aijiaocai.com/textbook/details?textbook_id=565357">印刷色彩学</a></p>'
$('#search').value=query;$('#search').oninput=e=>{query=e.target.value;category=-1;showEntries()};showEntries()
}
function showEntries(){
$('#cats').innerHTML=['全部',...chapters].map((t,i)=>'<button class="'+(category==i-1?'on':'')+'" onclick="category='+(i-1)+';query=\'\';$(\'#search\').value=\'\';showEntries()">'+t+'</button>').join('')
let indices=entries.map((_,i)=>i).filter(i=>(category<0||entries[i][0]==category)&&[chapters[entries[i][0]],...entries[i].slice(1,3),...entries[i].slice(4)].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
if(!indices.includes(selected))selected=indices[0]??0
$('#count').textContent=indices.length+' 个词条';$('#random').disabled=indices.length<2
$('#list').innerHTML=indices.map(i=>'<button data-id="'+i+'"><i style="background:'+inks[entries[i][0]]+'"></i><span>'+entries[i][1]+'<em>'+entries[i][2]+'</em></span></button>').join('')
if(!indices.length){$('#entry').innerHTML='没有匹配的词条。试试“色相”或“印花”。';return}
function openTerm(i,focus=false){
selected=i;try{history.replaceState(null,'','#dict/'+i)}catch{}
let [a,n,en,t,desc,tryit]=entries[i],dest=['course0','convert','lab','lab','course4','course0','diff','print'][a]
$('#entry').innerHTML='<div class=between><small>'+chapters[a]+'</small><button id=next>下一个词条</button></div><div><h2>'+n+'</h2><span class=muted>'+en+'</span></div><p>'+desc+'</p><div id=play></div><div class=note><b>观察练习</b><p>'+tryit+'</p></div><div class=row>'+link(dest,navs[dest]||(dest=='diff'?'色差计算':'相关课程'))+'<button id=share>复制词条链接</button></div>'
$('#next').disabled=indices.length===1;$('#next').onclick=()=>openTerm(indices[(indices.indexOf(i)+1)%indices.length],true);$('#share').onclick=()=>copy(location.href)
experiment(t,n);let l=$('#list');l.querySelectorAll('button').forEach(b=>b.classList.toggle('active',+b.dataset.id==i));let b=l.querySelector('.active');if(b.offsetTop<l.scrollTop||b.offsetTop+b.offsetHeight>l.scrollTop+l.clientHeight)l.scrollTop=b.offsetTop-l.clientHeight/3
if(focus&&innerWidth<760)$('#entry').scrollIntoView({block:'start'})}
$('#list').onclick=e=>{let b=e.target.closest('button');if(b)openTerm(+b.dataset.id,true)};$('#random').onclick=()=>openTerm(indices[(indices.indexOf(selected)+1+Math.floor(Math.random()*(indices.length-1)))%indices.length],true)
openTerm(selected)}
const originalCourse=course
course=i=>{originalCourse(i);$('article svg').outerHTML='<div id=play></div>';experiment(['rgb','split','motif','ok','blue','lab'][i]);$('#play').insertAdjacentHTML('afterbegin','<strong>'+['把红、绿拉满，蓝归零。再逐渐加蓝。','先看互补色怎么形成，再自己转一圈。','拉开叶片色差，比较印花的节奏。','转动色相，对照相同 L 和 C 的四个颜色。','把偏黄的灰阶调回中性，再试着调冷。','拖动试样白点并调整明度，让试样和标准样一致。'][i]+'</strong>')}

function collection(){main.innerHTML=title('我的色卡','点击色块继续学习。收藏仅保存在当前浏览器。')+'<div class=grid>'+saved.map((h,i)=>'<div class=box><div class=palette>'+swatchBtn(h)+'</div><div class=between><button onclick="copy(\''+h+'\')">复制</button><button onclick="saved.splice('+i+',1);write(\'saved\',saved);collection()">移除</button></div></div>').join('')+'</div><br>'+link('convert','去收藏颜色')}
