
const COURSE_I18N={};
function addCourseTranslation(id,lang,title,chapters,practice,solution,questions,terms){
 const base=COURSE_MODULES.find(l=>l.id===id);
 if(!base||chapters.length!==base.chapters.length||questions.length!==base.quiz.length)throw Error("Translation shape "+id+" "+lang);
 const glossary=COURSE_GLOSSARY.filter(t=>t.lesson===id);
 if(terms.length!==glossary.length)throw Error("Glossary shape "+id+" "+lang);
 const quiz=questions.map(([q,right,w1,w2,why],i)=>{const options=[w1,w2];options.splice(base.quiz[i].correct,0,right);return {q,options,why}});
 (COURSE_I18N[id]??={})[lang]={title,chapters:chapters.map(c=>c[0]),body:chapters.map(c=>c[1].trim().replace(/\n\s*\n/g,"\n")).join("\n\n"),practice,solution,quiz};
 terms.forEach(([term,definition],i)=>{(glossary[i].translations??={})[lang]={term,definition}});
}
