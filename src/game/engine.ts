export type BuildingId='farm'|'factory'|'power'|'lab';
export type Style='trader'|'builder'|'analyst';
export type Building={id:string;type:BuildingId;level:number};
export type Player={id:string;name:string;style:Style|'human';cash:number;food:number;materials:number;energy:number;buildings:Building[]};
export type MarketEvent={id:string;name:string;description:string;income:number;factory:number;lab:number};
export type GameState={round:number;players:Player[];event:MarketEvent;log:string[];ended:boolean;acted:boolean;seed:number};
export const ROUNDS=10;
export const BUILDINGS:Record<BuildingId,{name:string;icon:string;cost:number;income:number;food:number;materials:number;energy:number;upkeep:number;description:string}>={
 farm:{name:'Ферма',icon:'🌾',cost:160,income:28,food:18,materials:0,energy:-2,upkeep:5,description:'Стабильный доход и продовольствие'},
 factory:{name:'Завод',icon:'🏭',cost:310,income:68,food:0,materials:15,energy:-9,upkeep:12,description:'Высокий доход и материалы'},
 power:{name:'Энергостанция',icon:'⚡',cost:270,income:24,food:0,materials:0,energy:25,upkeep:8,description:'Снижает риск дефицита энергии'},
 lab:{name:'Лаборатория',icon:'🧬',cost:440,income:88,food:0,materials:6,energy:-7,upkeep:15,description:'Дорогой актив с сильным доходом'}
};
export const EVENTS:MarketEvent[]=[
 {id:'boom',name:'Рост спроса',description:'Покупатели активнее приобретают продукцию.',income:1.25,factory:1.15,lab:1},
 {id:'crisis',name:'Энергетический кризис',description:'Энергоёмкие предприятия теряют эффективность.',income:.9,factory:.85,lab:.9},
 {id:'tech',name:'Технологический рывок',description:'Инновации повышают отдачу лабораторий.',income:1,factory:1,lab:1.45},
 {id:'surplus',name:'Избыток предложения',description:'Конкуренция снижает доход заводов.',income:.95,factory:.7,lab:1},
 {id:'calm',name:'Стабильный рынок',description:'Без резких колебаний. Время планировать.',income:1,factory:1,lab:1}
];
export function createPlayer(id:string,name:string,style:Player['style']):Player{return{id,name,style,cash:850,food:12,materials:10,energy:12,buildings:[]};}
export function newGame(seed=Date.now()):GameState{return{round:1,players:[createPlayer('you','Вы','human'),createPlayer('nexus','NEXUS','trader'),createPlayer('forge','FORGE','builder'),createPlayer('logic','LOGIC','analyst')],event:EVENTS[4],log:['Матч начался. Построй первое предприятие.'],ended:false,acted:false,seed};}
export function addBuilding(p:Player,type:BuildingId):Player{const s=BUILDINGS[type];if(p.cash<s.cost||p.buildings.length>=8)return p;return{...p,cash:p.cash-s.cost,buildings:[...p.buildings,{id:p.id+'-'+(p.buildings.length+1),type,level:1}]};}
export function upgradeBuilding(p:Player,index:number):Player{const b=p.buildings[index];if(!b||b.level>=3)return p;const cost=Math.round(BUILDINGS[b.type].cost*(.55+b.level*.25));if(p.cash<cost)return p;return{...p,cash:p.cash-cost,buildings:p.buildings.map((x,i)=>i===index?{...x,level:x.level+1}:x)};}
export function netWorth(p:Player):number{return Math.round(p.cash+p.food*2+p.materials*4+p.energy*2+p.buildings.reduce((s,b)=>s+BUILDINGS[b.type].cost*(.65+.12*(b.level-1)),0));}
export function produce(p:Player,event:MarketEvent):Player{let income=0,food=0,materials=0,energy=0,upkeep=0;for(const b of p.buildings){const s=BUILDINGS[b.type],l=b.level;let factor=event.income;if(b.type==='factory')factor*=event.factory;if(b.type==='lab')factor*=event.lab;income+=s.income*l*factor;food+=s.food*l;materials+=s.materials*l;energy+=s.energy*l;upkeep+=s.upkeep*l;}const use=Math.max(0,-energy),available=p.energy+Math.max(0,energy),shortage=use>available,efficiency=shortage ? 0.65 : 1;return{...p,cash:Math.max(0,Math.round(p.cash+income*efficiency-upkeep-(shortage?28:0))),food:Math.min(999,p.food+food),materials:Math.min(999,p.materials+materials),energy:Math.max(0,Math.min(999,p.energy+energy))};}
export function pickEvent(state:GameState):MarketEvent{const n=(state.seed+state.round*7919)%EVENTS.length;return EVENTS[(n+EVENTS.length)%EVENTS.length];}
