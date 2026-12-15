/* MYSTERY FILES — HOTEL 404 FIRST-PERSON EXPLORATION
   Self-contained canvas raycaster. Add after script.js in index.html.
   Controls: WASD / arrows, drag or Q/E to look, E to inspect, touch pad on mobile.
*/
(() => {
  "use strict";
  if (window.__MF_HOTEL404_WALK__) return;
  window.__MF_HOTEL404_WALK__ = true;

  const rooms = [
    {
      name: "الردهة الرئيسية", subtitle: "MAIN LOBBY",
      map: [
        "111111111111",
        "100000000001",
        "100000000001",
        "100000000001",
        "100000000001",
        "100000000001",
        "100000000001",
        "111111111111"
      ],
      start: [2.2, 3.8, 0],
      objects: [
        {x:4.2,y:2.2,icon:"🕰️",name:"الساعة القديمة",text:"العقارب متوقفة عند 04:04. في أسفل الإطار ورقة صغيرة.",clue:"ورقة الساعة — الرقم 0404"},
        {x:7.8,y:2.4,icon:"🗃️",name:"مكتب الاستقبال",text:"سجل النزلاء مفتوح على صفحة الغرفة 404. يوجد توقيع حديث رغم أن الفندق مهجور.",clue:"سجل النزلاء"},
        {x:9.2,y:5.7,icon:"🧳",name:"الحقيبة الجلدية",text:"الحقيبة مقفولة بقفل نحاسي. ربما يوجد مفتاح في الممر.",clue:null}
      ],
      exit:{x:10.6,y:4.0,to:1,requires:null,label:"باب الممر الشرقي"},
      thought:"المحققة: المكان مهجور... لكن الساعة توقفت في وقت محدد. لماذا 04:04؟"
    },
    {
      name:"الممر الشرقي",subtitle:"EAST CORRIDOR",
      map:[
        "111111111111",
        "100000000001",
        "100000000001",
        "100000000001",
        "100000000001",
        "100000000001",
        "100000000001",
        "111111111111"
      ],
      start:[1.8,4,0],
      objects:[
        {x:4.3,y:2.1,icon:"🖼️",name:"اللوحة القديمة",text:"إطار اللوحة غير ثابت. خلفه مفتاح نحاسي صغير!",clue:"مفتاح نحاسي",item:"مفتاح نحاسي"},
        {x:7.2,y:5.8,icon:"🗄️",name:"خزانة الممر",text:"قصاصة مكتوب عليها: لا تنسي 0404.",clue:"قصاصة الرمز 0404"}
      ],
      exit:{x:10.5,y:4,to:2,requires:"مفتاح نحاسي",label:"باب الغرفة 404"},
      thought:"المحققة: المفتاح ده مش قديم... حد استخدمه قريب. مين كان هنا؟"
    },
    {
      name:"الغرفة 404",subtitle:"ROOM 404",
      map:[
        "111111111111",
        "100000000001",
        "100000000001",
        "100000000001",
        "100000000001",
        "100000000001",
        "100000000001",
        "111111111111"
      ],
      start:[1.8,4,0],
      objects:[
        {x:4.0,y:2.2,icon:"🛏️",name:"السرير",text:"تحت الوسادة رسالة: لا تثقي بالساعة، فالحقيقة في المرآة.",clue:"رسالة تحت الوسادة"},
        {x:7.0,y:2.2,icon:"🪞",name:"المرآة",text:"على الحافة رقم محفور: 13. يبدو أنه جزء من لغز.",clue:"الرقم المحفور 13"},
        {x:8.8,y:5.6,icon:"📦",name:"الصندوق المقفل",text:"الصندوق يحتاج رمزًا من أربعة أرقام. الورقة التي وجدتيها تشير إلى 0404.",clue:null,puzzle:true}
      ],
      exit:{x:10.5,y:4,to:3,requires:null,label:"باب الحمام الجانبي"},
      thought:"المحققة: الرسالة بتقول ما أثقش في الساعة... يبقى لازم أفهم الرقم 13."
    },
    {
      name:"الحمام الجانبي",subtitle:"SIDE BATHROOM",
      map:[
        "111111111111",
        "100000000001",
        "100000000001",
        "100000000001",
        "100000000001",
        "100000000001",
        "100000000001",
        "111111111111"
      ],
      start:[1.8,4,0],
      objects:[
        {x:4.5,y:2.2,icon:"🚰",name:"الحنفية",text:"عند تدوير المقبض يظهر نقش: الطابق السفلي.",clue:"نقش الطابق السفلي"},
        {x:8.0,y:5.5,icon:"🪞",name:"مرآة الحمام",text:"بعد إزالة البخار تظهر علامة سهم تشير إلى السلالم.",clue:"علامة السهم"}
      ],
      exit:{x:10.5,y:4,to:4,requires:null,label:"باب السلالم"},
      thought:"المحققة: فيه طابق سفلي... الفندق مخبي أكتر من مجرد غرفة."
    },
    {
      name:"السلالم القديمة",subtitle:"OLD STAIRWELL",
      map:[
        "111111111111",
        "100000000001",
        "100000000001",
        "100000000001",
        "100000000001",
        "100000000001",
        "100000000001",
        "111111111111"
      ],
      start:[1.8,4,0],
      objects:[
        {x:5.0,y:2.1,icon:"🕯️",name:"الشمعة",text:"بجانب الشمعة بطاقة صغيرة تحمل ختم الفندق.",clue:"بطاقة مختومة"}
      ],
      exit:{x:10.5,y:4,to:5,requires:"مفتاح القبو",label:"باب القبو الحديدي"},
      thought:"المحققة: الباب الحديدي مش هيفتح من غير مفتاح. لازم أرجع للصندوق."
    },
    {
      name:"القبو السري",subtitle:"SECRET BASEMENT",
      map:[
        "111111111111",
        "100000000001",
        "100000000001",
        "100000000001",
        "100000000001",
        "100000000001",
        "100000000001",
        "111111111111"
      ],
      start:[1.8,4,0],
      objects:[
        {x:5.0,y:2.1,icon:"📚",name:"سجل الفندق",text:"السجل يثبت أن الغرفة 404 لم تُحجز منذ سنوات، رغم وجود تسجيل دخول حديث.",clue:"السجل السري للغرفة 404"},
        {x:8.5,y:5.5,icon:"🔏",name:"الختم القديم",text:"الختم يطابق البطاقة الموجودة بجوار الشمعة. لقد كشفتِ سر الفندق!",clue:"الختم النهائي"}
      ],
      exit:null,
      thought:"المحققة: أخيرًا... الغرفة لم تكن محجوزة، لكن شخصًا دخلها. السجل هيكشف هويته."
    }
  ];

  const state = {
    room: 0, x: 2.2, y: 3.8, angle: 0,
    clues: [], items: [], seen: [],
    message: "ابدئي بالمشي داخل الردهة. اقتربي من الأشياء واضغطي (E) لفحصها.",
    thought: "المحققة: الفندق هادئ بشكل مريب... خليني أبدأ من مكتب الاستقبال.",
    showHelp: true
  };

  const style = document.createElement("style");
  style.textContent = `
  #mfWalk{position:fixed;inset:0;z-index:1000001;background:#070910;color:#f8e9ce;font-family:Arial,sans-serif;display:none;overflow:hidden}
  #mfWalk *{box-sizing:border-box}
  #mfWalk canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
  #mfWalk .hud{position:absolute;inset:0;pointer-events:none}
  #mfWalk .top{position:absolute;top:12px;left:14px;right:14px;display:flex;justify-content:space-between;gap:8px;align-items:center}
  #mfWalk .chip{background:#090d18dd;border:1px solid #bd9258;border-radius:12px;padding:9px 13px;backdrop-filter:blur(8px);font-size:13px}
  #mfWalk .thought{position:absolute;bottom:18px;left:50%;transform:translateX(-50%);width:min(760px,calc(100% - 28px));background:#080b14ed;border:1px solid #d2a25e;border-radius:14px;padding:12px 16px;line-height:1.65;text-align:center;box-shadow:0 8px 30px #0009}
  #mfWalk .thought b{color:#f4c879}
  #mfWalk .message{color:#fff0d7;font-size:13px;margin-top:4px}
  #mfWalk .controls{position:absolute;bottom:125px;left:18px;display:grid;grid-template-columns:repeat(3,48px);gap:5px;pointer-events:auto}
  #mfWalk button{border:1px solid #d1a05d;background:#111827df;color:#ffe4b6;border-radius:12px;padding:10px;font-weight:700;cursor:pointer;touch-action:none}
  #mfWalk button:active{background:#79532d}
  #mfWalk .controls button{height:45px;font-size:18px}
  #mfWalk .controls .empty{visibility:hidden}
  #mfWalk .actions{position:absolute;right:18px;bottom:125px;display:flex;flex-direction:column;gap:8px;pointer-events:auto}
  #mfWalk .actions button{min-width:104px}
  #mfWalk .close{pointer-events:auto}
  #mfWalk .center{position:absolute;left:50%;top:50%;width:10px;height:10px;border:1px solid #fff;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 8px #000}
  #mfWalk .help{position:absolute;top:68px;left:50%;transform:translateX(-50%);background:#070b15dd;padding:9px 13px;border-radius:10px;font-size:12px;text-align:center;max-width:90%}
  #mfWalk .modal{position:absolute;inset:0;background:#000b;display:none;align-items:center;justify-content:center;padding:20px;pointer-events:auto}
  #mfWalk .box{width:min(420px,100%);background:#141a27;border:1px solid #d2a25e;border-radius:16px;padding:20px;text-align:center}
  #mfWalk input{background:#080d17;border:1px solid #bd9258;border-radius:8px;padding:12px;color:white;font-size:20px;width:140px;text-align:center;letter-spacing:5px}
  @media(max-width:600px){#mfWalk .controls{bottom:115px;left:10px;grid-template-columns:repeat(3,43px)}#mfWalk .controls button{height:42px;padding:6px}#mfWalk .actions{right:10px;bottom:115px}#mfWalk .actions button{min-width:88px;font-size:12px;padding:9px 6px}#mfWalk .thought{bottom:10px;font-size:13px;padding:9px}#mfWalk .chip{font-size:11px;padding:7px 9px}}
  `;
  const root = document.createElement("div");
  root.id = "mfWalk";
  root.innerHTML = `
    <canvas id="mfWalkCanvas"></canvas>
    <div class="hud">
      <div class="top">
        <div class="chip"><b>MYSTERY FILES</b> · HOTEL 404</div>
        <div class="chip" id="mfRoomLabel">الردهة الرئيسية</div>
        <button class="close" id="mfWalkExit">✕ خروج</button>
      </div>
      <div class="center"></div>
      <div class="help" id="mfWalkHelp">W A S D للحركة · الأسهم للتوجيه · E للفحص · اسحبي الشاشة للالتفات</div>
      <div class="controls">
        <span class="empty"></span><button data-key="forward">▲</button><span class="empty"></span>
        <button data-key="left">◀</button><button data-key="back">▼</button><button data-key="right">▶</button>
      </div>
      <div class="actions">
        <button id="mfInspect">🔎 فحص (E)</button>
        <button id="mfMap">🗺️ خريطة</button>
        <button id="mfBag">🎒 الأدلة</button>
      </div>
      <div class="thought"><b>المحققة</b><div id="mfThought"></div><div class="message" id="mfMessage"></div></div>
    </div>
    <div class="modal" id="mfModal"><div class="box"><h2 id="mfModalTitle">فندق 404</h2><div id="mfModalBody"></div><button id="mfModalClose">إغلاق</button></div></div>
  `;
  document.body.appendChild(root);

  const canvas = root.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const $ = id => document.getElementById(id);
  const keys = new Set();
  let width = 0, height = 0, running = false, frame = 0, last = 0;
  let nearest = null, dragging = false, lastTouchX = 0;

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    width = Math.max(320, innerWidth);
    height = Math.max(240, innerHeight);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  addEventListener("resize", resize);
  resize();

  function current() { return rooms[state.room]; }
  function wall(x,y) {
    const row = Math.floor(y), col = Math.floor(x);
    return !current().map[row] || current().map[row][col] !== "0";
  }
  function setMessage(text, thought) {
    state.message = text;
    if (thought) state.thought = thought;
    $("mfMessage").textContent = text;
    $("mfThought").textContent = state.thought;
  }
  function save() {
    try { localStorage.setItem("mf_hotel404_walk", JSON.stringify({room:state.room,clues:state.clues,items:state.items,seen:state.seen})); } catch(e) {}
  }
  function restore() {
    try {
      const s = JSON.parse(localStorage.getItem("mf_hotel404_walk") || "null");
      if (s) { state.room = Math.min(5,Math.max(0,s.room||0)); state.clues=s.clues||[];state.items=s.items||[];state.seen=s.seen||[]; }
    } catch(e) {}
    const p = current().start; state.x=p[0];state.y=p[1];state.angle=p[2];
  }
  restore();

  function move(dx,dy) {
    const nx=state.x+dx, ny=state.y+dy;
    if (!wall(nx,state.y)) state.x=nx;
    if (!wall(state.x,ny)) state.y=ny;
  }
  function changeRoom(n) {
    state.room=n;
    const p=current().start;state.x=p[0];state.y=p[1];state.angle=p[2];
    $("mfRoomLabel").textContent=current().name;
    setMessage("دخلتِ "+current().name,current().thought);
    save();
  }
  function openMap() {
    const rows=rooms.map((r,i)=>`<p><button data-room="${i}" ${i>state.room+1?"disabled":""}>${i+1}. ${r.name}</button></p>`).join("");
    $("mfModalTitle").textContent="خريطة الفندق";
    $("mfModalBody").innerHTML=rows+"<small>بعض المناطق تحتاج مفاتيح وأدلة لفتحها.</small>";
    $("mfModal").style.display="flex";
  }
  function openBag() {
    $("mfModalTitle").textContent="دفتر الأدلة والحقيبة";
    $("mfModalBody").innerHTML="<h3>الأدلة</h3>"+(state.clues.length?state.clues.map(x=>"<p>📌 "+x+"</p>").join(""):"<p>لم تكتشفي أدلة بعد.</p>")+"<h3>الأشياء</h3>"+(state.items.length?state.items.map(x=>"<p>🔑 "+x+"</p>").join(""):"<p>الحقيبة فارغة.</p>");
    $("mfModal").style.display="flex";
  }
  $("mfModalBody").addEventListener("click",e=>{
    const b=e.target.closest("[data-room]");if(!b)return;
    const n=Number(b.dataset.room);
    if(n>state.room)return;
    $("mfModal").style.display="none";changeRoom(n);
  });
  $("mfModalClose").onclick=()=>$("mfModal").style.display="none";
  $("mfMap").onclick=openMap;
  $("mfBag").onclick=openBag;

  function inspect() {
    const obj=nearest;
    if (!obj) {
      const door=current().exit;
      if (door && Math.hypot(state.x-door.x,state.y-door.y)<1.4) {
        if (door.requires && !state.items.includes(door.requires)) return setMessage("الباب مقفول. تحتاجين إلى: "+door.requires,"المحققة: مش هينفع أعدّي قبل ما ألاقي المفتاح المطلوب.");
        if (door.to===5 && !state.items.includes("مفتاح القبو")) return setMessage("باب القبو يحتاج مفتاح القبو. افتحي الصندوق في الغرفة 404 أولًا.");
        changeRoom(door.to);return;
      }
      return setMessage("اقتربي من شيء واضح في المكان ثم اضغطي فحص (E).","المحققة: مفيش حاجة قريبة... خليني أتحرك وأدور.");
    }
    if (obj.puzzle) {
      $("mfModalTitle").textContent="🔐 قفل الصندوق";
      $("mfModalBody").innerHTML='<p>أدخلي الرمز المكوّن من أربعة أرقام.</p><input id="mfCode" maxlength="4" inputmode="numeric" placeholder="••••"><p><small>راجعي القصاصة التي وجدتيها في الفندق.</small></p><button id="mfUnlock">فتح الصندوق</button>';
      $("mfModal").style.display="flex";
      $("mfUnlock").onclick=()=>{
        if($("mfCode").value.trim()!=="0404"){setMessage("الرمز غير صحيح. راجعي الأدلة مرة أخرى.");return;}
        if(!state.items.includes("مفتاح القبو"))state.items.push("مفتاح القبو");
        state.clues.push("محتويات الصندوق السري");
        $("mfModal").style.display="none";save();setMessage("فتح الصندوق! حصلتِ على مفتاح القبو.","المحققة: المفتاح ده أكيد لباب السلالم. قربنا نعرف الحقيقة.");
      };
      return;
    }
    if (obj.clue && !state.clues.includes(obj.clue)) state.clues.push(obj.clue);
    if (obj.item && !state.items.includes(obj.item)) state.items.push(obj.item);
    if (!state.seen.includes(obj.name)) state.seen.push(obj.name);
    save();
    setMessage(obj.text,obj.clue ? "المحققة: "+obj.clue+"... لازم أربط الدليل ده بباقي الأحداث." : "المحققة: محتاجة مفتاح. هدور في مكان تاني.");
  }

  function castRay(angle) {
    const rayX=Math.cos(angle),rayY=Math.sin(angle);
    let mapX=Math.floor(state.x),mapY=Math.floor(state.y);
    const deltaX=Math.abs(1/(rayX||0.00001)),deltaY=Math.abs(1/(rayY||0.00001));
    let stepX,stepY,sideX,sideY;
    if(rayX<0){stepX=-1;sideX=(state.x-mapX)*deltaX}else{stepX=1;sideX=(mapX+1-state.x)*deltaX}
    if(rayY<0){stepY=-1;sideY=(state.y-mapY)*deltaY}else{stepY=1;sideY=(mapY+1-state.y)*deltaY}
    let side=0,hit=0,loops=0;
    while(!hit&&loops++<40){
      if(sideX<sideY){sideX+=deltaX;mapX+=stepX;side=0}
      else{sideY+=deltaY;mapY+=stepY;side=1}
      if(!current().map[mapY]||current().map[mapY][mapX]!=="0")hit=1;
    }
    const dist=Math.max(.001,side===0?sideX-deltaX:sideY-deltaY);
    return {dist,side,wallX:side===0?state.y+dist*rayY:state.x+dist*rayX};
  }

  function render(now) {
    if(!running)return;
    const dt=Math.min(.05,(now-last)/1000||0);last=now;
    const moveSpeed=2.5*dt,turnSpeed=2.0*dt;
    if(keys.has("ArrowLeft")||keys.has("q"))state.angle-=turnSpeed;
    if(keys.has("ArrowRight")||keys.has("e"))state.angle+=turnSpeed;
    let f=0,s=0;
    if(keys.has("w")||keys.has("arrowup")||keys.has("forward"))f+=moveSpeed;
    if(keys.has("s")||keys.has("arrowdown")||keys.has("back"))f-=moveSpeed;
    if(keys.has("a"))s-=moveSpeed;
    if(keys.has("d"))s+=moveSpeed;
    if(keys.has("left"))state.angle-=turnSpeed*1.5;
    if(keys.has("right"))state.angle+=turnSpeed*1.5;
    if(f||s)move(Math.cos(state.angle)*f-Math.sin(state.angle)*s,Math.sin(state.angle)*f+Math.cos(state.angle)*s);

    const w=width,h=height,horizon=h*.49;
    const ceiling=ctx.createLinearGradient(0,0,0,horizon);ceiling.addColorStop(0,"#080b14");ceiling.addColorStop(1,"#28232a");
    ctx.fillStyle=ceiling;ctx.fillRect(0,0,w,horizon);
    const floor=ctx.createLinearGradient(0,horizon,0,h);floor.addColorStop(0,"#3a3029");floor.addColorStop(1,"#080a11");
    ctx.fillStyle=floor;ctx.fillRect(0,horizon,w,h-horizon);
    const zBuffer=new Array(Math.ceil(w/2));
    const fov=Math.PI/3;
    for(let x=0;x<w;x+=2){
      const cam=(2*x/w-1)*Math.tan(fov/2);
      const rayAngle=state.angle+Math.atan(cam);
      const hit=castRay(rayAngle);
      const corrected=hit.dist*Math.cos(rayAngle-state.angle);
      const wallH=Math.min(h*1.6,h/(corrected||.001));
      const top=horizon-wallH/2;
      const stripe=Math.floor(hit.wallX*10)%2;
      let shade=Math.max(24,155-corrected*28-(hit.side?30:0));
      ctx.fillStyle=`rgb(${shade+8},${shade},${shade-8})`;
      ctx.fillRect(x,top,2,wallH);
      ctx.fillStyle=stripe?"#ffffff09":"#00000012";ctx.fillRect(x,top,2,wallH);
      zBuffer[x>>1]=corrected;
      ctx.fillStyle="#000000";ctx.fillRect(x,top+wallH,2,Math.max(0,h-top-wallH));
    }
    const sprites=current().objects.map(o=>({o,dist:Math.hypot(o.x-state.x,o.y-state.y)})).sort((a,b)=>b.dist-a.dist);
    nearest=null;let best=1.45;
    for(const item of sprites){
      const o=item.o,dx=o.x-state.x,dy=o.y-state.y;
      let rel=Math.atan2(dy,dx)-state.angle;while(rel<-Math.PI)rel+=Math.PI*2;while(rel>Math.PI)rel-=Math.PI*2;
      if(Math.abs(rel)>fov*.75)continue;
      const dist=item.dist*Math.cos(rel);if(dist<.25)continue;
      const sx=w/2+(Math.tan(rel)/Math.tan(fov/2))*(w/2);
      const size=Math.min(h*.65,h/(dist*.95));
      const sy=horizon+size*.15;
      const col=Math.floor(sx/2);
      if(col>=0&&col<zBuffer.length&&dist<zBuffer[col]){
        ctx.font=`${Math.max(22,Math.min(70,size*.55))}px serif`;
        ctx.textAlign="center";ctx.shadowColor="#000";ctx.shadowBlur=12;
        ctx.fillText(o.icon,sx,sy);ctx.shadowBlur=0;
        if(dist<best){best=dist;nearest=o;}
      }
    }
    const door=current().exit;
    if(door){
      const d=Math.hypot(door.x-state.x,door.y-state.y);
      if(d<1.45){nearest=null;ctx.fillStyle="#f4d18c";ctx.font="bold 14px Arial";ctx.textAlign="center";ctx.fillText("اضغطي E لفتح "+door.label,w/2,h*.72);}
    }
    $("mfThought").textContent=state.thought;
    $("mfMessage").textContent=state.message;
    $("mfRoomLabel").textContent=current().name;
    frame=requestAnimationFrame(render);
  }

  function start() {
    root.style.display="block";running=true;last=performance.now();
    $("mfRoomLabel").textContent=current().name;
    setMessage("استخدمي WASD أو أزرار الحركة. اقتربي من الأشياء واضغطي فحص.","المحققة: أنا جوه الفندق دلوقتي... لازم أفتش كل ركن.");
    frame=requestAnimationFrame(render);
  }
  function stop(){running=false;cancelAnimationFrame(frame);root.style.display="none";keys.clear();}
  $("mfWalkExit").onclick=stop;
  $("mfInspect").onclick=inspect;
  document.addEventListener("keydown",e=>{
    if(!running)return;
    const k=e.key.toLowerCase();
    if(["arrowup","arrowdown","arrowleft","arrowright"," "].includes(k))e.preventDefault();
    if(k==="e"&&!e.repeat){inspect();return}
    keys.add(k);
  });
  document.addEventListener("keyup",e=>keys.delete(e.key.toLowerCase()));
  root.querySelectorAll("[data-key]").forEach(b=>{
    const k=b.dataset.key;
    b.addEventListener("pointerdown",e=>{e.preventDefault();keys.add(k);b.setPointerCapture(e.pointerId)});
    ["pointerup","pointercancel","lostpointercapture"].forEach(ev=>b.addEventListener(ev,()=>keys.delete(k)));
  });
  canvas.addEventListener("pointerdown",e=>{dragging=true;lastTouchX=e.clientX;canvas.setPointerCapture(e.pointerId)});
  canvas.addEventListener("pointermove",e=>{if(!dragging)return;const dx=e.clientX-lastTouchX;lastTouchX=e.clientX;state.angle+=dx*.006});
  canvas.addEventListener("pointerup",()=>dragging=false);
  canvas.addEventListener("pointercancel",()=>dragging=false);

  // Launch button is injected into the existing home screen without replacing its content.
function addLaunchButton(){
  const host = document.querySelector("#hub .hero > div");
  if (!host || document.getElementById("mfHotelWalkLaunch")) return;

  const b = document.createElement("button");
  b.id = "mfHotelWalkLaunch";
  b.type = "button";
  b.textContent = "🏨 ادخلي الفندق 404 — استكشاف حر";

  b.style.cssText = `
    display:block;
    margin:18px 0;
    padding:14px 20px;
    width:100%;
    border:1px solid #d2a25e;
    border-radius:12px;
    background:linear-gradient(135deg,#49331f,#17131a);
    color:#ffe2ad;
    font-weight:800;
    cursor:pointer;
  `;
   document.head.appendChild(style);

  b.addEventListener("click", start);
  host.appendChild(b);
}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",addLaunchButton);else addLaunchButton();
  setTimeout(addLaunchButton,500);
})();
  
