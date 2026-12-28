
/* Personal notebook and stable daily agenda. No external API or personal-data upload. */
const NB_LANG={
en:{overview:"Core explanation",details:"Mechanism and reasoning",case:"Worked application & recall",evidence:"Example from the reading",terms:"Key vocabulary",recall:"Active recall",recallText:"Close the sheet. Explain the central idea in your own words, reconstruct the example or argument, and identify one limitation or common mistake. Reopen to check.",source:"Open original chapter",empty:"Your notebook grows when you mark a chapter as read.",sheet:"Study sheet",derived:"Structured from the completed reading",note:"Add a note",select:"Select a phrase in the text, then tap Add note to selection.",save:"Save note",lookup:"Look up definition",close:"Close",practiceDone:"Mark practice complete",practiceFinished:"Practice completed"},
it:{overview:"Spiegazione centrale",details:"Meccanismo e ragionamento",case:"Applicazione svolta e ripasso",evidence:"Esempio dalla lettura",terms:"Lessico chiave",recall:"Ripasso attivo",recallText:"Chiudi lo schema. Spiega l'idea centrale con parole tue, ricostruisci l'esempio o l'argomento e individua un limite o errore comune. Riapri per controllare.",source:"Apri il capitolo originale",empty:"Il quaderno cresce quando segni un capitolo come letto.",sheet:"Schema didattico",derived:"Strutturato a partire dalla lettura completata",note:"Aggiungi una nota",select:"Seleziona una frase nel testo, poi premi Aggiungi nota alla selezione.",save:"Salva nota",lookup:"Cerca definizione",close:"Chiudi",practiceDone:"Segna esercizio completato",practiceFinished:"Esercizio completato"},
fr:{overview:"Explication centrale",details:"Mécanisme et raisonnement",case:"Application corrigée et révision",evidence:"Exemple de la lecture",terms:"Vocabulaire clé",recall:"Rappel actif",recallText:"Fermez la fiche. Expliquez l'idée centrale avec vos propres mots, reconstruisez l'exemple ou l'argument et identifiez une limite ou erreur fréquente. Rouvrez pour vérifier.",source:"Ouvrir le chapitre original",empty:"Le carnet grandit lorsque vous marquez un chapitre comme lu.",sheet:"Fiche pédagogique",derived:"Structurée à partir de la lecture terminée",note:"Ajouter une note",select:"Sélectionnez une phrase du texte, puis appuyez sur Ajouter une note à la sélection.",save:"Enregistrer la note",lookup:"Chercher la définition",close:"Fermer",practiceDone:"Marquer l'exercice terminé",practiceFinished:"Exercice terminé"}
};
function cleanAnnotations(x){return Array.isArray(x)?x.filter(n=>n&&typeof n.id==="string"&&typeof n.lesson==="string"&&Number.isInteger(n.chapter)&&n.chapter>=0&&typeof n.quote==="string"&&typeof n.text==="string").map(n=>({id:n.id.slice(0,100),lesson:n.lesson,chapter:n.chapter,quote:n.quote.slice(0,1000),text:n.text.slice(0,20000),date:typeof n.date==="string"?n.date:"",locale:["en","it","fr"].includes(n.locale)?n.locale:"en",anchor:typeof n.anchor==="string"?n.anchor.slice(0,80):"",start:Number.isInteger(n.start)&&n.start>=0?n.start:null,end:Number.isInteger(n.end)&&n.end>n.start?n.end:null})).slice(0,3000):[]}
function dayOffset(date){return Math.floor((Date.parse(localDate(date))-Date.parse(state.courseStart))/86400000)}
function dateAt(offset){const d=new Date(state.courseStart+"T12:00:00");d.setDate(d.getDate()+offset);return localDate(d)}

