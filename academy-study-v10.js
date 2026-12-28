
/* Foreground study-time accounting. Milliseconds, grouped by local date and discipline. */
const STUDY_IDLE_MS=5*60*1000, STUDY_HEARTBEAT_MS=5000;
function cleanStudyTime(x){
 const out={};if(!x||typeof x!=="object")return out;
 for(const [date,values] of Object.entries(x)){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!values||typeof values!=="object")continue;
  const day={};for(const [id,ms] of Object.entries(values))if(SUBJECTS.some(s=>s.id===id)&&Number.isFinite(ms)&&ms>0)day[id]=Math.min(ms,86400000);
  if(Object.keys(day).length)out[date]=day;
 }return out
}
function studySubject(){if($("#settings-drawer")?.open)return null;
 if(route.page==="lesson"&&(/^(chapter-\d+|practice|test)$/.test(route.step)))return findLesson(route.id)?.subject||null;
 if(route.page==="library"&&/^sheet-\d+$/.test(route.step))return findLesson(route.id)?.subject||null;
 if(route.page==="dictionary"&&dictReturn?.page==="lesson")return findLesson(dictReturn.id)?.subject||null;
 return null
}
function foreground(){return document.visibilityState!=="hidden"&&(!document.hasFocus||document.hasFocus())}
let studyTick=0,studyLastActivity=0,studyCurrent=null,studyVisible=false,studyDate="",studyStarted=false;
function studyNow(){return typeof performance!=="undefined"?performance.now():Date.now()}
function flushStudy(now=studyNow()){
 if(!studyStarted)return;
 const elapsed=Math.max(0,Math.min(now-studyTick,15000)),eligible=Math.max(0,Math.min(elapsed,studyLastActivity+STUDY_IDLE_MS-studyTick));
 if(studyCurrent&&studyVisible&&eligible>0){
  const currentDate=localDate(new Date()),add=(date,ms)=>{if(ms<=0)return;const day=state.studyTime[date]??(state.studyTime[date]={});day[studyCurrent]=(day[studyCurrent]||0)+ms};
  if(currentDate!==studyDate){const d=new Date(),midnight=new Date(d.getFullYear(),d.getMonth(),d.getDate()),after=Math.max(0,Math.min(eligible,d-midnight));add(studyDate,eligible-after);add(currentDate,after)}else add(studyDate,eligible);
  save();
 }
 studyTick=now;studyDate=localDate(new Date())
}
function syncStudy(active=false){
 const now=studyNow();flushStudy(now);studyCurrent=studySubject();studyVisible=foreground();
 if(active)studyLastActivity=now;
}
function startStudyTracking(){
 studyStarted=true;studyTick=studyLastActivity=studyNow();studyDate=localDate(new Date());studyCurrent=studySubject();studyVisible=foreground();
 for(const event of ["pointerdown","touchstart","keydown","scroll","input"])document.addEventListener(event,()=>syncStudy(true),{passive:true,capture:true});
 document.addEventListener("visibilitychange",()=>{syncStudy(document.visibilityState!=="hidden");if(studyVisible)checkEveningReminder()});
 window.addEventListener?.("blur",()=>syncStudy());window.addEventListener?.("focus",()=>{syncStudy(true);checkEveningReminder()});window.addEventListener?.("pagehide",()=>{flushStudy();studyVisible=false});
 setInterval(()=>syncStudy(),STUDY_HEARTBEAT_MS)
}
function studyTotals(period="all",today=new Date()){
 const start=new Date(today.getFullYear(),today.getMonth(),today.getDate());if(period==="7")start.setDate(start.getDate()-6);else if(period==="30")start.setDate(start.getDate()-29);
 const since=localDate(start),until=localDate(today),totals=Object.fromEntries(SUBJECTS.map(s=>[s.id,0]));
 for(const [date,values] of Object.entries(state.studyTime))if(date<=until&&(period==="all"||date>=since))for(const id of Object.keys(totals))totals[id]+=values[id]||0;
 return totals
}
let studyPeriod="all";
function studyDuration(ms){const mins=Math.floor(ms/60000);if(ms>0&&mins===0)return "<1 min";return mins+" min"}
function studyChart(){
 const totals=studyTotals(studyPeriod),max=Math.max(60000,...Object.values(totals)),total=Object.values(totals).reduce((a,b)=>a+b,0);
 return '<div class="study-heading"><div><strong>'+esc(studyDuration(total))+'</strong><span>Actual study time</span></div><div class="study-period" role="group" aria-label="Study time period">'+[["7","7 days"],["30","30 days"],["all","All time"]].map(([id,label])=>'<button class="'+(studyPeriod===id?"active":"")+'" aria-pressed="'+(studyPeriod===id)+'" data-action="study-period" data-id="'+id+'">'+label+'</button>').join("")+'</div></div><div class="study-chart" role="group" aria-label="Actual foreground study time by subject">'+SUBJECTS.map(s=>'<div class="study-chart-row"'+colorStyle(s.id)+'><div class="study-label"><span><i class="subject-dot"></i>'+esc(s.name)+'</span><strong>'+esc(studyDuration(totals[s.id]))+'</strong></div><div class="study-track"><i style="width:'+Math.min(100,totals[s.id]/max*100)+'%"></i></div></div>').join("")+'</div><p class="muted study-caption">Time in readings, exercises, tests and study sheets while the app is visible. Pauses after five minutes without interaction. Starts with this update.</p>'
}
/* Static PWA: no background scheduler or push backend. The check is local, at 20:00 or later while open. */
const REMINDER_TEXT="You still have lessons to complete today. Open Personal Academy and finish your daily agenda.";
function reminderPending(date=new Date()){return date.getHours()>=20&&agendaFor(date).today.some(t=>!lessonComplete(t.base))}
function reminderBanner(date=new Date()){
 return state.remindersEnabled&&reminderPending(date)?'<aside class="evening-reminder" role="status"><strong>Daily study reminder</strong><p>'+esc(REMINDER_TEXT)+'</p></aside>':""
}
function reminderSettings(){
 const support=typeof Notification!=="undefined",permission=support?Notification.permission:"unsupported";
 return '<button class="back" data-action="drawer-menu">← Settings</button><p class="muted">At 8:00 PM local time, remind me if today’s agenda is incomplete.</p><label class="language-option"><input type="checkbox" id="reminder-toggle" '+(state.remindersEnabled?"checked":"")+'> Daily reminder</label><p class="muted">In-app reminders work when Personal Academy is open. Device notifications require permission and can only be triggered while the app is running. Closed-app scheduled notifications are not supported by this static site.</p>'+ (support?(permission==="default"?btn("Allow device notifications","reminder-permission","","secondary"):'<p class="muted">'+(permission==="granted"?"Device notifications enabled.":"Permission blocked in device settings.")+'</p>'):'<p class="muted">Device notifications are unavailable in this browser.</p>')
}
async function requestReminderPermission(){
 if(typeof Notification==="undefined")return;
 try{if(Notification.permission==="default")await Notification.requestPermission()}catch{}
 renderDrawer("reminders");checkEveningReminder()
}
async function checkEveningReminder(date=new Date()){
 const el=$("#evening-reminder-slot");if(el)el.innerHTML=reminderBanner(date);
 if(!state.remindersEnabled||!foreground()||!reminderPending(date))return false;
 const day=localDate(date);
 if(state.reminderDate===day)return false;
 state.reminderDate=day;save();
 if(typeof Notification!=="undefined"&&Notification.permission==="granted"){
  try{const reg=await navigator.serviceWorker?.getRegistration();if(reg?.showNotification)await reg.showNotification("Personal Academy",{body:REMINDER_TEXT,tag:"academy-daily-"+day,icon:"./icon-192.png",data:{url:"./"}})}catch{}
 }
 return true
}
