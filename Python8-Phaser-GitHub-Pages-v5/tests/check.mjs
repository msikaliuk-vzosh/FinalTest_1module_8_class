import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const files=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(path.join(dir,e.name)):[path.join(dir,e.name)]);
const allFiles=files(root);
assert.ok(allFiles.reduce((sum,f)=>sum+fs.statSync(f).size,0)<10_000_000,'Project must fit in 10 MB');
const dataWindow={};vm.runInNewContext(fs.readFileSync(path.join(root,'data/tasks.js'),'utf8'),{window:dataWindow});
const data=dataWindow.PYTHON8_DATA;assert.equal(data.tasks.length,50);
for(const task of data.tasks){assert.ok(task.fields.length);for(const field of task.fields){if(field.options)assert.ok(field.options.includes(field.expected));}}
const elements=new Map();
const get=id=>{if(!elements.has(id))elements.set(id,{textContent:'',innerHTML:'',hidden:false,focus(){},classList:{toggle(){}},close(){},showModal(){}});return elements.get(id);};
let saved=null,hooks=null,exported=null;
const context=vm.createContext({window:{PYTHON8_DATA:data,ExpeditionGame:{hide(){},show(_model,h){hooks=h;},refresh(){}}},document:{getElementById:get,querySelector:()=>null,querySelectorAll:()=>[],createElement:()=>({click(){},remove(){}}),body:{append(){},classList:{add(){},remove(){}}}},localStorage:{getItem:()=>null,setItem(_key,value){saved=value;}},Blob:class {constructor(parts){exported=parts.join('');}},URL:{createObjectURL:()=>'',revokeObjectURL(){}},setTimeout:fn=>fn(),console});
vm.runInContext(fs.readFileSync(path.join(root,'js/app.js'),'utf8'),context);
const run=code=>vm.runInContext(code,context);
run('state={version:DATA.version,answers:TASKS.map(()=>({})),flags:[],current:0,name:"<img src=x onerror=alert(1)>",className:"8-А",started:"2026-11-24T09:00:00Z",finished:null};ensureGameplay()');
assert.equal(run('grade().points'),0);assert.equal(run('grade().mark'),12);
run('state.answers=TASKS.map(t=>Object.fromEntries(t.fields.map(f=>[f.key,String(f.expected)])))');
assert.equal(run('grade().points'),100);assert.equal(run('grade().mark'),12);assert.equal(run('count()'),50);
run('state.answers[36].b1="wrong"');assert.equal(run('grade().points'),99);
run('state.answers[45].answer=""');assert.equal(run('grade().points'),97);
assert.equal(run('correct({kind:"number",expected:0},"")'),false);
assert.equal(run('correct({kind:"number",expected:1.5},"1,5")'),true);
assert.equal(run('correct({kind:"number",expected:0},"0x0")'),false);
run('checkTask(0);checkTask(0)');assert.equal(run('state.gameplay.streak'),1,'Cannot farm streak by editing a completed task');
run('state.answers[1].b0="label";checkTask(1)');assert.equal(run('state.gameplay.health'),2);assert.equal(run('state.gameplay.streak'),0);assert.equal(run('taskStatus(1)'), 'incorrect');
run('checkTask(1)');assert.equal(run('state.gameplay.health'),2,'Same check cannot drain health twice');
run('state.answers[1].b0="Label"');assert.equal(run('taskStatus(1)'), 'filled','Edited answers need a new explicit check');
run('checkTask(1);state.gameplay.health=3');assert.equal(run('state.gameplay.streak'),1);assert.equal(run('taskStatus(1)'), 'correct');
run('showGame()');const before=run('grade().points');hooks.onHit();assert.equal(run('state.gameplay.health'),2);assert.equal(run('state.gameplay.streak'),0);assert.equal(run('state.gameplay.bestStreak'),1);assert.equal(run('grade().points'),before);
hooks.onHit();hooks.onHit();assert.equal(run('state.gameplay.health'),3,'Zero health recovers safely');
hooks.onOptions({graphics:'low',calm:true});hooks.onPosition({sector:0,x:200,y:230});
const restored=JSON.parse(saved);assert.equal(restored.gameplay.graphics,'low');assert.equal(restored.gameplay.calm,true);assert.equal(restored.gameplay.position.x,200);assert.equal(restored.answers[0].b0,'Button');assert.equal(restored.checks[1].correct,true);
run('state.gameplay.health=-3;state.gameplay.streak=NaN;state.gameplay.position={sector:9,x:NaN,y:0};ensureGameplay()');assert.equal(run('state.gameplay.health'),3);assert.equal(run('state.gameplay.streak'),0);assert.equal(run('state.gameplay.position'),null);
run('state.finished="2026-11-24T10:00:00Z";downloadHTML()');assert.ok(exported.includes('&lt;img'));assert.ok(!exported.includes('<img src=x'));assert.equal((exported.match(/<article>/g)||[]).length,50);assert.ok(exported.includes('97 / 100'));
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const match of html.matchAll(/(?:src|href)="(\.\/[^"#]+)"/g)){assert.ok(fs.existsSync(path.resolve(root,match[1])),'Missing file '+match[1]);}
for(const i of [1,2,3,4,5]){const pack=JSON.parse(fs.readFileSync(path.join(root,`assets/location-${i}.json`)));assert.ok(fs.existsSync(path.resolve(root,pack.background)));}
if(process.argv[2]){
 const base=process.argv[2].replace(/\/?$/,'/');
 for(const f of allFiles.filter(f=>!f.includes(`${path.sep}.github${path.sep}`))){const relative=path.relative(root,f).split(path.sep).map(encodeURIComponent).join('/');const response=await fetch(base+relative);assert.equal(response.status,200,relative);assert.equal((await response.arrayBuffer()).byteLength,fs.statSync(f).size,relative);}
 console.log('HTTP static host: every file returns 200 with matching content length under the repository subpath.');
}
console.log('Passed: 50 tasks, scoring, partial credit, health/streak isolation, no farming, save/restore data, damaged-state repair, HTML export, local resources, project size.');

for(const [lost,mark] of [[0,12],[2,12],[3,11],[5,11],[6,10],[33,1],[99,1]]){run('state.gameplay.mistakes='+lost+';state.gameplay.hits=0');assert.equal(run('grade().mark'),mark);}
console.log('Passed: HP grade thresholds and minimum grade.');