/* Whole-lesson agenda: stable local calendar, chronological per subject, no duplicate assignments. */
const AGENDA_ORDER=["philosophy","statistics","history","math","art","computing","quantum","finance"];
function validAgendaDate(s){return typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(Date.parse(s)).toISOString().slice(0,10)===s}
function cleanAgenda(x){
 if(!x||!validAgendaDate(x.through)||!Array.isArray(x.entries))return null;
 const seen=new Set(),entries=[];
 for(const t of x.entries){
  if(!t||!validAgendaDate(t.date)||t.date>x.through||typeof t.lesson!=="string"||!/^[a-zA-Z0-9_-]{1,90}$/.test(t.lesson)||seen.has(t.lesson))continue;
  seen.add(t.lesson);entries.push({date:t.date,lesson:t.lesson})
 }
 return {through:x.through,entries:entries.sort((a,b)=>a.date.localeCompare(b.date))}
}
function shiftAgendaDate(date,n){return new Date(Date.parse(date)+n*86400000).toISOString().slice(0,10)}
function lessonComplete(l){return !!l&&readingComplete(l)&&rec(l.id).practiceDone===true&&passed(l.id)}
function agendaProgress(l){return readChapters(l).length+Number(rec(l.id).practiceDone===true)+Number(passed(l.id))}
function agendaTotal(l){return chapterCount(l)+2}
function agendaSort(a,b){return a.week-b.week||AGENDA_ORDER.indexOf(a.subject)-AGENDA_ORDER.indexOf(b.subject)||a.id.localeCompare(b.id)}
function migrateAgenda(today,ls){
 const entries=[],seen=new Set(),offset=dayOffset(new Date(today+"T12:00:00")),limit=Math.min(offset-1,Math.max(0,...ls.map(l=>l.week))*7-1);
 // Retain every lesson that had any assigned chapter, exercise or test before today.
 for(let d=0;d<=limit;d++){
  const week=Math.floor(d/7)+1,day=d%7;
  for(const [id,minutes] of WEEK_PLAN[day]){
   const lessons=ls.filter(l=>l.week===week&&l.subject===id),tasks=lessons.flatMap(l=>Array(chapterCount(l)+2).fill(l));
   const total=weeklyMinutes(id),before=WEEK_PLAN.slice(0,day).flat().filter(x=>x[0]===id).reduce((a,x)=>a+x[1],0);
   const from=Math.round(tasks.length*before/total),to=Math.round(tasks.length*(before+minutes)/total);
   for(const l of tasks.slice(from,to))if(!seen.has(l.id)){seen.add(l.id);entries.push({date:dateAt(d),lesson:l.id})}
  }
 }
 return {through:shiftAgendaDate(today,-1),entries}
}
function ensureAgenda(date=new Date(),ls=all()){
 const today=localDate(date);let changed=false;
 if(!state.agenda){state.agenda=migrateAgenda(today,ls);changed=true}
 const a=state.agenda;
 if(a.through>=today){if(changed)save();return a}
 const seen=new Set(a.entries.map(t=>t.lesson)),ordered=ls.slice().sort(agendaSort),byId=new Map(ls.map(l=>[l.id,l]));
 let previous=new Set(a.entries.filter(t=>t.date===a.through).map(t=>byId.get(t.lesson)?.subject));
 for(let d=shiftAgendaDate(a.through,1);d<=today;d=shiftAgendaDate(d,1)){
  const available=ordered.filter(l=>!seen.has(l.id)&&!lessonComplete(l));
  if(!available.length)break;
  // Prioritise the earliest published module. Rotate away from yesterday where possible.
  const earliest=available[0].week,round=available.filter(l=>l.week===earliest);
  const first=round.find(l=>!previous.has(l.subject))||round[0];
  const different=available.filter(l=>l.subject!==first.subject);
  const second=different.find(l=>l.week===earliest&&!previous.has(l.subject))||different.find(l=>l.week===earliest)||different.find(l=>!previous.has(l.subject))||different[0];
  const pair=[first,second].filter(Boolean);
  for(const l of pair){seen.add(l.id);a.entries.push({date:d,lesson:l.id})}
  previous=new Set(pair.map(l=>l.subject));
 }
 // Never backfill days on which the available curriculum was already exhausted.
 a.through=today;save();return a
}
function agendaFor(date=new Date(),ls=all()){
 const today=localDate(date),a=ensureAgenda(date,ls),byId=new Map(ls.map(l=>[l.id,l]));
 const entries=a.entries.map(t=>({...t,base:byId.get(t.lesson)})).filter(t=>t.base);
 return {today:entries.filter(t=>t.date===today),backlog:entries.filter(t=>t.date<today&&!lessonComplete(t.base))}
}
function agendaLessonRow(t,backlog=false){
 const l=t.base,done=lessonComplete(l),n=agendaProgress(l),total=agendaTotal(l),read=readChapters(l).length;
 const status=done?"Completed":n?"In progress":"To do";
 const details=read+"/"+chapterCount(l)+" chapters read · "+(rec(l.id).practiceDone?"Practice ✓":"Practice pending")+" · "+(passed(l.id)?"Test ✓":"Test pending");
 return '<button class="agenda-task agenda-lesson '+(done?"task-done":"")+'" data-action="agenda-lesson" data-id="'+esc(l.id)+'"'+colorStyle(l.subject)+'><span class="task-check" aria-hidden="true">'+(done?"✓":"○")+'</span><span class="task-copy"><span class="kicker">'+esc(subject(l.subject).name)+(backlog?" · "+esc(new Date(t.date+"T12:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})):"")+'</span><strong>'+esc(localized(l).title)+'</strong><span class="muted">'+status+' · '+esc(details)+'</span><span class="agenda-lesson-track" role="progressbar" aria-label="Lesson activities completed" aria-valuenow="'+n+'" aria-valuemax="'+total+'"><i style="width:'+percent(n,total)+'%"></i></span></span><span class="agenda-arrow" aria-hidden="true">→</span></button>'
}
function agendaHTML(ls,date=new Date()){
 const {today,backlog}=agendaFor(date,ls),done=today.filter(t=>lessonComplete(t.base)).length;
 return '<div class="agenda-summary single"><div><strong>'+done+' / '+today.length+'</strong><span class="muted">Lessons completed today</span></div></div>'+
 (today.length?'<div class="agenda-list">'+today.map(t=>agendaLessonRow(t)).join("")+'</div>':'<p class="muted">No new lessons available today. Continue with unfinished lessons below or revisit your notebook.</p>')+
 (today.length&&done===today.length?'<p class="agenda-finished" role="status">✓ Daily programme completed</p>':'')+
 '<section class="section agenda-queue"><div class="sectionhead"><h2>Catch up</h2><span class="muted">'+backlog.length+' unfinished</span></div>'+
 (backlog.length?'<div class="agenda-list">'+backlog.map(t=>agendaLessonRow(t,true)).join("")+'</div>':'<p class="muted">You are all caught up.</p>')+'</section>'
}
let notebookTab="sheets",notebookSubject="",notebookQuery="",annotationContext=null,selectionContext=null,agendaTarget=null;
function notebookLessons(){return [...all(),...STARTER_LESSONS].filter((l,i,a)=>a.findIndex(x=>x.id===l.id)===i)}
function completedSheets(){return notebookLessons().flatMap(l=>readChapters(l).map(i=>({lesson:l,index:i})))}
function sheetKey(l,i){return l.id+":"+i}
function sheetTerms(l,i){
 const body=l.body.split(/\n\s*\n/)[i]||"",hay=normalize(body);
 const candidates=glossary().filter(t=>t.lesson===l.id);
 return candidates.filter(t=>[t.term,...t.aliases].some(v=>{const n=normalize(v);return n.length>=3&&new RegExp("(^|[^\\p{L}\\p{N}])"+n.replace(/[.*+?^$\x7b\x7d()|[\]\\]/g,"\\return n.length>=3&&hay.includes(n)")+"(?=$|[^\\p{L}\\p{N}])","u").test(hay)})).sort((a,b)=>(a.lesson===l.id?0:1)-(b.lesson===l.id?0:1)||b.term.length-a.term.length).slice(0,5)
}
function sentenceList(p,locale){try{if(typeof Intl.Segmenter==="function")return [...new Intl.Segmenter(locale,{granularity:"sentence"}).segment(p)].map(x=>x.segment.trim()).filter(Boolean)}catch{}return p.split(/(?<=[.!?])\s+(?=[A-ZÀ-ÖØ-Þ])/u).map(x=>x.trim()).filter(Boolean)}
function sheetContent(l,i){
 const text=l.body.split(/\n\s*\n/)[i]||"",paras=text.split(/\n+/).filter(Boolean),first=sentenceList(paras[0]||"",l.locale),second=sentenceList(paras.slice(1).join(" "),l.locale);
 const overview=first.slice(0,2).join(" "),rest=[...first.slice(2),...second];
 // Prefer the concrete worked example in the chapter, without leaking any unread chapter.
 const example=rest.findIndex(s=>/(?:\d.*[=≈%×÷]|for example|suppose|example:|imagine|per esempio|supponiamo|esempio:|par exemple|supposons|exemple :)/i.test(s));
 const evidence=example>=0?rest.slice(example,example+2).join(" "):"";
 const reasoning=rest.filter((s,j)=>example<0||j<example||j>example+1).slice(0,7);
 const caseText=l.week===1&&l.id.startsWith("v6-")?SHEET_CASES[l.subject]?.[i]?.[l.locale==="it"?1:l.locale==="fr"?2:0]:(l.id.startsWith("v6-")?LATER_SHEET_CASES[l.subject]?.[l.week]?.[i]:"");
 return {overview:overview||text,reasoning,evidence,caseText,terms:sheetTerms(l,i)}
}
function sheetVisual(l,i){
 if(!l.id.startsWith("v6-"))return "";
 const lang=l.locale==="it"?1:l.locale==="fr"?2:0,choose=arr=>arr[lang];
 const boxes={
 "philosophy:1":[["Claim: immediate knowledge","Tesi: sapere immediato","Thèse : savoir immédiat"],["Language uses universals","Il linguaggio usa universali","Le langage utilise des universaux"],["Internal limitation","Limite interno","Limite interne"],["Knowledge is mediated","Il sapere è mediato","Le savoir est médiatisé"]],
 "philosophy:2":[["Demand recognition","Esigere riconoscimento","Exiger la reconnaissance"],["Deny the other's independence","Negare l'indipendenza altrui","Nier l'indépendance d'autrui"],["Recognition becomes unreliable","Riconoscimento inaffidabile","Reconnaissance peu fiable"]],
 "philosophy:3":[["Abstract right · contract","Diritto astratto · contratto","Droit abstrait · contrat"],["Morality · intention","Moralità · intenzione","Moralité · intention"],["Ethical life · institutions","Eticità · istituzioni","Vie éthique · institutions"]],
 "history:0":[["Commercial · exchange","Commerciale · scambio","Commercial · échange"],["Agrarian · land and leases","Agrario · terra e affitti","Agraire · terres et baux"],["Industrial · machinery","Industriale · macchine","Industriel · machines"]],
 "history:1":[["State grants privileges","Stato concede privilegi","État accorde des privilèges"],["Trade and colonial labour","Commercio e lavoro coloniale","Commerce et travail colonial"],["Profit and taxation","Profitti e imposte","Profits et fiscalité"]],
 "history:2":[["1602 · VOC","1602 · VOC","1602 · VOC"],["1609 · Bank of Amsterdam","1609 · Banca di Amsterdam","1609 · Banque d'Amsterdam"],["1694 · Bank of England","1694 · Banca d'Inghilterra","1694 · Banque d'Angleterre"],["1720 · South Sea Bubble","1720 · Bolla dei Mari del Sud","1720 · Bulle des mers du Sud"]],
 "art:4":[["Observe · formal features","Osserva · elementi formali","Observer · traits formels"],["Interpret · visual effect","Interpreta · effetto visivo","Interpréter · effet visuel"],["Context · historical evidence","Contesto · fonti storiche","Contexte · preuves historiques"]],
 "math:0":[["48 × 52","48 × 52","48 × 52"],["(50 − 2)(50 + 2)","(50 − 2)(50 + 2)","(50 − 2)(50 + 2)"],["50² − 2² = 2496","50² − 2² = 2496","50² − 2² = 2496"]],
 "math:2":[["100 × 0.8 = 80","100 × 0,8 = 80","100 × 0,8 = 80"],["80 × 1.25 = 100","80 × 1,25 = 100","80 × 1,25 = 100"],["−20% requires +25%","−20% richiede +25%","−20 % exige +25 %"]],
 "statistics:2":[["2, 4, 6, 8 → mean 5","2, 4, 6, 8 → media 5","2, 4, 6, 8 → moyenne 5"],["9 + 1 + 1 + 9 = 20","9 + 1 + 1 + 9 = 20","9 + 1 + 1 + 9 = 20"],["Population: 20/4 = 5","Popolazione: 20/4 = 5","Population : 20/4 = 5"],["SD = √5 ≈ 2.24","SD = √5 ≈ 2,24","Écart-type = √5 ≈ 2,24"]],
 "quantum:1":[["Potential energy mgh","Energia potenziale mgh","Énergie potentielle mgh"],["Fall without drag","Caduta senza resistenza","Chute sans traînée"],["Kinetic energy ½mv²","Energia cinetica ½mv²","Énergie cinétique ½mv²"]],
 "finance:2":[["Today: price ≈ 98.14","Oggi: prezzo ≈ 98,14","Aujourd'hui : prix ≈ 98,14"],["Year 1: coupon 4","Anno 1: cedola 4","Année 1 : coupon 4"],["Year 2: 104","Anno 2: 104","Année 2 : 104"]]
 };
 
 const laterBoxes={
 "philosophy:2:1":["Body as object","Body as experienced willing","Will as metaphysical hypothesis"],
 "philosophy:2:2":["Lack → desire","Temporary satisfaction","Renewed desire or boredom"],
 "philosophy:2:3":["Instrumental perception","Disinterested contemplation","Temporary release from striving"],
 "philosophy:3:1":["Novelty and immediacy","Choice and commitment","Continuity of the self"],
 "philosophy:3:3":["Finitude / infinitude","Possibility / necessity","Self relating to itself"],
 "philosophy:4:2":["M: money advanced","C: labour-power + means of production","Production and sale","M′: money plus surplus"],
 "history:2:0":["Spinning innovation","Weaving bottleneck","Mechanised weaving"],
 "history:3:0":["1776 · US independence","1787 · US Constitution","1789 · French Revolution"],
 "history:3:2":["1814–15 · Vienna settlement","Balance of power / legitimacy","Concert consultation"],
 "history:4:3":["Transport and telegraph","Trade / migration / capital flows","Uneven integration and constraints"],
 "art:2:4":["Observe individual strokes","Step back: combined colour","Interpret perceptual effect"],
 "art:3:0":["Cézanne · structure","Van Gogh · expression","Gauguin · symbolism","Seurat · colour system"],
 "art:4:2":["Analytical · interlocking facets","Synthetic · collage and signs"],
 "math:2:2":["x + y = 10","x − y = 4","2x = 14 → x = 7","y = 3"],
 "math:3:3":["1.05^t = 2","t ln(1.05) = ln(2)","t ≈ 14.21"],
 "statistics:2:2":["10,000 products","200 true cases → 160 flags","9,800 non-cases → 980 flags","Posterior = 160 / 1,140"],
 "statistics:4:2":["Draw uniform U","Map U to demand","Compute profit","Average simulated profits"],
 "quantum:2:2":["Photon energy hν","Subtract work function Φ","Kmax = hν − Φ"],
 "quantum:3:2":["n = 4: −0.85 eV","Transition energy = 2.55 eV","n = 2: −3.4 eV"],
 "finance:4:1":["Match up and down payoffs","Δ = payoff difference / stock difference","Solve cash B","Price = ΔS₀ + B"]
 };
 const rows=l.week===1?boxes[l.subject+":"+i]:laterBoxes[l.subject+":"+l.week+":"+i]?.map(x=>[x,x,x]);if(!rows)return "";

 const title=choose(["Concept map / worked steps","Mappa concettuale / passaggi","Carte conceptuelle / étapes"]);
 // Parallel categories are not a causal chain; omit arrows for the classification diagram.
 const parallel=l.week===1&&(l.subject==="history"&&i===0||l.subject==="philosophy"&&i===3)||l.subject==="art"&&l.week===3&&i===0||l.subject==="art"&&l.week===4&&i===2||l.subject==="philosophy"&&l.week===3&&i===3;
 const h=rows.length*48+16;
 return '<figure class="learning-figure sheet-diagram"><svg viewBox="0 0 360 '+h+'" role="img" aria-label="'+esc(title)+'" xmlns="http://www.w3.org/2000/svg">'+rows.map((row,j)=>{const y=8+j*48;return '<rect x="12" y="'+y+'" width="336" height="34" rx="4" fill="'+(j===rows.length-1?"#e8eee6":"#f4eadc")+'" stroke="#b6a48e"/><text x="180" y="'+(y+21)+'" text-anchor="middle" font-size="12" fill="#27231d">'+esc(choose(row))+'</text>'+(!parallel&&j<rows.length-1?'<path d="M180 '+(y+34)+'v12m-4 -5 4 5 4 -5" fill="none" stroke="#8e5039"/>':"")}).join("")+'</svg><figcaption>'+esc(title)+'</figcaption></figure>'
}
function library(){const count=completedSheets().length,notes=state.annotations.length+notebookLessons().filter(l=>String(state.notes[l.id]||"").trim()).length;main.innerHTML='<p class="kicker">Your personal notebook</p><h1>Library</h1><p class="muted">'+count+' completed chapter sheets · '+notes+' notes</p><div class="notebook-tabs" role="group" aria-label="Notebook section">'+btn("Study sheets","notebook-tab","sheets",notebookTab==="sheets"?"active":"secondary")+btn("Personal notes","notebook-tab","notes",notebookTab==="notes"?"active":"secondary")+'</div><label class="sr" for="search">Search notebook</label><input id="search" type="search" placeholder="Search your notebook…" value="'+esc(notebookQuery)+'"><div id="library-results"></div>';libraryResults(notebookQuery)}
function libraryResults(query){
 notebookQuery=query;const el=$("#library-results");if(!el)return;const q=normalize(query),sheets=completedSheets(),notes=state.annotations.filter(n=>findLesson(n.lesson)),lessonNotes=notebookLessons().filter(l=>String(state.notes[l.id]||"").trim());
 const match=(...v)=>!q||normalize(v.join(" ")).includes(q);
 const subFilter=l=>!notebookSubject||l.subject===notebookSubject;
 const groups=SUBJECTS.map(s=>({s,count:notebookTab==="sheets"?sheets.filter(x=>x.lesson.subject===s.id).length:notes.filter(n=>findLesson(n.lesson).subject===s.id).length+lessonNotes.filter(l=>l.subject===s.id).length})).filter(x=>x.count>0);
 let html='<div class="notebook-filters">'+btn("All subjects","notebook-subject","",notebookSubject?"secondary":"active")+groups.map(({s,count})=>btn(s.name+" · "+count,"notebook-subject",s.id,notebookSubject===s.id?"active":"secondary")).join("")+'</div>';
 if(notebookTab==="sheets"){
 const rows=sheets.filter(({lesson:l,index:i})=>subFilter(l)&&match(localized(l).title,localized(l).chapters[i],localized(l).body.split(/\n\s*\n/)[i],subject(l.subject).name));
 html+=rows.length?SUBJECTS.map(s=>{const items=rows.filter(x=>x.lesson.subject===s.id);return items.length?'<section class="section notebook-group"'+colorStyle(s.id)+'><h2>'+esc(s.name)+'</h2>'+items.map(({lesson:l,index:i})=>{const a=localized(l);return '<button class="notebook-row" data-action="open-sheet" data-id="'+esc(l.id)+'" data-chapter="'+i+'"><span class="subject-dot"></span><span><span class="kicker">'+WORDS[a.locale].chapter+' '+(i+1)+'</span><strong>'+esc(a.chapters[i])+'</strong><span class="muted">'+esc(a.title)+'</span></span><span class="end">→</span></button>'}).join("")+'</section>':""}).join(""):'<p class="notebook-empty">'+esc(q?"No matching study sheets.":NB_LANG[state.language].empty)+'</p>'
 }else{
 const entries=notes.filter(n=>{const l=findLesson(n.lesson);return subFilter(l)&&match(n.quote,n.text,localized(l).title,localized(l).chapters[n.chapter],subject(l.subject).name)}).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
 const general=lessonNotes.filter(l=>subFilter(l)&&match(state.notes[l.id],localized(l).title,subject(l.subject).name));
 html+=entries.map(n=>{const l=findLesson(n.lesson),a=localized(l);return '<article class="notebook-note"'+colorStyle(l.subject)+'><p class="kicker">'+esc(subject(l.subject).name)+' · '+WORDS[a.locale].chapter+' '+(n.chapter+1)+'</p><h3>'+esc(a.chapters[n.chapter]||a.title)+'</h3><blockquote>'+esc(n.quote)+'</blockquote><p class="note-text">'+esc(n.text||MARK_LANG[n.locale][4])+'</p><p class="muted">'+esc(fmtDate(n.date))+' · '+esc(a.title)+'</p><div class="smallbtns">'+btn("Open passage","note-source",n.id,"secondary")+btn("Edit","note-edit",n.id,"secondary")+btn("Delete","note-delete",n.id,"back")+'</div></article>'}).join("");
 html+=general.map(l=>'<article class="notebook-note"'+colorStyle(l.subject)+'><p class="kicker">'+esc(subject(l.subject).name)+' · Lesson notes</p><h3>'+esc(localized(l).title)+'</h3><p class="note-text">'+esc(state.notes[l.id])+'</p>'+btn("Open / edit lesson notes","lesson",l.id,"secondary")+'</article>').join("");
 if(!entries.length&&!general.length)html+='<p class="notebook-empty">'+(q?"No matching notes.":"No notes yet. Tap a word or select a phrase in a reading to add one.")+'</p>'
 }el.innerHTML=html
}
function showSheet(id,i){
 const base=findLesson(id);if(!base||!readChapters(base).includes(i))return navigate("library");
 const l=localized(base),w=NB_LANG[l.locale],s=sheetContent(l,i),fig=localizedFigures(l,i);
 main.innerHTML='<article class="article study-sheet" lang="'+l.locale+'"'+colorStyle(l.subject)+'>'+btn("← Library","notebook-back","","back")+'<p class="kicker">'+esc(subject(l.subject).name)+' · '+WORDS[l.locale].chapter+' '+(i+1)+'</p><h1>'+esc(l.chapters[i])+'</h1><p class="muted">'+esc(l.title)+' · '+esc(w.derived)+'</p>'+(l.fallback?'<p class="language-fallback">This chapter is currently available in English.</p>':'')+'<section class="sheet-section"><h2>'+esc(w.overview)+'</h2><p>'+readableMathProse(s.overview)+'</p></section>'+(s.reasoning.length?'<section class="sheet-section"><h2>'+esc(w.details)+'</h2><ul>'+s.reasoning.map(v=>'<li>'+readableMathProse(v)+'</li>').join("")+'</ul></section>':"")+sheetVisual(l,i)+fig+(s.evidence?'<section class="sheet-section"><h2>'+esc(w.evidence)+'</h2><p>'+readableMathProse(s.evidence)+'</p></section>':"")+(s.caseText?'<section class="sheet-section sheet-example"><h2>'+esc(w.case)+'</h2><p>'+readableMathProse(s.caseText)+'</p></section>':"")+(s.terms.length?'<section class="sheet-section"><h2>'+esc(w.terms)+'</h2>'+s.terms.map(t=>'<div class="sheet-term"><strong>'+esc(t.term)+'</strong><p>'+esc(t.definition)+'</p></div>').join("")+'</section>':"")+'<section class="sheet-section"><h2>'+esc(w.recall)+'</h2><p>'+esc(w.recallText)+'</p></section><button class="primary" data-action="chapter" data-id="'+esc(id)+'" data-chapter="'+i+'">'+esc(w.source)+'</button></article>'
}
function readingHTML(text,l){
 const allTerms=glossary(),terms=[...allTerms.filter(t=>t.lesson===l.id),...allTerms.filter(t=>t.lesson!==l.id&&t.subject===l.subject),...allTerms.filter(t=>t.subject!==l.subject)],map=new Map();
 for(const t of terms)for(const term of [t.term,...t.aliases])if(term.length>1&&!map.has(term.toLowerCase()))map.set(term.toLowerCase(),t.id);
 const keys=[...map.keys()].sort((a,b)=>b.length-a.length);
 const escaped=keys.map(k=>k.replace(/[.*+?^$\x7b\x7d()|[\]\\]/g,"\\$&")).join("|");
 const regex=new RegExp((escaped?"(?<![\\p{L}\\p{N}])(?:"+escaped+")(?![\\p{L}\\p{N}])|":"")+"[\\p{L}\\p{N}]+(?:[’'–-][\\p{L}\\p{N}]+)*","giu");

 return text.split(/\n+/).map((p,pi)=>{
  const ranges=["math","statistics","finance","quantum","computing","philosophy","history"].includes(l.subject)?readingMathRanges(p):[];
  const tokens=[...p.matchAll(regex)].filter(m=>!ranges.some(r=>m.index<r.end&&m.index+m[0].length>r.start)).map(m=>({start:m.index,end:m.index+m[0].length,text:m[0],term:map.get(m[0].toLowerCase())}));
  for(const r of ranges)tokens.push({...r,formula:true});
  let out="",last=0;
  for(const t of tokens.sort((a,b)=>a.start-b.start)){
   const anchor="word-"+pi+"-"+t.start;
   out+=esc(p.slice(last,t.start));
   if(t.formula)out+=equationHTML({...t,anchor},displayEquation(t));
   else out+='<span id="'+anchor+'" class="'+(t.term?"term-link ":"")+'annotatable" data-action="annotate-word" data-quote="'+esc(t.text)+'" data-anchor="'+anchor+'"'+(t.term?' data-term="'+esc(t.term)+'" role="button" tabindex="0"':"")+'>'+esc(t.text)+'</span>';
   last=t.end
  }
  return '<p>'+out+esc(p.slice(last))+'</p>'
 }).join("")

}

const MARK_LANG={en:["Touch and hold, then drag the handles to select a passage.","Highlight","Add note","Saved to your notebook.","Highlighted passage","Remove highlight"],it:["Tieni premuto e trascina i cursori per selezionare un passaggio.","Evidenzia","Aggiungi nota","Salvato nel quaderno.","Passaggio evidenziato","Rimuovi evidenziazione"],fr:["Appuyez longuement puis déplacez les poignées pour sélectionner un passage.","Surligner","Ajouter une note","Enregistré dans le carnet.","Passage surligné","Retirer le surlignage"]};
function readingTools(l){const w=MARK_LANG[l.locale];return '<div class="reading-tools"><p class="muted" id="selection-hint">'+esc(w[0])+'</p><div class="selection-actions" id="selection-actions" hidden><span id="selection-preview"></span><div>'+btn(w[1],"highlight-selection","","secondary")+btn(w[2],"annotate-selection","","primary")+'<button class="back" data-action="dismiss-selection" aria-label="Dismiss selection">×</button></div></div></div>'}
function canonicalReadingText(node){
 if(!node)return "";
 if(node.nodeType===3)return node.data||"";
 if(node.nodeType===1&&node.hasAttribute?.("data-math-visual"))return "";
 if(node.childNodes)return Array.from(node.childNodes).map(canonicalReadingText).join("");
 return node.textContent||""
}
function selectionOffset(reading,node,offset){const r=document.createRange();r.selectNodeContents(reading);r.setEnd(node,offset);return r.cloneContents?canonicalReadingText(r.cloneContents()).length:r.toString().length}
function selectionToolbar(ctx){const bar=$("#selection-actions"),preview=$("#selection-preview");if(!bar)return;bar.hidden=!ctx;if(preview&&ctx)preview.textContent=ctx.quote.length>85?ctx.quote.slice(0,82)+"…":ctx.quote}
function captureSelection(){
 if(route.page!=="lesson"||!route.step.startsWith("chapter-"))return;
 const s=window.getSelection?.(),reading=$(".reading");if(!s||s.isCollapsed||!s.rangeCount||!reading||!reading.contains(s.anchorNode)||!reading.contains(s.focusNode))return;
 try{const r=s.getRangeAt(0),start=selectionOffset(reading,r.startContainer,r.startOffset),end=selectionOffset(reading,r.endContainer,r.endOffset),quote=canonicalReadingText(reading).slice(start,Math.min(end,start+1000));if(!quote.trim()||end<=start)return;const node=r.startContainer.parentElement?.closest?.(".annotatable");selectionContext={lesson:route.id,chapter:Number(route.step.slice(8)),quote,anchor:node?.dataset.anchor||"",locale:localized(findLesson(route.id)).locale,start,end:Math.min(end,start+1000)};selectionToolbar(selectionContext)}catch{}
}
function annotationDialog(ctx,existing=null){
 const l=findLesson(ctx.lesson),dialog=$("#annotation-dialog"),body=$("#annotation-content");if(!l||!dialog||!body)return;
 annotationContext={...ctx,existing:existing?.id||null};const w=NB_LANG[localized(l).locale],m=MARK_LANG[localized(l).locale];
 body.innerHTML='<p class="kicker">'+esc(subject(l.subject).name)+' · '+WORDS[localized(l).locale].chapter+' '+(ctx.chapter+1)+'</p><blockquote>'+esc(ctx.quote)+'</blockquote>'+(existing||!ctx.term&&ctx.quote.includes(" ")?"":btn(w.lookup,"annotation-lookup",ctx.term||"","secondary"))+'<form id="annotation-form"><label for="annotation-text">'+esc(w.note)+'</label><textarea id="annotation-text" maxlength="20000" placeholder="…">'+esc(existing?.text||"")+'</textarea><button type="submit" class="primary">'+esc(w.save)+'</button></form>'+(existing?btn(m[5],"annotation-remove",existing.id,"back"):"");
 selectionToolbar(null);window.getSelection?.()?.removeAllRanges?.();if(!dialog.open)dialog.showModal()
}
function closeAnnotation(){const d=$("#annotation-dialog");if(d?.open)d.close();annotationContext=null}
function openWord(b){if(route.page!=="lesson"||!route.step.startsWith("chapter-"))return;const sel=window.getSelection?.();if(sel&&!sel.isCollapsed&&sel.toString().trim()){captureSelection();return}selectionContext=null;selectionToolbar(null);const l=findLesson(route.id),reading=$(".reading");let start=null,end=null;try{start=selectionOffset(reading,b,0);end=start+(b.dataset.quote||canonicalReadingText(b)).length}catch{}annotationDialog({lesson:l.id,chapter:Number(route.step.slice(8)),quote:b.dataset.quote,anchor:b.dataset.anchor,term:b.dataset.term,locale:localized(l).locale,start,end})}
function openSelection(highlight=false){captureSelection();const ctx=selectionContext;if(!ctx||ctx.lesson!==route.id||ctx.chapter!==Number(route.step.slice(8)))return;selectionContext=null;selectionToolbar(null);if(highlight){annotationContext={...ctx};window.getSelection?.()?.removeAllRanges?.();saveAnnotation("")}else annotationDialog(ctx)}
function noteRange(n,reading){
 const text=canonicalReadingText(reading);
 if(Number.isInteger(n.start)&&Number.isInteger(n.end)&&n.start>=0&&n.end<=text.length&&n.end>n.start&&text.slice(n.start,n.end)===n.quote)return [n.start,n.end];
 const anchor=n.anchor&&document.getElementById?.(n.anchor);
 if(anchor&&reading.contains(anchor)){try{const start=selectionOffset(reading,anchor,0),pos=text.indexOf(n.quote,start);if(pos===start)return [pos,pos+n.quote.length]}catch{}}
 const first=text.indexOf(n.quote);return first>=0&&text.indexOf(n.quote,first+1)<0?[first,first+n.quote.length]:null
}
function paintHighlights(){
 const reading=$(".reading");if(!reading||!document.createTreeWalker)return;const l=findLesson(route.id);if(!l)return;
 const locale=localized(l).locale,chapter=Number(route.step.slice(8)),ranges=state.annotations.filter(n=>n.lesson===l.id&&n.chapter===chapter&&n.locale===locale).map(n=>({n,r:noteRange(n,reading)})).filter(x=>x.r);
 if(!ranges.length)return;const walker=document.createTreeWalker(reading,4),nodes=[];let node,offset=0;
 while((node=walker.nextNode())){if(node.parentElement?.closest?.("[data-math-visual]"))continue;nodes.push({node,start:offset,end:offset+node.length});offset+=node.length}
 for(const {node,start,end} of nodes){const hits=ranges.filter(x=>x.r[0]<end&&x.r[1]>start);if(!hits.length)continue;
 const eq=node.parentElement?.closest?.(".reading-equation");if(eq){eq.classList.add("passage-highlight","equation-highlight");eq.dataset.noteId=hits[0].n.id;eq.dataset.action="open-highlight";continue}
 const cuts=[...new Set([start,end,...hits.flatMap(x=>[Math.max(start,x.r[0]),Math.min(end,x.r[1])])])].sort((a,b)=>a-b),frag=document.createDocumentFragment();
 for(let j=0;j<cuts.length-1;j++){const a=cuts[j],b=cuts[j+1],value=node.data.slice(a-start,b-start),hit=hits.find(x=>x.r[0]<b&&x.r[1]>a);if(hit){const mark=document.createElement("mark");mark.className="passage-highlight";mark.dataset.noteId=hit.n.id;mark.dataset.action="open-highlight";mark.textContent=value;frag.append(mark)}else frag.append(document.createTextNode(value))}node.replaceWith(frag)}
}
function saveAnnotation(text){const c=annotationContext;if(!c)return false;const n={id:c.existing||"note-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,9),lesson:c.lesson,chapter:c.chapter,quote:c.quote,text:String(text||"").trim().slice(0,20000),date:new Date().toISOString(),locale:c.locale,anchor:c.anchor||"",start:Number.isInteger(c.start)?c.start:null,end:Number.isInteger(c.end)?c.end:null};state.annotations=[n,...state.annotations.filter(x=>x.id!==n.id)];save();closeAnnotation();selectionContext=null;if(route.page==="library")library();else{render();const el=$("#selection-hint");if(el)el.textContent=MARK_LANG[n.locale][3]}return true}
function noteSource(n){navigate("lesson",n.lesson,"chapter-"+n.chapter);const l=findLesson(n.lesson);if(l&&localized(l).locale===n.locale){const marks=[...document.querySelectorAll(".passage-highlight")],el=marks.find(m=>m.dataset.noteId===n.id)||document.getElementById?.(n.anchor);if(el)el.scrollIntoView?.({block:"center"})}}
function notebookAction(action,id,b){
 if(action==="agenda-lesson"){if(findLesson(id)){agendaTarget={lesson:id};navigate("lesson",id,"index")}return true}
 if(action==="practice-done"){const l=findLesson(id);if(l&&readingComplete(l)){updateRecord(id,{practiceDone:true});if(agendaTarget?.lesson===id&&lessonComplete(l))navigate("home");else navigate("lesson",id,"test")}return true}
 if(action==="notebook-tab"){notebookTab=id==="notes"?"notes":"sheets";notebookSubject="";library();return true}
 if(action==="notebook-subject"){notebookSubject=id||"";libraryResults(notebookQuery);return true}
 if(action==="notebook-back"){navigate("library");return true}if(action==="agenda-home"){agendaTarget=null;navigate("home");return true}
 if(action==="open-sheet"){navigate("library",id,"sheet-"+Number(b.dataset.chapter));return true}
 if(action==="annotate-word"){openWord(b);return true}
 if(action==="dismiss-selection"){selectionContext=null;selectionToolbar(null);window.getSelection?.()?.removeAllRanges?.();return true}
 if(action==="annotate-selection"||action==="highlight-selection"){openSelection(action==="highlight-selection");return true}
 if(action==="open-highlight"){const sel=window.getSelection?.();if(sel&&!sel.isCollapsed){captureSelection();return true}const n=state.annotations.find(x=>x.id===b.dataset.noteId);if(n)annotationDialog(n,n);return true}
 if(action==="annotation-remove"){state.annotations=state.annotations.filter(x=>x.id!==id);save();closeAnnotation();render();return true}
 if(action==="annotation-close"){closeAnnotation();return true}
 if(action==="annotation-lookup"){const c=annotationContext;if(c){closeAnnotation();if(c.term)showDefinition(c.term);else{dictReturn={page:"lesson",id:c.lesson,step:"chapter-"+c.chapter};dictQuery=c.quote;rememberSearch(c.quote);navigate("dictionary")}}return true}
 if(action.startsWith("note-")){const n=state.annotations.find(x=>x.id===id);if(!n)return true;if(action==="note-source")noteSource(n);if(action==="note-edit")annotationDialog(n,n);if(action==="note-delete"&&window.confirm("Delete this note?")){state.annotations=state.annotations.filter(x=>x.id!==id);save();library()}return true}
 return false
}
