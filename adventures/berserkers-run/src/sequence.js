import './film.js'
import {initStage} from './stage.js'
import {minotaur} from './minotaur.js'
import {v,s} from './forms.js'
import {insert} from './hands.js'
import {gallery} from './gallery.js'
import {arena} from './arena.js'
import {scoundrel} from './scoundrel.js'
export function direction({world,render,meadow}){
 const start=insert(world),seats=gallery(world),set=arena(world,meadow),man=scoundrel(set.scene),bull=minotaur(set.scene);
 const movie=initStage({world,set,start,seats,man,bull});
 function shot(t){
  if(t<4.5)return start.pose(t);
  if(t>=20.5&&t<24.5)return seats.pose(t);
  set.pose(t);
  man.body.visible=t<13.5||t>=17;
  man.pose(t);bull.pose(t);
  if(t<10){
   let slide=s(4.5,8.82,t);
   return {eye:v(1.337+slide*.43,1.439,2.32+.37*slide),aim:v(-.177,1.155,.117+.28*slide),fov:38,radius:2.33,fog:.023,aperture:.44,lit:1}
  }
  if(t<13.5){
   let step=s(10,13.5,t),z=man.body.position.z;
   return {eye:v(-.92-step*.19,1.57+.164*step,z-.64),aim:v(-.46,1.57,3.81+step*4.15),fov:51-14*step,aperture:.19,fog:.021,radius:8,center:v(-.5,1,6)}
  }
  if(t<17){
   let zoom=s(13.45,17.55,t);
   return {eye:v(-.921,.807-.26*zoom,13.9+.85*zoom),aim:v(-.47,.653-.16*zoom,18.6),fov:22-5*zoom,focus:6.01-zoom*.76,aperture:.98,fog:.021,radius:4.24,center:v(0,1,18.6)}
  }
  if(t<20.5){
   let angle=s(17.04,20.46,t);
   return {eye:v(-.932-.333*angle,1.615-.185*angle,4.608+.124*angle),aim:v(-.338,1.619+.018*angle,3.58),fov:29,aperture:1.77,fog:.068,detail:3,radius:1.2}
  }
  if(t<29){
   let drift=s(24.5,28.2,t);
   return {eye:v(-.34-.145*drift,1.565,4.99-.123*drift),aim:v(-.267,1.626,3.58),fov:26.3,aperture:1.59,detail:2.85,radius:1.15,fog:.076}
  }
  let widen=s(29,32,t);
  return {eye:v(-.127,1.11,7.56+.98*widen),aim:v(.122,1.889-.57*widen,2.566),fov:33,aperture:.26,radius:4,fog:.028,sun:[-.72,.86,.91]}
 }
 return t=>{
  const next=movie(t);if(next){render(t,next);return}
  start.scene.visible=t<4.5;seats.scene.visible=t>=20.5&&t<24.5;
  set.scene.visible=!start.scene.visible&&!seats.scene.visible;
  render(t,shot(t))
 }
}
