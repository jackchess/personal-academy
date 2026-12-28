
const COURSE_MODULES=[];
const COURSE_GLOSSARY=[];
function moduleV6(subject,week,title,chapters,practice,solution,questions,terms,source,figures=[]){
 const id="v6-"+subject+"-"+String(week).padStart(2,"0");
 const quiz=questions.map(([q,right,wrong1,wrong2,why],i)=>{const correct=(i+week)%3;const options=[wrong1,wrong2];options.splice(correct,0,right);return {q,options,correct,why}});
 const body=chapters.map(c=>c[1].trim().replace(/\n\s*\n/g,"\n")).join("\n\n");
 const words=body.trim().split(/\s+/).length;
 const minutes=Math.ceil(words/180)+Math.max(10,questions.length*2)+15;
 COURSE_MODULES.push({id,subject,week,title,lang:"EN",minutes,body,chapters:chapters.map(c=>c[0]),practice,solution,quiz,source,figures});
 terms.forEach(([term,definition,aliases=[]])=>COURSE_GLOSSARY.push({id:id+"-"+String(COURSE_GLOSSARY.length),term,definition,aliases,subject,lesson:id}));
}
