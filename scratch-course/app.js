{
/* ---------- 課程資料：改講義只要改 lessons/*.md，改順序或新增課在這裡 ---------- */
const STATIONS = [
  { id:'s0', name:'出發準備', color:'#e07400', when:'12/21 起，第 1 週',
    intro:'先搞懂比賽怎麼比、網站怎麼用，再做一次診斷，知道自己從哪裡開始。',
    lessons:[
      ['howto','怎麼用這個網站自學',15],
      ['rules','認識市賽：規則、評分、時程',20],
      ['check','自我診斷：我現在在哪裡',60],
    ]},
  { id:'s1', name:'基本功', color:'#3d7fe0', when:'12/21–1/17，每週 4–5 張',
    intro:'15 張技巧卡，是所有比賽題目的零件。每張的驗收標準都是：不看講義，15 分鐘內從空白專案做出來。',
    lessons:[
      ['c01','技巧卡 1　場景管理與廣播',40],
      ['c02','技巧卡 2　會回應的按鈕',30],
      ['c03','技巧卡 3　變數與清單基本功',40],
      ['c04','技巧卡 4　隨機不重複（洗牌）',40],
      ['c05','技巧卡 5　有條件的隨機配置',50],
      ['c06','技巧卡 6　輸入與防呆',40],
      ['c07','技巧卡 7　把計算過程顯示出來',30],
      ['c08','技巧卡 8　分身大量生成',40],
      ['c09','技巧卡 9　遊戲三件套：分數、計時、生命',40],
      ['c10','技巧卡 10　移動、碰撞與射擊',50],
      ['c11','技巧卡 11　自訂積木',40],
      ['c12','技巧卡 12　排序與找最大最小',50],
      ['c13','技巧卡 13　畫筆：格線、圖表、路徑',40],
      ['c14','技巧卡 14　動畫包裝',50],
      ['c15','技巧卡 15　三分鐘手繪素材',30],
    ]},
  { id:'s2', name:'照規格做', color:'#8a55f0', when:'寒假第 1–2 週',
    intro:'用 112、113 年市賽的 10 張命題單，練「照規格精準實作」和速度。每題限時 50 分鐘，用配分表自己打分。',
    lessons:[
      ['spec','命題單練習法',20],
      ['specset','10 題命題單挑戰',500],
    ]},
  { id:'s3', name:'主題拆解', color:'#0b9a72', when:'寒假第 3 週 – 2/24 初賽',
    intro:'決賽題目是一個生活主題加幾個任務。這一站練把題目拆成需求清單、設計玩法、寫說明文件。',
    lessons:[
      ['read','讀題拆需求：15 分鐘拆完一份題目',40],
      ['doc','程式說明文件：穩拿 15 分',40],
      ['play','把主題變成玩法：8 種關卡類型',50],
      ['bank','主題題庫：歷屆與全國賽題目',360],
    ]},
  { id:'s4', name:'萬用骨架', color:'#e84a6a', when:'開學後 – 複賽前',
    intro:'把常用的開始畫面、角色、關卡切換、生命與結算先做成骨架，比賽時只要把題目換成關卡。',
    lessons:[
      ['frame','原始人拼圖骨架：模組與關卡插座',30],
      ['km0','學長 M0　規範底稿',40],
      ['ka1','學長 A1　場景流程',90],
      ['ka2','學長 A2　原始人主角',90],
      ['ka3','學長 A3　地圖與石門',90],
      ['ka4','學長 A4　拼圖收集與破關',90],
      ['ka5','學長 A5　生命、轉場與音效',90],
      ['kl0','國一 L0　最小關卡',50],
      ['kl1','國一 L1　跳躍闖關',90],
      ['kl2','國一 L2　問答挑戰',90],
      ['kl3','國一 L3　收集閃避',90],
      ['kl4','國一 L4　分類配對',90],
      ['kz','兩人 Z　整合與換題演練',180],
    ]},
  { id:'s5', name:'衝特優', color:'#d63b30', when:'2/25 – 決賽',
    intro:'從「做完」走到「得獎」：看懂評審怎麼給分、用 3 小時作戰表模擬、最後加上作品感。',
    lessons:[
      ['judge','評審眼中的特優',30],
      ['battle','3 小時作戰表與計時器',200],
      ['mock','模擬題庫與賽後檢討',600],
      ['final','決賽前一週檢查清單',30],
    ]},
];
const PLAN = [
  { w:'12/21–1/3', s:0, t:'出發準備＋技巧卡 1–5', d:'先診斷，再練場景、按鈕、清單、洗牌、條件配置' },
  { w:'1/4–1/17', s:1, t:'技巧卡 6–15', d:'期末考週可減量，但每週至少交 2 張' },
  { w:'寒假 1–2 週', s:2, t:'照規格做：10 題命題單', d:'每天 1 題、限時 50 分鐘，自己打分' },
  { w:'寒假第 3 週', s:3, t:'主題拆解前兩課＋模擬題 1', d:'讀題拆需求、說明文件；單人做完一份 3 小時模擬' },
  { w:'開學–2/24', s:4, t:'主題題庫＋萬用骨架', d:'2/24 校內初賽' },
  { w:'2/25–3/15', s:5, t:'衝特優：每週一次 3 小時模擬', d:'3/16 上午線上複賽' },
  { w:'3/17–決賽', s:5, t:'衝特優：作品感＋換環境演練', d:'決賽日期待 116 年簡章公告（115 年為 4 月上旬）' },
];

const ALL = STATIONS.flatMap(s => s.lessons.map(([id,t,m]) => ({id,t,m,st:s})));
const byId = Object.fromEntries(ALL.map(l => [l.id,l]));
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- 進度（只存本機） ---------- */
const store = {
  get(k,d){ try{ const v=localStorage.getItem('sbt:'+k); return v?JSON.parse(v):d }catch(e){ return d } },
  set(k,v){ try{ localStorage.setItem('sbt:'+k,JSON.stringify(v)) }catch(e){} },
};
let done = new Set(store.get('done',[]));
const saveDone = () => store.set('done',[...done]);
const stPct = s => Math.round(100*s.lessons.filter(([id])=>done.has(id)).length/s.lessons.length);

/* ---------- 導覽列 ---------- */
function nav(active){
  $('#topnav').innerHTML = [['home','首頁'],...STATIONS.map((s,i)=>[s.lessons[0][0],`第${i}站 ${s.name}`])]
    .map(([h,t])=>`<a href="#${h}" class="${active===h?'on':''}">${t}</a>`).join('');
}

/* ---------- 首頁：關卡地圖 ---------- */
function mapSvg(){
  const W=1100,H=250, pts=[[95,170],[270,90],[450,170],[630,90],[810,170],[975,90]];
  const path = 'M'+pts.map(p=>p.join(' ')).join(' L ') + ' L 1060 160';
  const nodes = STATIONS.map((s,i)=>{
    const [x,y]=pts[i], p=stPct(s), w=150;
    return `<g class="node" tabindex="0" role="link" data-go="${nextIn(s)}" aria-label="第${i}站 ${s.name}，完成 ${p}%">
      <rect x="${x-w/2}" y="${y-34}" width="${w}" height="68" rx="16" fill="${s.color}"/>
      <rect x="${x-w/2}" y="${y+22}" width="${w*p/100}" height="12" rx="6" fill="#fff" opacity=".85"/>
      <text x="${x}" y="${y-8}" text-anchor="middle" fill="#fff" font-size="15">第 ${i} 站</text>
      <text x="${x}" y="${y+14}" text-anchor="middle" fill="#fff" font-size="21">${s.name}</text>
    </g>`;
  }).join('');
  return `<svg class="map" viewBox="0 0 ${W} ${H}" role="img" aria-label="六站學習關卡地圖">
    <path d="${path}" fill="none" stroke="#2a2100" stroke-width="6" stroke-dasharray="2 14" stroke-linecap="round" opacity=".55"/>
    ${nodes}
    <g transform="translate(1062 150)">
      <path d="M-26 -42 h52 v18 a26 26 0 0 1 -52 0 z" fill="#fff"/>
      <path d="M-26 -36 h-14 a14 14 0 0 0 14 22 M26 -36 h14 a14 14 0 0 1 -14 22" fill="none" stroke="#fff" stroke-width="5"/>
      <rect x="-6" y="0" width="12" height="16" fill="#fff"/><rect x="-20" y="16" width="40" height="10" rx="3" fill="#fff"/>
      <text y="52" text-anchor="middle" fill="#2a2100" font-size="17">市賽特優</text>
    </g>
  </svg>`;
}
const nextIn = s => (s.lessons.find(([id])=>!done.has(id))||s.lessons[0])[0];

function planIndex(){
  const d=new Date(), m=d.getMonth()+1, day=d.getDate(), md=m*100+day;
  if (m>=6) return 0;
  if (md<=103) return 0; if (md<=117) return 1; if (md<=131) return 2; if (md<=209) return 3;
  if (md<=224) return 4; if (md<=315) return 5; return 6;
}

function home(){
  nav('home');
  const total=ALL.length, n=ALL.filter(l=>done.has(l.id)).length;
  const next = ALL.find(l=>!done.has(l.id)) || ALL[0];
  const pi = planIndex();
  $('#view').innerHTML = `
  <section class="band hero"><div class="wrap">
    <h1>從第一個積木走到市賽特優</h1>
    <p class="lead">六站、${total} 課。照順序學，每課做完就打勾。每一張技巧卡都要練到不看講義也做得出來，比賽現場沒有網路，只有你自己。</p>
    ${mapSvg()}
    <div class="mapm">${STATIONS.map((s,i)=>`<a href="#${nextIn(s)}" style="background:${s.color}"><small>第 ${i} 站</small>${s.name}<i style="width:${stPct(s)}%"></i></a>`).join('')}<span>→ 市賽特優</span></div>
    <div class="stat">
      <span><b>${n} / ${total}</b>已完成課數</span>
      <span><b>${esc(PLAN[pi].t)}</b>這週該做（${esc(PLAN[pi].w)}）</span>
      <a class="btn" href="#${next.id}" style="background:#2a2100;color:#ffbf00;align-self:center">繼續：${esc(next.t)}</a>
    </div>
  </div></section>

  <section class="band"><div class="wrap">
    <h2 class="sec">每一課都照這四步走</h2>
    <p class="sub">自學最怕「看懂了」就以為「會了」。第三步關掉講義重做，才是真的學會。</p>
    <div class="loop">
      <div><b>1　讀</b><span>先看本課目標和積木圖，弄懂每一塊在做什麼。</span></div>
      <div><b>2　跟做</b><span>開 Scratch，照講義一步一步做出來，可以邊看邊做。</span></div>
      <div><b>3　關掉重做</b><span>關掉講義，開新專案從零再做一次，計時。</span></div>
      <div><b>4　驗收與繳交</b><span>對照驗收清單打勾，存成 sb3 依檔名規則繳交。</span></div>
    </div>
  </div></section>

  <section class="band" style="background:var(--panel)"><div class="wrap">
    <h2 class="sec">進度表：到決賽前的 7 個階段</h2>
    <p class="sub">框起來的是現在這個階段。日期依 116 年校內初賽（2/24）與線上複賽（3/16）排定。</p>
    <div class="sched">${PLAN.map((p,i)=>`<div class="row ${i===pi?'now':''}"><span class="w">${esc(p.w)}</span>
      <a class="b" href="#${STATIONS[p.s].lessons[0][0]}" style="background:${STATIONS[p.s].color};text-decoration:none">${esc(p.t)}<small>${esc(p.d)}</small></a></div>`).join('')}</div>
  </div></section>

  <section class="band"><div class="wrap">
    <h2 class="sec">六站課表</h2>
    <p class="sub">點課名就能開始。完成的課會打綠勾，進度只存在這台電腦的瀏覽器。</p>
    <div class="stations">${STATIONS.map((s,i)=>`
      <div class="st"><h3><span class="tag" style="background:${s.color}">第 ${i} 站</span>${s.name}</h3>
      <p class="when">${s.when}</p>
      <div class="bar"><i style="width:${stPct(s)}%"></i></div>
      <p>${s.intro}</p>
      <ol>${s.lessons.map(([id,t,m])=>`<li class="${done.has(id)?'done':''}"><a href="#${id}"><span class="ck">${done.has(id)?'✓':''}</span><span>${t}</span><span class="m">${m>=120?Math.round(m/60)+' 小時':m+' 分'}</span></a></li>`).join('')}</ol></div>`).join('')}
    </div>
  </div></section>`;
  document.querySelectorAll('.map .node').forEach(g=>{
    const go=()=>location.hash=g.dataset.go;
    g.addEventListener('click',go);
    g.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); go(); } });
  });
  window.scrollTo(0,0);
}

