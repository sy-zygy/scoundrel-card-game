// Variable-width bitmap alphabet. One unit is one art pixel.
const font={
 A:'0e11111f111111',B:'1e11111e11111e',C:'0f10101010100f',D:'1e11111111111e',
 E:'1f10101e10101f',F:'1f10101e101010',G:'0f10101711110f',H:'1111111f111111',
 I:'07020202020207',J:'0701010101110e',K:'11121418141211',L:'1010101010101f',
 M:'111b1515111111',N:'11191515131111',O:'0e11111111110e',P:'1e11111e101010',
 Q:'0e11111115120d',R:'1e11111e141211',S:'0f10100e01011e',T:'1f040404040404',
 U:'1111111111110e',V:'11111111110a04',W:'1111111515150a',X:'11110a040a1111',
 Y:'11110a04040404',Z:'1f01020408101f',
 a:'00000e010f110f',b:'10101e1111111e',c:'00000708080807',d:'01010f1111110f',
 e:'00000e111f100e',f:'0304040e040404',g:'00000f11110f010e',h:'10101e11111111',
 i:'01000101010101',j:'0100010101010106',k:'0808090a0c0a09',l:'03010101010101',m:'00001a15151515',
 n:'00001e11111111',o:'00000e1111110e',p:'00001e11111e1010',q:'00000f11110f0101',
 r:'00000b0c080808',s:'00000f100e011e',t:'04040e04040403',u:'0000111111110f',
 v:'00001111110a04',w:'0000111115150a',x:'0000110a040a11',y:'00001111110f010e',z:'00001f0204081f',
 0:'0e11131519110e',1:'02060202020207',2:'0e11010204081f',3:'1e01010601110e',
 4:'02060a121f0202',5:'1f10101e01011e',6:'0e10101e11110e',7:'1f010204080808',
 8:'0e11110e11110e',9:'0e11110f01010e',
 '.':'00000000000303',',':'0000000000030102',"'":'03010200000000','!':'01010101010001',
 '+':'0004041f040400','-':'0000000f000000','/':'01010204080810','%':'19190204081313',':':'00010100010100',
 ' ':'00000000000000','?':'0e110102040004','·':'00000003030000'
};
const chars={};
for(let key in font){
 let rows=font[key].match(/../g).map(s=>parseInt(s,16)),
 w=key===' '?3:floor(Math.log2(max(...rows)))+1;
 chars[key]={w,rows}
}
function width(str,size=1,space=1){return ([...String(str)].reduce((v,c)=>v+(chars[c]?.w??3)+space,0)-space)*size}
const labelCache=new Map();
function letters(str,x,y,col=ivory,size=1,center=false,space=1){
 const id=[str,col,size,space].join('~');
 if(!labelCache.has(id)){
   let pic=surface(width(str,size,space),size*8);
   on(pic,()=>paintLetters(str,0,0,col,size,false,space));
   labelCache.set(id,pic)
 }
 let pic=labelCache.get(id);
 ctx.drawImage(pic,round(x)-(center?round(pic.width/2):0),round(y))
}
function paintLetters(str,x,y,col,size,center,space){
 if(center)x-=round(width(str,size,space)/2);
 for(let c of String(str)){
   let g=chars[c]||chars[' '];
   g.rows.forEach((bits,j)=>{
     for(let i=0;i<g.w;i++)if(bits&(1<<(g.w-1-i)))box(col,x+i*size,y+j*size,size,size)
   });
   x+=(g.w+space)*size
 }
}
const mint='#83efb2',sky='#b4c6e4';
const events={shiv:15.6,hit:20.1,down:23.3,bottle:29.1,heal:30.65};
function suit(i,x,y){
 const red={a:'#ad2647',b:'#ff4d52',c:'#ffad83'};
 const blue={a:'#859bc9',b:'#c6e0fa',c:'#fff9ea'};
 const club=['..ccc..','..cbb..','...b...','.cbbcb.','cbbbbbb','.abbba.','..aba..'];
 stamp(i===1||i===3?red:blue,i===3?[
  '.cc.bb.','ccbbbbb','cbbbbbb','abbbbba','.abbba.','..aba..','...a...'
 ]:i===1?[
  '...c...','..ccb..','.ccbbb.','cbbbbba','.bbbba.','..bba..','...a...'
 ]:i===4?['...c...','..ccb..','.ccbbb.','cbbbbbb','bbb.bbb','...b...','..bbb..']:club,x,y)
}
function statusText(label,x,y,color=ivory){
 letters(label,x+1,y+1,'#030518');letters(label,x,y,color)
}
function lifeBar(hp,{hit,heal,oldHP=13}=events){
 const pulse=t>=heal&&t<heal+1,injury=t>=hit&&t<hit+1;
 // One red pulse per second. Keep the empty pips distinct even at the peak.
 const danger=hp<=5?(.5+.5*cos(2*pi*t))**2:0;
 if(danger){
   light(48,11,66,'#ff162a',danger*.54,17);
   alpha(danger,()=>{
     box('#ff3443',18,6,63,10);
     box('#ff9480',20,6,59);
   })
 }
 if(pulse||injury)light(34,10,52,pulse?'#18e473':'#ec3124',.3,14);
 stamp({s:'#932243',r:'#ea2944',h:'#ff684e',w:'#ffc486'},[
   '.hhh.hhh.','hhwhrhrrh','hwrrrrrrr','hrrrrrrrs','srrrrrrrs','.srrrrrs.','..srrrs..','...srs...','....s....'
 ],7,6);
 for(let i=0;i<20;i++){
   let x=20+i*3,k=i<hp;
   box('#03051a',x-1,7,4,8);box(k?'#aa1838':'#3c3e59',x,8,2,6);
   if(k){box('#fb3744',x,8,2,5);box('#ff9572',x,8,2)}
   if(danger)alpha(danger,()=>box(k?'#ff7163':'#8f1937',x,8,2,6));
   if(i>=hp&&i<oldHP&&injury&&t<hit+.24)box('#ffdd9e',x,8,2,6);
   if(i>=oldHP&&i<hp&&pulse&&t<heal+.62)box(mint,x,8,2,6)
 }
 statusText(hp+' / 20',84,7,danger>.48?'#ff736b':ivory)
}
function weapon(armed,hurt){
 if(!armed){
   stamp({s:'#83514e',b:'#ca7f47',a:'#fdd880'},[
     '.aa.a.a.','aabbbbab','abbabbab','.sssssbs','abbbbsbs','abbbssbs','.bbbbss.','..ssss..'
   ],8,18);
   statusText('Unarmed',20,18,sky);
   return
 }
 if(t<events.shiv+.72)light(37,21,41,'#ffad42',.37,12);
 const metal=bladeFinish(hurt?'max 8':'fresh');
  stamp({a:'#ffe490',w:metal.edge,s:metal.flat,b:'#ca8037'},[
   '.......w','......ws','.....ws.','.a..ws..','..aws...','..ba....','.b..a...','a.......'
 ],8,18);
 statusText('2',20,18);suit(1,27,18);
 statusText('Shiv',38,18);
 statusText(hurt?'Max 8':'Fresh',63,18,hurt?gold:mint)
}
function roomStatus(changes){
 const percent=round(changes*100/44);
 statusText('Room 1',268,7,gold);
 box('#080a1a',304,7,18,7);box('#343a5b',305,8,16,5);
 for(let j=1;j<4;j++)box('#12182f',304+j*4,8,1,5);
 if(percent)box(gold,305,8,max(1,round(16*percent/100)),5);
 statusText(percent+'%',325,7,gold);
 statusText((44-changes)+' left',343,7);
 statusText('Plays',286,18,sky);statusText(3-changes,317,18);
 box('#8f765d',327,19,1,5);
 statusText('Flee',333,18,sky);statusText(changes?'No':'Yes',360,18,changes?'#ffab8b':mint)
}
// Each entry keeps its original slot for the whole turn.
const handCards=[
 ['9','Minotaur','Hit 9',events.hit,events.hit-2.45],
 ['2','Shiv','Blade 2',events.shiv,events.shiv-1.18],
 ['5','Boar','Hit 5',99,99],
 ['6','Elixir','+6 HP',events.heal,events.bottle-.82]
];
const cardWidths=handCards.map(([,name,effect])=>width(name)+width(effect)+34);
const stripWidth=cardWidths.reduce((w,v)=>w+v,0)+3*(handCards.length-1);
function card(i,x){
 const [rank,name,effect,done,start]=handCards[i], w=cardWidths[i];
 if(t>=done+.48)return;
 const hot=t>=start&&t<done+.18, y=197+round(go(done+.06,done+.5)*7);
 alpha(1-phase(done+.07,done+.48),()=>at(x,y,()=>{
   if(hot)light(w/2,7,w*.8,'#ffb534',.26,16);
   box('#030519',0,2,w,13);box('#030519',2,0,w-4,16);
   const border=hot?'#ffce71':'#525878';
   box(border,1,1,w-2,13);box(border,2,0,w-4,15);
   grad(2,1,w-4,13,hot?['#62363b','#281831']:['#1b203e','#0a0d24']);
   box(hot?'#fff4b4':'#81819a',3,0,w-6);
   box(hot?'#f1a349':'#393c58',3,14,w-6);
   letters(rank,5,4);suit(i,12,4);
   letters(name,23,4);
   const u=w-5-width(effect);
   letters(effect,u,4,['#ff9d81',gold,'#ff9d81',mint][i]);
   if(hot){
     let a=2+floor((t-start)*70)%(w-6);
     box('#fffbc1',a,0,3);box('#fffbc1',w-3-a,14,3)
   }
 }))
}
function hud(){
 const armed=t>=events.shiv,hurt=t>=events.hit,healed=t>=events.heal;
 // The stone above the arena stays visible between the two status groups.
 grad(0,0,W,34,['#05061be8','#06071da6','#08091d00']);
 lifeBar(healed?19:hurt?13:20);weapon(armed,hurt);roomStatus(armed+hurt+healed);
 let x=floor((W-stripWidth)/2);
 for(let i=0;i<handCards.length;i++){card(i,x);x+=cardWidths[i]+3}
}

