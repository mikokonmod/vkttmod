const e=new Map,t=[],o=40;let n=!1;
const PERF_LS_KEY="mod:thien_dao_thanh_nhan:perf_enabled";
try{
  if(typeof globalThis.__tdPerfEnabled==="undefined"&&typeof localStorage!=="undefined"){
    globalThis.__tdPerfEnabled=localStorage.getItem(PERF_LS_KEY)==="1";
  }
}catch{}
const _isEnabled=()=>globalThis.__tdPerfEnabled===!0;
export function isPerfMonitorEnabled(){return _isEnabled();}
export function setPerfMonitorEnabled(on){
  const v=Boolean(on);
  globalThis.__tdPerfEnabled=v;
  try{if(typeof localStorage!=="undefined")localStorage.setItem(PERF_LS_KEY,v?"1":"0");}catch{}
  if(!v)resetPerfStats();
  return v;
}
function r(n,r){
  if(!_isEnabled()||!Number.isFinite(r)||r<0)return;
  let a=e.get(n);
  a||(a={name:n,calls:0,totalMs:0,maxMs:0,slowCount:0,lastMs:0},e.set(n,a)),
  a.calls+=1,a.totalMs+=r,a.lastMs=r,
  r>a.maxMs&&(a.maxMs=r),
  r>=16&&(a.slowCount+=1,t.push({name:n,ms:Math.round(100*r)/100,at:(new Date).toLocaleTimeString()}),t.length>o&&t.shift())
}
export function wrapTimed(e,t){
  if("function"!=typeof t||!_isEnabled())return t;
  if(t.__tdTimed)return t;
  const o=function(...o){
    const n="undefined"!=typeof performance?performance.now():Date.now();
    try{return t.apply(this,o)}
    finally{
      const t="undefined"!=typeof performance?performance.now():Date.now();
      r(e,t-n)
    }
  };
  return o.__tdTimed=!0,o
}
function wrapSlowOnly(tag,fn,threshold=40){
  if("function"!=typeof fn||fn.__tdSlowWrapped||!_isEnabled())return fn;
  const w=function(...args){
    const t0="undefined"!=typeof performance?performance.now():Date.now();
    try{return fn.apply(this,args)}
    finally{
      const dt=("undefined"!=typeof performance?performance.now():Date.now())-t0;
      if(dt>=threshold){
        const nm=fn.name?`${tag}:${fn.name}`:tag;
        r(nm,dt)
      }
    }
  };
  w.__tdSlowWrapped=!0;
  return w
}
export function installPerfMonitor(e,a){
  try{globalThis.__tdPerfMonitor={getStats:getPerfReport,reset:resetPerfStats,record:r,wrapTimed:wrapTimed}}catch{}
  if(!_isEnabled())return e;
  let w=e;
  try{
    if(e&&"object"==typeof e){
      w={
        ...e,
        modify:"function"==typeof e.modify?(k,fn)=>e.modify(k,"function"==typeof fn?wrapTimed(`modify:${k}`,fn):fn):e.modify,
        patch:"function"==typeof e.patch?(p,name,factory,opt)=>{
          if("function"!=typeof factory||"matchItemQuery"===name)return e.patch(p,name,factory,opt);
          return e.patch(p,name,(orig)=>{
            const fn=factory(orig);
            return "function"==typeof fn?wrapTimed(`patch:${p}.${name}`,fn):fn
          },opt)
        }:e.patch,
        on:"function"==typeof e.on?(ev,fn)=>e.on(ev,"function"==typeof fn?wrapTimed(`on:${ev}`,fn):fn):e.on,
        addEventHook:"function"==typeof e.addEventHook?(ev,fn)=>e.addEventHook(ev,"function"==typeof fn?wrapTimed(`event:${ev}`,fn):fn):e.addEventHook,
        addAction:"function"==typeof e.addAction?(act,fn)=>e.addAction(act,"function"==typeof fn?wrapTimed(`action:${act}`,fn):fn):e.addAction,
        addTickHook:"function"==typeof e.addTickHook?(fn)=>{
          let tag="tickHook";
          try{const st=String(new Error().stack||"");if(st.includes("ngoai_than_engine"))tag="tickHook:ngoai_than";else if(st.includes("main.js"))tag="tickHook:main"}catch{}
          return e.addTickHook("function"==typeof fn?wrapTimed(tag,fn):fn)
        }:e.addTickHook,
        addEffect:"function"==typeof e.addEffect?(name,fn)=>e.addEffect(name,"function"==typeof fn?wrapTimed(`effect:${name}`,fn):fn):e.addEffect,
        addCondition:"function"==typeof e.addCondition?(name,fn,opt)=>e.addCondition(name,"function"==typeof fn?wrapTimed(`cond:${name}`,fn):fn,opt):e.addCondition,
        addItemGainHook:"function"==typeof e.addItemGainHook?(fn)=>e.addItemGainHook("function"==typeof fn?wrapTimed("itemGainHook",fn):fn):e.addItemGainHook
      }
    }
  }catch{w=e}
  if(!n){
    n=!0;
    try{
      if(a&&"function"==typeof a.on&&!a.on.__tdPerfWrapped){
        const t=a.on.bind(a);
        a.on=function(ev,fn){return t(ev,wrapTimed(`tt.on:${ev}`,fn))},
        a.on.__tdPerfWrapped=!0
      }
    }catch{}
    try{
      if(a&&"function"==typeof a.subscribe&&!a.subscribe.__tdPerfWrapped){
        const t=a.subscribe.bind(a);
        a.subscribe=function(fn){return t(wrapTimed("tt.subscribe",fn))},
        a.subscribe.__tdPerfWrapped=!0
      }
    }catch{}
    try{
      if("undefined"!=typeof window){
        const oTO=window.setTimeout;
        if("function"==typeof oTO&&!oTO.__tdPerf){
          window.setTimeout=function(fn,ms,...rest){
            return "function"==typeof fn?oTO.call(this,wrapSlowOnly("timer",fn,40),ms,...rest):oTO.call(this,fn,ms,...rest)
          };
          window.setTimeout.__tdPerf=!0
        }
        const oSI=window.setInterval;
        if("function"==typeof oSI&&!oSI.__tdPerf){
          window.setInterval=function(fn,ms,...rest){
            return "function"==typeof fn?oSI.call(this,wrapSlowOnly("interval",fn,40),ms,...rest):oSI.call(this,fn,ms,...rest)
          };
          window.setInterval.__tdPerf=!0
        }
        const oRAF=window.requestAnimationFrame;
        if("function"==typeof oRAF&&!oRAF.__tdPerf){
          window.requestAnimationFrame=function(fn){
            return "function"==typeof fn?oRAF.call(this,wrapSlowOnly("raf",fn,40)):oRAF.call(this,fn)
          };
          window.requestAnimationFrame.__tdPerf=!0
        }
      }
    }catch{}
    try{
      if("undefined"!=typeof globalThis&&"function"==typeof globalThis.MutationObserver&&!globalThis.MutationObserver.__tdPerf){
        const OrigMO=globalThis.MutationObserver;
        const WrappedMO=function(cb){return new OrigMO("function"==typeof cb?wrapSlowOnly("mut",cb,40):cb)};
        WrappedMO.prototype=OrigMO.prototype;
        WrappedMO.__tdPerf=!0;
        globalThis.MutationObserver=WrappedMO
      }
    }catch{}
    try{
      if("undefined"!=typeof EventTarget&&EventTarget.prototype&&"function"==typeof EventTarget.prototype.addEventListener&&!EventTarget.prototype.addEventListener.__tdPerf){
        const oAdd=EventTarget.prototype.addEventListener,oRem=EventTarget.prototype.removeEventListener;
        const evTypes=new Set(["click","pointerup","pointerdown","keydown","change","input","message"]);
        const fnMap=new WeakMap;
        EventTarget.prototype.addEventListener=function(type,fn,opts){
          if("function"==typeof fn&&evTypes.has(type)){
            let m=fnMap.get(fn);
            if(!m){m=new Map;fnMap.set(fn,m)}
            let w=m.get(type);
            if(!w){w=wrapSlowOnly(`evt:${type}`,fn,40);m.set(type,w)}
            return oAdd.call(this,type,w,opts)
          }
          return oAdd.call(this,type,fn,opts)
        };
        EventTarget.prototype.addEventListener.__tdPerf=!0;
        if("function"==typeof oRem){
          EventTarget.prototype.removeEventListener=function(type,fn,opts){
            if("function"==typeof fn&&evTypes.has(type)){
              const w=fnMap.get(fn)?.get(type);
              if(w)return oRem.call(this,type,w,opts)
            }
            return oRem.call(this,type,fn,opts)
          }
        }
      }
    }catch{}
    try{
      if("undefined"!=typeof MessagePort&&MessagePort.prototype){
        const desc=Object.getOwnPropertyDescriptor(MessagePort.prototype,"onmessage");
        if(desc&&desc.configurable&&"function"==typeof desc.set&&!desc.set.__tdPerf){
          const origSet=desc.set,origGet=desc.get;
          const newSet=function(fn){return origSet.call(this,"function"==typeof fn?wrapSlowOnly("evt:msgport",fn,40):fn)};
          newSet.__tdPerf=!0;
          Object.defineProperty(MessagePort.prototype,"onmessage",{configurable:!0,enumerable:desc.enumerable,get:origGet,set:newSet})
        }
      }
    }catch{}
    try{
      if("undefined"!=typeof PerformanceObserver&&PerformanceObserver.supportedEntryTypes?.includes?.("longtask")){
        const po=new PerformanceObserver((list)=>{
          for(const entry of list.getEntries())if(entry.duration>=50)r("browser:longtask",entry.duration)
        });
        po.observe({entryTypes:["longtask"]})
      }
    }catch{}
    try{
      let last=(typeof performance!=="undefined"?performance.now():Date.now());
      setInterval(()=>{
        const now=(typeof performance!=="undefined"?performance.now():Date.now());
        if(typeof document==="undefined"||!document.hidden){
          const drift=now-last-2000;
          if(drift>=80)r("loop:stall",drift)
        }
        last=now
      },2000)
    }catch{}
  }
  return w
}
export function resetPerfStats(){e.clear(),t.length=0}
export function getPerfReport(){
  return{
    rows:[...e.values()].map((e=>({...e,avgMs:e.calls?e.totalMs/e.calls:0}))).sort(((e,t)=>t.totalMs-e.totalMs)),
    recentSlow:[...t].reverse(),
    domNodes:"undefined"!=typeof document?document.querySelectorAll("*").length:0,
    memMb:"undefined"!=typeof performance&&performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576):null
  }
}
export function formatPerfReportText(){
  const e=getPerfReport();
  let saveLine="";
  try{
    if("undefined"!=typeof localStorage){
      const kb=k=>{const v=localStorage.getItem(k);return v?(v.length/1024).toFixed(1)+"KB":"0KB"};
      saveLine=`Save size: run ${kb("tu-tien:run")} | meta ${kb("tu-tien:meta")} | banthe ${kb("mod:thien_dao_thanh_nhan:banthe_save")}`
    }
  }catch{}
  const t=["=== BÁO CÁO HIỆU NĂNG MOD THIÊN ĐẠO THÁNH NHÂN ===",`Thời điểm: ${(new Date).toLocaleString()}`,`DOM nodes: ${e.domNodes}${null!==e.memMb?` | JS Heap: ${e.memMb} MB`:""}`,...(saveLine?[saveLine]:[]),"","Top hàm/hook tốn thời gian nhất:"];
  if(e.rows.length)for(const o of e.rows.slice(0,15))t.push(`- ${o.name}: tổng ${o.totalMs.toFixed(1)}ms | ${o.calls} lần | tb ${o.avgMs.toFixed(2)}ms | max ${o.maxMs.toFixed(1)}ms | chậm(>=16ms): ${o.slowCount}`);
  else t.push(_isEnabled()?"  (Đang bật đo hiệu năng — chưa ghi nhận hook/lệnh chậm. Nếu vừa bật, hãy tải lại game để gắn đủ bộ đo.)":"  (Đang tắt đo hiệu năng để giảm lag. Bấm nút Bật đo hiệu năng bên dưới rồi tải lại game nếu muốn đo.)");
  if(e.recentSlow.length){
    t.push("","Các lần giật/chậm gần nhất (>=16ms):");
    for(const o of e.recentSlow.slice(0,12))t.push(`- [${o.at}] ${o.name}: ${o.ms}ms`)
  }
  return t.join("\n")
}