/* ---------- 講義頁 ---------- */
const cache = {};
async function loadMd(id){
  if (cache[id]) return cache[id];
  const r = await fetch('lessons/'+id+'.md');
  if (!r.ok) throw new Error(r.status);
  return cache[id] = await r.text();
}

marked.use({ renderer:{
  code(code, lang){
    const src = typeof code==='object' ? code.text : code;
    const lg = typeof code==='object' ? code.lang : lang;
    if (lg==='blocks') return `<div class="blocks" data-code="${esc(src)}"></div>`;
    return false;
  }
}});

function renderBlocks(root){
  root.querySelectorAll('.blocks[data-code]').forEach(el=>{
    try{
      const doc = scratchblocks.parse(el.dataset.code,{languages:['en']});
      doc.translate(scratchblocks.allLanguages.zh_tw);
      const svg = scratchblocks.render(doc,{style:'scratch3',scale:0.78});
      el.innerHTML=''; el.appendChild(svg);
    }catch(e){ el.textContent = el.dataset.code; }
  });
}

function callouts(root){
  root.querySelectorAll('blockquote').forEach(bq=>{
    const p=bq.querySelector('p'); if(!p) return;
    const m=p.innerHTML.match(/^\[!(\w+)\]\s*([^\n<]*)/); if(!m) return;
    const kind={tip:'tip',goal:'goal',warn:'warn',note:'goal'}[m[1].toLowerCase()]; if(!kind) return;
    const div=document.createElement('div'); div.className=kind;
    p.innerHTML = (m[2]?`<b>${m[2]}</b>`:'') + p.innerHTML.slice(m[0].length).replace(/^\s*(<br>)?/,'').trim().replace(/\n/g,'<br>');
    div.innerHTML=bq.innerHTML; bq.replaceWith(div);
  });
}

