import {useEffect,useRef} from 'react'; import Phaser from 'phaser'; import type {Building} from '../game/engine'; import {BUILDINGS} from '../game/engine';
export default function CityBoard({buildings}:{buildings:Building[]}) {
 const host=useRef<HTMLDivElement>(null);
 useEffect(()=>{if(!host.current)return;
 class CityScene extends Phaser.Scene { create(){const g=this.add.graphics();g.fillStyle(0x111827,1);g.fillRoundedRect(0,0,760,300,18);g.lineStyle(1,0x293449,.9);for(let x=24;x<750;x+=58)g.lineBetween(x,18,x,282);for(let y=20;y<290;y+=48)g.lineBetween(18,y,742,y);
 const spots=[[115,85],[260,85],[405,85],[550,85],[115,205],[260,205],[405,205],[550,205]];
 spots.forEach(([x,y],i)=>{g.fillStyle(0x1d293b,1);g.fillRoundedRect(x-45,y-30,90,60,8);g.lineStyle(1,0x475569,1);g.strokeRoundedRect(x-45,y-30,90,60,8);this.add.text(x,y-9,buildings[i]?BUILDINGS[buildings[i].type].icon:'＋',{fontSize:'25px'}).setOrigin(.5);this.add.text(x,y+18,buildings[i]?BUILDINGS[buildings[i].type].name:'Участок',{fontSize:'10px',color:'#9ca3af'}).setOrigin(.5);});
 }}
 const game=new Phaser.Game({type:Phaser.CANVAS,width:760,height:300,parent:host.current,backgroundColor:'#111827',scene:[CityScene],scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH}});
 return()=>game.destroy(true);
 },[buildings]);
 return <div className="city-canvas" ref={host}/>;
}