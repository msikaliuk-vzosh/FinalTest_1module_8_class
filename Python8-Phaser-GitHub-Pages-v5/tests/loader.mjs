import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const base=new URL('../',import.meta.url);
const resourcesWindow={};vm.runInNewContext(fs.readFileSync(new URL('data/resources.js',base),'utf8'),{window:resourcesWindow});
const resources=resourcesWindow.PYTHON8_RESOURCES;
for(const [name,uri] of Object.entries(resources.files))assert.deepEqual(Buffer.from(uri.split(',')[1],'base64'),fs.readFileSync(new URL(name,base)),name);
for(let i=0;i<5;i++)assert.equal(JSON.stringify(resources.locations[i]),JSON.stringify(JSON.parse(fs.readFileSync(new URL(`assets/location-${i+1}.json`,base),'utf8'))));
function harness(protocol){
 let Config;
 const elements=new Map();const el=id=>{if(!elements.has(id))elements.set(id,{hidden:false,textContent:'',dataset:{},setAttribute(){}});return elements.get(id);};
 const ctx={window:{PYTHON8_RESOURCES:resources,location:{protocol},matchMedia:()=>({matches:false,addEventListener(){}}),addEventListener(){}},navigator:{hardwareConcurrency:4,deviceMemory:4},document:{getElementById:el,addEventListener(){}},Phaser:{Scene:class {},Game:class {constructor(config){Config=config;this.canvas={addEventListener(){}};}},AUTO:0,CANVAS:1,Scale:{FIT:1,CENTER_BOTH:1}},setTimeout,clearTimeout,console};
 ctx.window.Phaser=ctx.Phaser;
 vm.runInNewContext(fs.readFileSync(new URL('js/game.js',base),'utf8'),ctx);
 ctx.window.ExpeditionGame.show({sector:0,gameplay:{graphics:'auto',health:3,streak:0,bestStreak:0},sectors:[{name:'Test'}]},{});
 const scene=new Config.scene[0](),json=new Map(),textures=new Set(),queued=[],events={};
 scene.cache={json:{add:(k,v)=>json.set(k,v),exists:k=>json.has(k)}};scene.textures={exists:k=>textures.has(k)};
 scene.load={spritesheet:(...args)=>queued.push(['sprite',...args]),audio:(...args)=>queued.push(['audio',...args]),image:(...args)=>queued.push(['image',...args]),on:(name,fn)=>events[name]=fn,once:(name,fn)=>events[name]=fn,isLoading:()=>false,start(){const img=queued.at(-1);if(img[2].startsWith('data:'))textures.add(img[1]);else events.loaderror?.({key:img[1]});const complete=events.complete;delete events.complete;complete?.();}};
 scene.showSector=()=>{};
 return {scene,queued,textures,events};
}
const local=harness('file:');local.scene.preload();assert.ok(local.queued.every(q=>q[2].startsWith('data:')));assert.ok(!local.queued.some(q=>q[0]==='audio'));
const remote=harness('https:');remote.scene.preload();assert.equal(remote.queued.find(q=>q[0]==='image')[2],'./assets/location-1.png');
remote.scene.requestLocation(1);assert.ok(remote.scene.loaded.has(1),'A failed PNG request must recover from the local data URI');assert.equal(remote.scene.retried.size,1);assert.equal(remote.scene.pending.length,0);assert.equal(remote.scene.loading,false);
console.log('Passed: file:// uses no XHR resources; missing HTTP image retries once and recovers; embedded resources exactly match their originals.');