function tasks(root,id){
  const saved = store.get('chk:'+id,{});
  root.querySelectorAll('li input[type=checkbox]').forEach((cb,i)=>{
    cb.disabled=false; cb.id=`chk-${id}-${i}`; cb.checked=!!saved[i];
    cb.closest('li').classList.add('task-list-item');
    cb.closest('ul')?.classList.add('contains-task-list');
    cb.addEventListener('change',()=>{ saved[i]=cb.checked; store.set('chk:'+id,saved); });
  });
}

async function lesson(id){
  const L = byId[id]; const s=L.st, si=STATIONS.indexOf(s);
  nav(s.lessons[0][0]);
  const i = ALL.indexOf(L), prev=ALL[i-1], next=ALL[i+1];
  $('#view').innerHTML = `
  <section class="band lhead" style="--c:${s.color}"><div class="wrap">
    <div class="crumb"><a href="#home">首頁</a>　/　第 ${si} 站 ${s.name}</div>
    <h1>${esc(L.t)}</h1>
    <div class="meta"><span>預估 ${L.m>=120?Math.round(L.m/60)+' 小時':L.m+' 分鐘'}</span><span>本站第 ${s.lessons.findIndex(x=>x[0]===id)+1} / ${s.lessons.length} 課</span></div>
  </div></section>
  <section class="band"><div class="lesson">
    <article class="doc" id="doc"><p>講義載入中…</p></article>
    <aside class="side">
      <div class="box"><h4>第 ${si} 站 ${s.name}</h4><ul>${s.lessons.map(([lid,t])=>`<li class="${lid===id?'on':''} ${done.has(lid)?'dn':''}"><a href="#${lid}">${t.replace(/^技巧卡 /,'')}</a></li>`).join('')}</ul></div>
      <button id="donebtn" class="${done.has(id)?'done':''}">${done.has(id)?'已完成，取消打勾':'這課我會了，打勾'}</button>
    </aside>
  </div></section>`;
  window.scrollTo(0,0);
  const art=$('#doc');
  try{
    art.innerHTML = marked.parse(await loadMd(id));
  }catch(e){
    art.innerHTML = '<p>講義載不進來。如果你是直接用檔案總管打開 index.html，請改用老師給的網址開啟。</p>'; return;
  }
  art.querySelectorAll('table').forEach(t=>{ const w=document.createElement('div'); w.className='tw'; t.before(w); w.appendChild(t); });
  callouts(art); renderBlocks(art); tasks(art,id); widgets(art); fileLinks(art);
  art.insertAdjacentHTML('beforeend',`<div class="pager">
    ${prev?`<a class="btn ghost" href="#${prev.id}">← ${esc(prev.t)}</a>`:'<span></span>'}
    ${next?`<a class="btn" href="#${next.id}">下一課：${esc(next.t)} →</a>`:'<a class="btn" href="#home">回首頁</a>'}
  </div>`);
  $('#donebtn').addEventListener('click',()=>{
    done.has(id)?done.delete(id):done.add(id); saveDone();
    const b=$('#donebtn'); b.className=done.has(id)?'done':''; b.textContent=done.has(id)?'已完成，取消打勾':'這課我會了，打勾';
    document.querySelectorAll('.side li').forEach((li,k)=>li.classList.toggle('dn',done.has(s.lessons[k][0])));
  });
}

