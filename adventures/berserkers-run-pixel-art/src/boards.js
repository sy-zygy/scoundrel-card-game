const cards=production.cards;
let activeRoom=1;
function roomAt(time){return production.rooms.findLast(r=>time+.000001>=r.start)}
function currentLine(time){
 let r=roomAt(time),u=time-r.start+.00001;
 return r.lines.find(l=>u>=l[0]&&u<l[1])
}
function board(r,when=t){
 let {hp,left,weapon,limit,plays,flee}=r,spent=false,flash={},retreat=null;
 for(let a of r.actions){
  if(when<a.at)break;
  if(a.kind==='miss')continue;
  flee=false;
  if(a.kind==='flee'){retreat=a.at;break}
  left--;plays--;
  if(a.kind==='equip')weapon=a.name;
  if(a.limit)limit=a.limit;
  if(a.kind==='drink')spent=true;
  if(a.delta){
    flash={oldHP:hp,[a.delta<0?'hit':'heal']:a.at};
    hp=clamp(hp+a.delta,0,20)
  }
 }
 if(r.n===20&&when>=88.6){weapon='Unarmed';limit=''}
 return {hp,left,weapon,limit,plays,flee,spent,flash,retreat}
}
const suitNumber={'♣':0,'♦':1,'♥':3,'♠':4};
function slots(r){
 const slots=r.names.map(name=>{
  let {rank,suit,fx}=cards[name],a=r.actions.find(q=>q.name===name&&q.kind!=='miss'),at=a?.at??999;
  return {name,rank,suit,fx,at,w:width(rank)+width(name)+max(width(fx),suit==='♥'?width('Spent'):0)+28}
 });
 let total=slots.reduce((v,s)=>v+s.w+3,-3);
 let compact=total>375,gap=compact?2:3;
 if(compact){
   let trim=Math.ceil((total-375-(slots.length-1))/slots.length);
   for(let s of slots){s.w-=trim;s.compact=true}
   total=slots.reduce((v,s)=>v+s.w+gap,-gap)
 }
 let start=floor((W-total)/2);
 for(let s of slots){s.x=start;start+=s.w+gap}
 return slots
}
function isHot(r,name){
 return r.actions.some(a=>a.name===name&&t>=a.at-(r.n===14?2.5:1.55)&&t<a.at+.2)
}
function dungeonHUD(r,s){
 let {hp,left,limit,plays,flee,spent,flash,retreat}=s;
 grad(0,0,W,33,['#05061bee','#06071da3','#08091d00']);
 lifeBar(hp,flash);
 if(s.weapon==='Unarmed')weapon(false,false);
 else{
  let {name,rank}=cards[s.weapon],u=22+width(rank);
  const metal=bladeFinish(limit);
  stamp({a:'#ffe490',w:metal.edge,s:metal.flat,b:'#ca8037'},[
   '.......w','......ws','.....ws.','.a..ws..','..aws...','..ba....','.b..a...','a.......'
  ],8,18);
  statusText(rank,20,18);suit(1,u,18);statusText(name,u+11,18);
  statusText(limit[0].toUpperCase()+limit.slice(1),u+17+width(name),18,limit==='spent'?fireRed:limit==='fresh'?mint:gold)
 }
 let pc=round((44-left)*100/44);
 statusText('Room '+r.n,251,7,gold);
 box('#080a1a',293,7,22,7);box('#343a5b',294,8,20,5);
 box(gold,294,8,round(20*pc/100),5);for(let j=1;j<5;j++)box('#141629',293+j*4,8,1,5);
 statusText(pc+'%',318,7,gold);statusText(left+' left',344,7);
 statusText('Plays',286,18,sky);statusText(plays,317,18);
 box('#8f765d',327,19,1,5);
 statusText('Flee',333,18,sky);statusText(flee?'Yes':'No',360,18,flee?mint:'#ffab8b');
 for(let [i,{x,w,rank,suit:g,name,fx,compact,at:done}] of slots(r).entries()){
  if(t>=done+.48)continue;
  let u=retreat===null?0:go(retreat+i*.19,retreat+i*.19+.72);
  if(u===1)continue;
  let hot=isHot(r,name),dim=g==='♥'&&spent&&done>t;
  alpha((1-u*u)*(1-phase(done+.08,done+.48))*(dim&&!hot?.73:1),()=>at(mix(x,298,u),197-181*u+go(done,done+.5)*6,()=>{
   ctx.scale(1-u*.9,1-u*.7);
   box('#030519',0,2,w,13);box('#030519',2,0,w-4,16);
   let edge=hot?'#ffce71':'#525878';
   box(edge,1,1,w-2,13);box(edge,2,0,w-4,15);
   grad(2,1,w-4,13,hot?['#62363b','#281831']:['#1b203e','#0a0d24']);
   box(hot?'#fff4b4':'#81819a',3,0,w-6);box(hot?'#f1a349':'#393c58',3,14,w-6);
   letters(rank,compact?3:4,4);suit(suitNumber[g],(compact?4:6)+width(rank),4);letters(name,(compact?13:16)+width(rank),4);
   let effect=dim?'Spent':fx;
   letters(effect,w-width(effect)-(compact?3:4),4,dim?sky:g==='♦'?gold:g==='♥'?mint:'#ff9d81');
   if(hot){let a=3+(frame*6)%(w-7);box(lemon,a,0,3);box(lemon,w-a-3,14,3)}
  }))
 }
}
function endCard(){
 alpha(go(138,140),()=>{
   box('#05051be6',0,0,W,H);
   letters('DEFEAT',192,20,'#ff8860',3,true);letters('Mutual destruction',192,49,lemon,1,true);
   for(let y of [64,165]){box('#86664e',87,y,210);box(gold,156,y,72);for(let x of [87,192,297])box(gold,x-1,y-1,3,3)}
   let j=0;
   for(let [l,v] of [['Rooms entered','20'],['Monsters slain','26/26'],['Cards resolved','44/44'],['Final health','0/20'],['Final score','0']]){
    let y=76+j*16+(j===4?2:0),c=j===4?gold:ivory;
    letters(l,110,y,c);letters(v,274-width(v),y,c);j++
   }
   alpha(go(141,143),()=>{storyLine('The dungeon is empty. The gate stands open.',177);storyLine('Nobody leaves.',193)})
 })
}
