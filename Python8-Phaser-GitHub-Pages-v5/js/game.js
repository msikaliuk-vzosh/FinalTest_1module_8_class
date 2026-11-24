/* Phaser 3.90.0. No network dependencies: all loader URLs are repository-relative. */
(() => {
 'use strict';
 let game=null, scene=null, model=null, callbacks={}, restartTimer=null;
 const el=id=>document.getElementById(id);
 const resources=window.PYTHON8_RESOURCES;
 const localFile=window.location.protocol==='file:';
 const imageSource=(path,fallback=false)=>localFile||fallback?resources.files[path]:path;
 const weakDevice=()=>((navigator.hardwareConcurrency||4)<=2 || (navigator.deviceMemory||4)<=2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 const lowMode=()=>model?.gameplay.graphics==='low'||(model?.gameplay.graphics==='auto'&&weakDevice());
 const message=text=>{el('gameMessage').textContent=text;};
 function status(){if(!game||!scene)return;const renderer=game.renderer.type===Phaser.CANVAS?'Canvas':'WebGL';el('engineStatus').textContent=`Phaser ${Phaser.VERSION} · ${renderer} · ціль ${lowMode()?30:60} FPS · локацій у пам’яті: ${scene.loaded.size}`;el('engineStatus').dataset.renderer=renderer;el('engineStatus').dataset.fps=lowMode()?'30':'60';el('engineStatus').dataset.locations=String(scene.loaded.size);}
 class StationScene extends Phaser.Scene {
  constructor(){super('Station');this.loaded=new Set();this.failedImages=new Set();this.retried=new Set();this.loading=false;this.pending=[];this.activeSector=-1;this.lastSave=0;this.hitAfter=0;this.destination=null;}
  preload(){
   const i=model.sector;
   // Tiny common sprite is embedded locally so a failed request cannot remove the player.
   this.load.spritesheet('explorer',resources.files['./assets/explorer-sheet.png'],{frameWidth:32,frameHeight:32});
   if(!localFile)this.load.audio('terminal','./assets/terminal.wav');
   this.cache.json.add('location-pack-'+i,resources.locations[i]);
   this.load.image('location-bg-'+i,imageSource(`./assets/location-${i+1}.png`));
   this.load.on('loaderror',file=>{if(file.key.startsWith('location-bg-')){this.failedImages.add(file.key);if(file.key==='location-bg-'+model.sector)message('Відновлюємо локацію з локальної резервної копії…');}});
  }
  create(){
   scene=this;
   if(!this.anims.exists('idle')){
    this.anims.create({key:'idle',frames:this.anims.generateFrameNumbers('explorer',{start:0,end:3}),frameRate:lowMode()?3:5,repeat:-1});
    this.anims.create({key:'walk',frames:this.anims.generateFrameNumbers('explorer',{start:4,end:7}),frameRate:8,repeat:-1});
   }
   const initial=Array.from({length:5},(_,i)=>i).find(i=>this.textures.exists('location-bg-'+i));
   if(initial!==undefined)this.loaded.add(initial);
   this.keys=this.input.keyboard.addKeys({left:'LEFT',right:'RIGHT',up:'UP',down:'DOWN',a:'A',d:'D',w:'W',s:'S',enter:'ENTER'},false);
   const canvas=game.canvas;canvas.tabIndex=0;canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Ігрова карта. WASD або стрілки — рух; Enter — відкрити термінал. Усі завдання також доступні кнопками нижче.');
   this.input.on('pointerdown',pointer=>{canvas.focus({preventScroll:true});if(!this.player)return;this.destination={x:Phaser.Math.Clamp(pointer.x,24,Number(game.config.width)-24),y:Phaser.Math.Clamp(pointer.y,70,300),index:null};});
   this.input.keyboard.on('keydown',event=>{if(document.activeElement===canvas&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(event.key))event.preventDefault();});
   game.events.on('hidden',()=>this.persistPosition());
   this.showSector(model.sector);
   syncHUD();status();
  }
  requestLocation(i){
   if(i<0||i>4||this.loaded.has(i)||this.pending.includes(i)||this.loadingIndex===i)return;
   this.pending.push(i);this.processQueue();
  }
  processQueue(){
   if(this.loading||!this.pending.length||this.load.isLoading())return;
   const i=this.pending.shift();this.loading=true;this.loadingIndex=i;
   if(!this.cache.json.exists('location-pack-'+i))this.cache.json.add('location-pack-'+i,resources.locations[i]);
   this.load.image('location-bg-'+i,imageSource(`./assets/location-${i+1}.png`,this.failedImages.has('location-bg-'+i)));
   this.load.once('complete',()=>{
    this.loading=false;this.loadingIndex=null;
    if(this.textures.exists('location-bg-'+i)&&this.cache.json.exists('location-pack-'+i))this.loaded.add(i);
    if(!this.loaded.has(i)&&!this.retried.has(i)){this.retried.add(i);this.failedImages.add('location-bg-'+i);this.pending.unshift(i);}
    else if(!this.loaded.has(i))message('Не вдалося відновити локацію. Усі завдання доступні кнопками нижче; відповіді збережено.');
    if(model.sector===i&&this.loaded.has(i))this.showSector(i);
    status();this.processQueue();
   });this.load.start();
  }
  showSector(i){
   if(!this.loaded.has(i)){this.requestLocation(i);return;}
   if(this.player){this.activeSector=i;this.refreshTerminals();this.travelTo(model.current);return;}
   this.activeSector=i;this.worldWidth=Number(game.config.width);this.terminals=[];this.crates=[];
   const totalWidth=50*150+160;
   this.add.tileSprite(totalWidth/2,90,totalWidth,180,'location-bg-'+i).setTileScale(1,.65);
   this.add.rectangle(totalWidth/2,155,totalWidth,50,0x253f50);
   this.add.rectangle(totalWidth/2,132,totalWidth,3,0x6a91a0);
   for(let j=0;j<50;j++){
    const x=90+j*150,y=95;
    const frame=this.add.rectangle(x,y,62,46,0x1b304c).setStrokeStyle(2,0x637c9a).setInteractive({useHandCursor:true});
    const label=this.add.text(x,y,String(j+1).padStart(2,'0'),{fontFamily:'monospace',fontSize:'22px',color:'#d9e9fb'}).setOrigin(.5);
    frame.on('pointerdown',(_,__,___,event)=>{event.stopPropagation();callbacks.onSelect?.(j);});
    this.terminals.push({index:j,x,y,frame,label});
    if(j<49){const box=this.add.rectangle(x+75,119,22,25,0xc89056).setStrokeStyle(2,0xffd09a);this.crates.push({x:x+75,box});}
   }
   this.player=this.add.sprite(90+model.current*150,111,'explorer').setScale(1.3).setDepth(5).play('idle');
   this.cameras.main.setBounds(0,0,totalWidth,180);this.cameras.main.startFollow(this.player,true,.12,1);this.cameras.main.setFollowOffset(-this.worldWidth*.2,0);
   this.arrived=model.current;this.target=model.current;this.touched=new Set();this.refreshTerminals();
   message('Натисни «Далі» або номер завдання — дослідник сам пройде до нього.');
   this.prefetchTimer?.remove();this.prefetchTimer=this.time.delayedCall(1800,()=>this.requestLocation(i+1));status();
  }
  travelTo(index){if(!this.player||this.target===index)return;this.target=index;this.touched=new Set();message('Переходимо до завдання '+(index+1)+'…');}
  refreshTerminals(){if(!this.terminals)return;for(const t of this.terminals){const done=model.completed.includes(t.index),wrong=model.incorrect?.includes(t.index),current=model.current===t.index;t.frame.setFillStyle(done?0x355437:wrong?0x64372f:0x1b304c).setStrokeStyle(current?3:2,current?0xa9cbfa:done?0x9bcc7d:0x637c9a);}}
  persistPosition(){if(this.player)callbacks.onPosition?.({sector:this.activeSector,x:Math.round(this.player.x),y:111});}
  update(time,delta){
   if(!this.player)return;
   const targetX=90+this.target*150,distance=targetX-this.player.x;
   if(Math.abs(distance)<3){this.player.x=targetX;if(this.player.anims.currentAnim?.key!=='idle')this.player.play('idle');if(this.arrived!==this.target){this.arrived=this.target;message('Завдання '+(this.target+1)+' — розв’яжи його нижче.');this.persistPosition();}return;}
   const direction=Math.sign(distance),step=Math.min(Math.abs(distance),Math.min(delta,50)*.32);
   this.player.x+=direction*step;this.player.setFlipX(direction<0);if(this.player.anims.currentAnim?.key!=='walk')this.player.play('walk');
   for(const crate of this.crates){if(Math.abs(this.player.x-crate.x)<22&&!this.touched.has(crate.x)){this.touched.add(crate.x);this.cameras.main.shake(90,.002);this.tweens.add({targets:crate.box,y:140,angle:direction*55,duration:160,yoyo:true});this.tweens.add({targets:this.player,y:83,duration:140,yoyo:true});message('Перешкода! Дослідник відсунув ящик і йде далі.');}}
  }

 }
 function syncHUD(){if(!model)return;el('gameSection').hidden=false;el('locationName').textContent=model.sectors[model.sector].name;el('health').textContent='♥ '.repeat(model.gameplay.health)+'♡ '.repeat(3-model.gameplay.health);el('health').setAttribute('aria-label','Здоров’я: '+model.gameplay.health+' із 3');el('streak').textContent='Оцінка: '+Math.max(1,12-Math.floor(((model.gameplay.mistakes||0)+(model.gameplay.hits||0))/3))+'/12 · Серія: '+model.gameplay.streak;el('bestStreak').textContent='Рекорд: '+model.gameplay.bestStreak;el('graphics').value=model.gameplay.graphics;el('sound').checked=model.gameplay.sound;el('calm').checked=model.gameplay.calm;}
 function boot(forceCanvas=false){
  if(!window.Phaser){message('Локальний файл Phaser не завантажився. Перевір папку vendor.');return;}
  const low=lowMode();
  try{game=new Phaser.Game({type:low||forceCanvas?Phaser.CANVAS:Phaser.AUTO,parent:'gameCanvas',width:window.matchMedia('(max-width: 650px)').matches?480:960,height:180,resolution:1,backgroundColor:'#0c1727',pixelArt:true,roundPixels:true,banner:false,disableContextMenu:true,scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},fps:{target:low?30:60,limit:low?30:60,min:15,forceSetTimeOut:low},render:{antialias:false,pixelArt:true,powerPreference:low?'low-power':'default'},input:{activePointers:2,keyboard:{capture:[]}},scene:[StationScene]});
   const canvas=game.canvas;canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();message('Графічний контекст втрачено. Переходимо в Canvas…');setTimeout(()=>restart(true),50);},{once:true});
  }catch(error){if(!forceCanvas&&!low){restart(true);}else{message('Не вдалося запустити карту. Усі завдання доступні кнопками нижче.');console.error(error);}}
 }
 function restart(forceCanvas=false){if(restartTimer)clearTimeout(restartTimer);scene?.persistPosition();const previous=game;game=null;scene=null;if(previous)previous.destroy(true);restartTimer=setTimeout(()=>{restartTimer=null;el('gameCanvas').replaceChildren();boot(forceCanvas);},80);}
 const api={
  show(next,hooks){model=next;callbacks=hooks;syncHUD();if(!game&&!restartTimer)boot();else if(scene){if(scene.activeSector!==model.sector)scene.showSector(model.sector);else {scene.refreshTerminals();scene.travelTo(model.current);}status();}},
  hide(){el('gameSection').hidden=true;scene?.persistPosition();if(game){game.destroy(true);game=null;scene=null;}if(restartTimer){clearTimeout(restartTimer);restartTimer=null;}},
  configure(options){if(!model)return;const old=model.gameplay.graphics;callbacks.onOptions?.(options);syncHUD();if(options.graphics&&options.graphics!==old){restartTimer=null;restart();}else scene?.refreshTerminals();},
  refresh(next){model=next;syncHUD();scene?.refreshTerminals();}
 };
 window.ExpeditionGame=api;
 el('graphics').onchange=e=>api.configure({graphics:e.target.value});
 el('sound').onchange=e=>{api.configure({sound:e.target.checked});if(game?.sound?.locked)game.sound.unlock();};
 el('calm').onchange=e=>api.configure({calm:e.target.checked});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)scene?.persistPosition();});
 window.addEventListener('pagehide',()=>scene?.persistPosition());
 window.matchMedia('(max-width: 650px)').addEventListener('change',()=>{if(model&&game)restart();});
})();