/* 任務卡裡寫到的 sb3 檔名自動變成下載連結 */
const SKEL = {"00_底稿_M0規範.sb3": "M0_base.sb3", "A1_場景流程_完成.sb3": "A1_done.sb3", "A2_原始人_完成.sb3": "A2_done.sb3", "A3_地圖石門_半成品.sb3": "A3_starter.sb3", "A3_地圖石門_完成.sb3": "A3_done.sb3", "A4_拼圖收集_半成品.sb3": "A4_starter.sb3", "A4_拼圖收集_完成.sb3": "A4_done.sb3", "A5_生命轉場_完成.sb3": "A5_done.sb3", "L0_最小關卡_完成.sb3": "L0_done.sb3", "L1_跳躍闖關_半成品.sb3": "L1_starter.sb3", "L1_跳躍闖關_完成.sb3": "L1_done.sb3", "L2_問答挑戰_半成品.sb3": "L2_starter.sb3", "L2_問答挑戰_完成.sb3": "L2_done.sb3", "L3_收集閃避_完成.sb3": "L3_done.sb3", "L4_分類配對_完成.sb3": "L4_done.sb3", "Z_原始人拼圖大冒險_完整版.sb3": "Z_full.sb3"};
function fileLinks(root){
  root.querySelectorAll('code').forEach(c=>{
    const n=c.textContent.trim();
    if (c.closest('a,pre') || !SKEL[n]) return;
    const a=document.createElement('a'); a.href='files/skeleton/'+SKEL[n]; a.download=n; a.title='下載 '+n;
    c.replaceWith(a); a.appendChild(c);
  });
}

