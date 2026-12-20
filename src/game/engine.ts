export type BuildingId = 'farm'|'factory'|'power'|'lab';
export type Building = {id:string; type:BuildingId; owner:'player'|'ai'; level:number};
export type Player = {name:string; cash:number; food:number; materials:number; energy:number; buildings:Building[]; score:number};
export type Event = {title:string; description:string; effect:string};
export const BUILDINGS: Record<BuildingId,{name:string;cost:number;income:number;food:number;materials:number;energy:number;icon:string;desc:string}> = {
 farm:{name:'Ферма',cost:180,income:25,food:32,materials:0,energy:-4,icon:'🌾',desc:'Производит продовольствие'},
 factory:{name:'Завод',cost:360,income:72,food:0,materials:24,energy:-18,icon:'🏭',desc:'Выпускает материалы'},
 power:{name:'Энергостанция',cost:300,income:18,food:0,materials:0,energy:38,icon:'⚡',desc:'Обеспечивает энергией'},
 lab:{name:'Лаборатория',cost:520,income:95,food:0,materials:8,energy:-12,icon:'🧪',desc:'Даёт технологический доход'}
};
export const EVENTS: Event[] = [
 {title:'Рост спроса',description:'Потребность рынка в товарах выросла.',effect:'Доход предприятий +20% в этом раунде.'},
 {title:'Энергетический пик',description:'Энергия стала дороже из-за перегрузки сети.',effect:'Предприятия потребляют на 25% больше энергии.'},
 {title:'Технологический импульс',description:'Новые методы повышают эффективность.',effect:'Лаборатории приносят на 35% больше дохода.'},
 {title:'Избыток предложения',description:'Рынок временно насыщен товарами.',effect:'Доход заводов снижен на 20%.'},
 {title:'Стабильный рынок',description:'Рынок работает без резких изменений.',effect:'Без дополнительных эффектов.'}
];
export const initialPlayer = (name:string):Player => ({name,cash:1000,food:20,materials:20,energy:20,buildings:[],score:0});
export function build(p:Player,type:BuildingId):Player {
 const b=BUILDINGS[type]; if(p.cash<b.cost) return p;
 return {...p,cash:p.cash-b.cost,buildings:[...p.buildings,{id:crypto.randomUUID(),type,owner:p.name==='Вы'?'player':'ai',level:1}]};
}
export function production(p:Player,event:Event):Player {
 let cash=0,food=0,materials=0,energy=0;
 for(const x of p.buildings){const b=BUILDINGS[x.type];let mult=1;
 if(event.title==='Рост спроса') mult*=1.2;
 if(event.title==='Энергетический пик') mult*=.75;
 if(event.title==='Технологический импульс'&&x.type==='lab') mult*=1.35;
 if(event.title==='Избыток предложения'&&x.type==='factory') mult*=.8;
 cash+=b.income*mult; food+=b.food; materials+=b.materials; energy+=b.energy;}
 const energyNeed=Math.max(0,-energy), available=p.energy+Math.max(0,energy);
 const shortage=energyNeed>available;
 const upkeep=p.buildings.length*8;
 return {...p,cash:Math.round(p.cash+cash-upkeep-(shortage?35:0)),food:p.food+food,materials:p.materials+materials,energy:Math.max(0,p.energy+energy),score:p.score+Math.round(cash-upkeep)};
}
export function netWorth(p:Player){return Math.round(p.cash+p.food*2+p.materials*4+p.energy*3+p.buildings.reduce((s,b)=>s+BUILDINGS[b.type].cost*.65*b.level,0));}
