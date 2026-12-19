const craftColors=['#fff8e3','#df3445','#128569','#ffd04c','#ff98b0','#5fbaf9','#975bcd','#4a2926']
const giftPaper=['#aa293b','#14685a','#324e83']
const layer=document.createElement('canvas'),ctx=layer.getContext('2d')
layer.width=layer.height=480;ctx.scale(4,4);ctx.translate(-120,-22)
let tool,hue,glass,strokes,figurine,weather,baseColor,paper,shakeAt,flakeTime,wrapped,twinkles
function freshCraft(){
 tool=0;hue=3;glass=0;strokes=[];figurine=-1;weather=baseColor=paper=0;shakeAt=-10;flakeTime=0;wrapped=false;repaint()
}
function craftMenu(){
 const opts=(list,key,value)=>choices(list,key,value)
 const back=(name,target)=>btn('‹ '+name,"show('"+target+"')")
 if(mode=='트리 장신구')return '<h2>⑤ 트리에 걸 장신구를 꾸며 줘</h2><p>도구와 색을 고르고 유리공 위에서 마우스를 움직여 봐.</p>'+
 opts(['스프레이','✧ 반짝이','그림 펜'],'tool',tool)+
 opts(craftColors.map((v,i)=>'<i style="display:block;width:22px;height:22px;border-radius:50%;border:1px solid #84554088;background:'+v+'" title="'+(colors[i]||['보라','갈색'][i-6])+'"></i>'),'hue',hue)+
 row(btn('유리공 색 바꾸기','glass=(glass+1)%5')+btn('↶ 한 획 취소','strokes.pop();repaint()')+btn('지우기','strokes=[];repaint()'))+
 row(back('쿠키','꾸미기')+btn('스노우볼 만들기 ▶',"nextCraft()",'go'))
 if(mode=='스노우볼')return '<h2>⑥ 작은 겨울 풍경을 만들어 줘</h2><p>안에 넣을 장식과 눈을 골라 봐. 유리공을 누르면 눈이 흩날려!</p>'+
 opts(['산타 앵무','눈꽃 트리','겨울 오두막','앵무와 트리'],'figurine',figurine)+opts(['함박눈','금빛 별','무지개 눈'],'weather',weather)+
 row(btn('받침 색 바꾸기','baseColor=(baseColor+1)%3')+btn('흔들기 ❄','shakeAt=t')+back('장신구','트리 장신구')+btn('세 가지 함께 담기 ▶','nextCraft()','go'))
 if(mode=='선물 상자')return '<h2>⑦ '+o.name+'에게 보낼 선물 세트</h2><p>쿠키, 트리 장신구, 스노우볼을 담았어. 포장지를 골라 줘!</p>'+
 opts(['체리 레드','소나무 그린','밤하늘 블루'],'paper',paper)+row(back('스노우볼','스노우볼')+btn('리본 묶고 포장하기',"wrapped=true;show('포장')",'go'))
}
function nextCraft(){
 if(mode=='트리 장신구'){
 if(!strokes.length)return note('장신구에 예쁜 무늬를 하나 그려 줘!')
 show('스노우볼')
 }else if(figurine<0)note('스노우볼에 넣을 장식을 골라 줘!')
 else show('선물 상자')
}
function repaint(){
 ctx.clearRect(120,22,120,120);twinkles=[]
 for(let stroke of strokes)for(let p of stroke)stamp(...p)
}
function stamp(x,y,kind,color,seed){
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 ctx.fillStyle=color
 if(kind==0){
 for(let i=0;i<58;i++){
 let d=9*Math.sqrt(rnd()),a=6.283*rnd()
 ctx.globalAlpha=.2+.55*rnd();ctx.beginPath();ctx.arc(x+d*Math.cos(a),y+d*Math.sin(a),.12+rnd()*.5,0,7);ctx.fill()}
 ctx.globalAlpha=1
 }else if(kind==1){
 for(let i=0;i<13;i++){
 let a=x+8*rnd()-4,b=y+8*rnd()-4
 ctx.fillStyle=i%4?color:'#fff6c6';ctx.fillRect(a,b,.45+rnd(),.45+rnd())}
 twinkles.push([x,y])
 }else{ctx.beginPath();ctx.arc(x,y,1.35,0,7);ctx.fill()}
}
function drawOrnament(x,y){
 let d=Math.hypot(x-drag.x,y-drag.y),n=Math.max(1,Math.ceil(d/[2,4,.6][tool]))
 for(let i=1;i<=n;i++){
 let a=drag.x+(x-drag.x)*i/n,b=drag.y+(y-drag.y)*i/n
 if(Math.hypot(a-180,b-82)>59)continue
 let p=[a,b,tool,craftColors[hue],Math.floor(Math.random()*2147483645)+1]
 drag.stroke.push(p);stamp(...p)}
 drag.x=x;drag.y=y
}
function shine(x,y,radius){
 g.save();g.translate(x,y);g.scale(radius/60,radius/60)
 g.beginPath();g.arc(0,0,56,3.35,4.4);g.strokeStyle='#fffdf3a0';g.lineWidth=1.4;g.stroke()
 g.rotate(-.65);oval(0,-47,12,4,'#ffffffe0');oval(17,-45,2.6,2,'#ffffffc0')
 g.restore()
}
function shading(x,y,size,colors){
 let a=g.createRadialGradient(x-12,y-13,6,x,y,size)
 colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v));return a
}
function ornament(){
 oval(184,139,42,5,'#60321744')
 oval(180,12,6,9,'#0000','#724622');oval(180,12,5,8,'#0000','#ffdf76')
 r(169,15,22,15,'#814215',3);r(170,16,20,13,gold,2)
 for(let j=171;j<=189;j+=3)r(j,17,1,9,'#b6741b')
 oval(180,82,59,59,['#bb2141','#126e68','#254880','#fff0ca','#643d89'][glass],'#6c3927')
 g.save();g.clip();g.drawImage(layer,120,22,120,120)
 oval(180,82,59,59,shading(180,82,59,['#ffffff44','#ffffff00','#2e112358','#ffffff66']))
 for(let [x,y] of twinkles)star(x,y,.45+.32*Math.sin(4*t+x))
 shine(180,82,59);g.restore()
}
function globe(){
 let u=Math.max(0,1-(t-shakeAt)/2)
 flakeTime+=Math.min(.1,Math.max(0,t-(globe.last||t)))*(1+5*u);globe.last=t
 g.save();g.translate(180,133);g.rotate(.08*u*Math.sin(t*27));g.translate(-180,-133)
 oval(180,140,51,6,'#41192d55')
 oval(180,66,60,60,shading(180,66,60,['#427bb3','#234978','#112943','#80b3cc']),snow)
 g.save();g.clip()
 oval(184,116,75,26,'#c8e3fa');oval(160,117,62,24,'#f8f9fc')
 if(figurine==0)spriteAt(1,180,68,67,75)
 if(figurine==1)spriteAt(5,180,62,74,83)
 if(figurine==2)spriteAt(8,180,67,93,83)
 if(figurine==3){spriteAt(5,196,64,61,79);spriteAt(0,161,66,49,55)}
 for(let i=0;i<95;i++){
 let x=120+i*73%121+Math.sin(t*2+i)*3+u*12*Math.cos(i+t*6),y=5+(i*53+flakeTime*(8+i%10))%122
 if(weather==1&&i%3==0)star(x,y,.45)
 else oval(x,y,.55+i%3*.35,.55+i%3*.35,weather==2?craftColors[i%7]:weather?gold:snow)}
 oval(180,66,60,60,shading(180,66,60,['#fff0','#fff0','#ffffff12','#bcecff66']))
 shine(180,66,60);g.restore()
 r(138,111,84,28,'#652d26',6);r(139,112,82,24,giftPaper[baseColor],5)
 for(let j of [111,134])r(135,j,90,4,gold,2)
 for(let i=0;i<7;i++)star(147+i*11,124,i%2?.6:1)
 g.restore()
}
function giftBox(closed=wrapped){
 let col=giftPaper[paper]
 r(49,18,262,122,'#632622',6);r(49,13,262,122,col,6)
 r(53,17,254,114,gold,4);r(54,18,252,112,closed?col:'#ffebbe',4)
 if(!closed){
 for(let x of [138,222])r(x,18,1,112,'#cf975f')
 ;[cookie,ornament,globe].forEach((draw,i)=>{g.save();g.translate(96+i*84,74);g.scale(.67,.67);g.translate(-180,-75);draw();g.restore()})
 }else{
 for(let i=0;i<11;i++)for(let j=0;j<5;j++)star(65+23*i,29+22*j,.6)
 r(49,65,262,18,gold);r(170,13,20,122,gold)
 for(let side of [-1,1]){g.save();g.translate(180,74);g.scale(side,1)
 path('M0 3 L34 39 L35 24 L49 25 L7 -4Z','#e49928')
 path('M0 0 C62 -68 77 33 0 5Z','#ffda72')
 path('M4 2 Q45 -22 46 -4 Q42 6 4 2','#b4631f')
 g.restore()}
 r(169,63,22,22,'#ffed99',6)
 }}
function crafts(){
 backdrop(10)
 if(mode=='트리 장신구')ornament()
 else if(mode=='스노우볼')globe()
 else giftBox()
}