/* ---------- 3 小時作戰計時器 ---------- */
const PHASES = [
  [15,'讀題拆需求','兩人一起讀題，每一句拆成編號需求清單','#e07400'],
  [15,'說明文件 v1','需求、角色、變數、廣播、流程圖草稿','#0b9a72'],
  [15,'搭骨架','場景、角色、廣播、變數全部先建好','#8a55f0'],
  [75,'每個任務做最小可評分版','全部任務都能動，再加料','#3d7fe0'],
  [15,'保底上傳','先交一版能跑的作品','#d63b30'],
  [20,'加料','開場、操作說明、音效、動畫回饋、結束畫面','#e84a6a'],
  [15,'說明文件定稿','逐項對照程式是否一致','#0b9a72'],
  [10,'最後檢查上傳','從頭測一遍、CC 圖示、無姓名學校','#2a2100'],
];
function timerWidget(el){
  let scale=1, start=null, paused=0, pauseAt=null, tick=null;
  const st = store.get('timer',null);
  if (st){ scale=st.scale; start=st.start; paused=st.paused||0; pauseAt=st.pauseAt; }
  el.innerHTML = `<div class="timer">
    <div class="clock" id="tclock">3:00:00</div>
    <div class="now" id="tnow">按「開始」進入比賽模式</div><div class="next" id="tnext"></div>
    <div class="ctl">
      <button id="tgo">開始</button><button id="tpause" class="ghost">暫停</button><button id="treset" class="ghost">重設</button>
      <label for="tscale" style="align-self:center;font-weight:700">長度</label>
      <select id="tscale"><option value="1">3 小時（正式）</option><option value="0.6667">2 小時（精簡）</option><option value="0.5">1.5 小時（午休兩次）</option></select>
    </div>
    <div class="phases" id="tph"></div></div>`;
  const sel=el.querySelector('#tscale'); sel.value=String(scale);
  const save=()=>store.set('timer',{scale,start,paused,pauseAt});
  const total=()=>PHASES.reduce((a,p)=>a+p[0],0)*60*scale;
  function draw(){
    const T=total(), now=Date.now();
    const el_ = start? ((pauseAt||now)-start-paused)/1000 : 0;
    const left=Math.max(0,T-el_);
    const h=Math.floor(left/3600), m=Math.floor(left%3600/60), s=Math.floor(left%60);
    el.querySelector('#tclock').textContent=`${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    let acc=0, cur=-1;
    PHASES.forEach((p,i)=>{ const d=p[0]*60*scale; if(start && el_>=acc && el_<acc+d) cur=i; acc+=d; });
    if (start && el_>=T) cur=PHASES.length;
    el.querySelector('#tph').innerHTML = PHASES.map((p,i)=>`<div style="flex:${p[0]};background:${p[3]}" class="${i<cur?'past':''} ${i===cur?'cur':''}" title="${p[1]}">${p[1]}</div>`).join('');
    if (!start){ el.querySelector('#tnow').textContent='按「開始」進入比賽模式'; el.querySelector('#tnext').textContent='每個階段的時間會依長度等比例縮放'; return; }
    if (cur>=PHASES.length){ el.querySelector('#tnow').textContent='時間到，停手！'; el.querySelector('#tnext').textContent='去寫檢討表'; return; }
    let a=0; for(let i=0;i<cur;i++) a+=PHASES[i][0]*60*scale;
    const rem=Math.ceil((a+PHASES[cur][0]*60*scale-el_)/60);
    el.querySelector('#tnow').textContent=`現在：${PHASES[cur][1]}（還有 ${rem} 分）`;
    el.querySelector('#tnext').textContent= PHASES[cur][2] + (PHASES[cur+1]?`　下一步：${PHASES[cur+1][1]}`:'');
  }
  el.querySelector('#tgo').onclick=()=>{ if(!start){start=Date.now();paused=0;pauseAt=null} else if(pauseAt){paused+=Date.now()-pauseAt;pauseAt=null} save(); draw(); };
  el.querySelector('#tpause').onclick=()=>{ if(start&&!pauseAt){pauseAt=Date.now();save();draw()} };
  el.querySelector('#treset').onclick=()=>{ start=null;paused=0;pauseAt=null;save();draw(); };
  sel.onchange=()=>{ scale=+sel.value; save(); draw(); };
  draw(); tick=setInterval(()=>{ if(!document.body.contains(el)) clearInterval(tick); else draw(); },1000);
}
function widgets(root){
  root.querySelectorAll('[data-widget=timer]').forEach(timerWidget);
}

/* ---------- 路由 ---------- */
function route(){
  const h = location.hash.slice(1);
  if (byId[h]) lesson(h); else home();
}
addEventListener('hashchange',route);
route();
}
