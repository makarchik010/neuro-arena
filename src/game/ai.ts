import {build,BUILDINGS,netWorth,type Player,type BuildingId,type Event} from './engine';
export function aiTurn(ai:Player,round:number,event:Event):Player {
 let next=ai;
 const strategy=round%3;
 const choice:BuildingId = strategy===0?'farm':strategy===1?'factory':'power';
 if(next.cash>=BUILDINGS[choice].cost) next=build(next,choice);
 if(next.cash>=BUILDINGS.lab.cost && round>5 && next.buildings.filter(b=>b.type==='lab').length===0) next=build(next,'lab');
 const income=next.buildings.reduce((s,b)=>s+BUILDINGS[b.type].income,0);
 next={...next,cash:next.cash+Math.round(income*(event.title==='Рост спроса'?1.2:1))-next.buildings.length*8,score:next.score+income};
 return next;
}
export function opponentProfile(name:string,style:'trader'|'builder'|'analyst'):Player {
 const base:Player={name,cash:1000,food:20,materials:20,energy:20,buildings:[],score:0};
 if(style==='builder') return {...base,buildings:[{id:name+'-1',type:'farm',owner:'ai',level:1}]};
 return base;
}
export function standings(players:Player[]){return [...players].sort((a,b)=>netWorth(b)-netWorth(a));}