// The message window uses a separate, heavier bitmap face. The capitals
// span eleven rows, with two more below the baseline for descenders.
const storyFace={
 '-':'00000000001f1f00000000',
 A:'183c66c3c3c3ffffc3c3c3', B:'fcfec3c3c3fec7c3c3fefc',
 C:'3e7fc3c0c0c0c0c0c37f3e',D:'f8fcc6c3c3c3c3c3c6fcf8',
 E:'ffffc0c0c0fcc0c0c0ffff', F:'ffffc0c0c0fcc0c0c0c0c0',
 G:'3e7fc3c0c0cfcfc3c37f3e', H:'c3c3c3c3ffffc3c3c3c3c3',
 I:'3f3f0c0c0c0c0c0c0c3f3f',J:'1f1f030303030303c37e3c',
 K:'c3c6ccd8f0f8dcc6c3c3c3',L:'6060606060606060607f7f',
 M:'c3e7ffffdbc3c3c3c3c3c3',N:'c3e3f3f3dbdbdbcfcfc7c3',
 O:'3c7ec3c3c3c3c3c3c37e3c',P:'fcfec3c3c3fefcc0c0c0c0',
 Q:'3c7ec3c3c3c3c3d3cf7e3f',R:'fcfec3c3c3fef8d8ccc6c3',
 S:'3e7fc3c0f07e0f03c3fe7c',T:'ffff181818181818181818',
 U:'c3c3c3c3c3c3c3c3c37e3c',V:'c3c3c3c3c36666663c3c18',
 W:'c3c3c3c3dbdbdbffffe7c3',X:'c3c366663c183c6666c3c3',
 Y:'c3c3c366663c1818181818',Z:'ffff03060c183060c0ffff',
 a:'0000003e7f031f7f63633f',b:'6060607e7f63636363637e',
 c:'0000001e3f303030303f1e',d:'0303033f7f63636363633f',
 e:'0000003e7f637f60607f3e',f:'070f0c3f3f0c0c0c0c0c0c',
 g:'0000003f7f6363637f3f037e3c',h:'6060607e7f636363636363',
 i:'0303000303030303030303',j:'03030003030303030303031f0e',
 k:'30303033363c383c363333',l:'0606060606060606060703',
 m:'000000defbdbdbdbdbdbdb',n:'0000006e7f736363636363',
 o:'0000003e7f636363637f3e',p:'0000007e7f636363637f7e6060',
 q:'0000003f7f636363637f3f0303',r:'000000373f383030303030',
 s:'0000001f3f303e0f033f3e',t:'000c0c3f3f0c0c0c0c0f07',
 u:'0000006363636363637f3f',v:'0000006363636336361c08',
 w:'000000c3c3c3dbdbff7e66',x:'0000006363361c1c366363',
 y:'00000063636363637f3f037e3c',z:'0000003f3f060c18303f3f',
 '.':'0000000000000000000303',',':'00000000000000000003030204',
 '!':'0303030303030300000303','?':'1e3f3333060c0c00000c0c',
 "'":'0303020400000000000000',' ':'0000'
};
for(const [key,hex] of Object.entries(storyFace)){
 const rows=hex.match(/../g).map(h=>parseInt(h,16));
 storyFace[key]={rows,w:key===' '?3:floor(Math.log2(max(...rows)))+1}
}
function storyWidth(text){
 return [...text].reduce((size,c)=>size+storyFace[c].w+1,-1)
}
const storyCache=new Map();
function storyLine(text,y){
 if(!storyCache.has(text)){
   const p=on(surface(storyWidth(text)+1,14),()=>{
     for(let shadow of [1,0]){
       let x=shadow;
       for(let c of text){
         const {rows,w}=storyFace[c];
         rows.forEach((bits,j)=>{
           for(let i=0;i<w;i++)if(bits&(1<<(w-1-i)))box(shadow?'#050519':'#fff6dd',x+i,j+shadow)
         });
         x+=w+1
       }
     }
   });
   storyCache.set(text,p)
 }
 const p=storyCache.get(text);
 ctx.drawImage(p,round((W-p.width)/2),y)
}
function messageLines(text){
 if(storyWidth(text)<=330)return [text];
 let best=Infinity,lines;
 for(let j=1;j<text.length;j++)if(text[j]===' '){
   let a=text.slice(0,j),b=text.slice(j+1),size=max(storyWidth(a),storyWidth(b));
   let score=size+(size>330?500:0)-(/[,.!?]$/.test(a)?32:0);
   if(score<best){best=score;lines=[a,b]}
 }
 return lines
}
function narration(text,speaker='Narrator'){
 const lines=messageLines(text);
 const h=24+15*(lines.length-1),w=max(148,max(...lines.map(storyWidth))+28);
 const y=193-h,x=round((W-w)/2);
 at(x,y,()=>{
   box('#05061b',0,2,w,h-3);box('#06061c',2,0,w-4,h);
   box('#8086af',1,2,w-2,h-4);box('#b8c2da',3,1,w-6,h-2);
   box('#1a2245',2,3,w-4,h-6);box('#131834',3,2,w-6,h-4);
   grad(3,3,w-6,h-6,speaker==='Narrator'?['#273769','#172453','#10183b']:['#493361','#30234b','#211737']);
   box('#fff1cf',5,1,w-10);box('#415488',4,3,w-8);
   box('#5b648c',4,h-2,w-8);
   for(let dx of [0,1])for(let dy of [0,1]){
     const u=dx?w-5:4,v=dy?h-5:4;
     box('#876240',u-2,v,5);box('#98643c',u,v-2,1,5);
     box('#ffd48a',u-1,v,3);box('#ffd48a',u,v-1,1,3);box('#fffbd2',u,v)
   }
 });
 if(speaker!=='Narrator'){
   let w=width(speaker)+15;
   box(ink,x+7,y-11,w,12);box('#986342',x+8,y-10,w-2,11);box('#2c1b33',x+9,y-9,w-4,9);
   letters(speaker,x+14,y-8,gold)
 }
 lines.forEach((line,i)=>storyLine(line,y+6+i*15))
}
