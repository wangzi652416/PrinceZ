/* All values here are fictional, local-only interaction test inputs.
   No sensor, location, account, analytics or network workout integration. */
(()=>{const pad=n=>String(Math.floor(n)).padStart(2,'0'),duration=(s,full=true)=>{s=Math.max(0,Math.floor(s));return(full?pad(s/3600)+':':'')+pad(s%3600/60)+':'+pad(s%60)},pace=s=>pad(s/60)+'′'+pad(s%60)+'″';
const today=new Date(),dateAt=n=>{const d=new Date(today.getFullYear(),today.getMonth(),today.getDate()-n);return {day:String(d.getDate()),month:d.getMonth()+1,label:(d.getMonth()+1)+'月'+d.getDate()+'日'}};
const seed=[
 [2.51,1080,141,144,164,6,160,0],
 [2.52,1065,142,146,163,8,158,1],
 [2.53,1142,142,142,165,5,156,2],
 [2.52,1093,142,145,163,7,160,3],
 [2.53,1068,143,148,166,11,168,4],
 [2.51,1174,141,141,161,8,151,5],
 [2.52,1002,142,139,160,4,145,6]];
function make(x,i){const [km,secs,kcal,hr,cad,elev,power,days]=x;return {id:i,km,secs,total:secs,kcal,hr,cad,elev,power,load:Math.round(secs/60*hr/95),stride:+(km*1000/(secs/60*cad)).toFixed(2),pace:Math.round(secs/km),...dateAt(days)}}
let records=seed.map(make),active=0,session=null;try{const saved=JSON.parse(sessionStorage.getItem("xixi-fictional-run-v2")||"null");if(saved?.fromSession&&saved.label===dateAt(0).label&&Number.isFinite(saved.secs)&&saved.secs>=960&&saved.secs<=1199&&[2.51,2.52,2.53].includes(saved.km))records[0]=saved;}catch(_){}const total=()=>records.reduce((a,r)=>({km:a.km+r.km,secs:a.secs+r.secs,kcal:a.kcal+r.kcal}),{km:0,secs:0,kcal:0});
const begin=()=>{session={start:performance.now(),segment:performance.now(),acc:0,paused:false,finished:false}};
const snapshot=()=>{if(!session)begin();const e=session.acc+(session.paused||session.finished?0:(performance.now()-session.segment)/1000),secs=Math.min(1199,1080+Math.floor(e)),wall=secs,km=Math.min(2.53,Math.max(2.51,Math.round((2.51+(secs-1080)/430)*100)/100));return {id:0,km,secs,total:wall,kcal:Math.round(km*56.25),hr:144+Math.round(3*Math.sin(e/17)),cad:164,elev:6,power:160,load:Math.round(secs/60*144/95),stride:+(km*1000/(secs/60*164)).toFixed(2),pace:Math.round(secs/km),...dateAt(0)}};
const pause=()=>{if(!session||session.paused)return;session.acc+=(performance.now()-session.segment)/1000;session.paused=true},resume=()=>{if(!session||!session.paused||session.finished)return;session.segment=performance.now();session.paused=false};
const finish=()=>{if(!session)begin();pause();const r=snapshot();session.finished=true;r.fromSession=true;records[0]=r;active=0;try{sessionStorage.setItem("xixi-fictional-run-v2",JSON.stringify(r))}catch(_){}return r};
window.XixiScenario={duration,pace,dateAt,today,records:()=>records,current:()=>records[active],get:i=>records[i]||records[0],select:i=>active=Number(i)||0,total,begin,snapshot,pause,resume,finish,km:r=>r.km.toFixed(2),user:'喜喜跑者'};
})();
