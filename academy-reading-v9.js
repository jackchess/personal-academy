
/* Expanded readings are separate from the original sheet source. Stable chapter IDs and original word anchors. */
const READING_INTRO={...READING_EXPANSIONS_A,...READING_EXPANSIONS_B,...READING_EXPANSIONS_C,...READING_EXPANSIONS_D};
const READING_LATER={...READING_LATER_HUMANITIES,...READING_LATER_TECH,...READING_LATER_MARKETS};
function expansionFor(l,i){
 if(!l.id.startsWith("v6-"))return "";
 if(l.week===1)return READING_INTRO[l.subject]?.[i]?.[l.locale==="it"?1:l.locale==="fr"?2:0]||"";
 return READING_LATER[l.subject]?.[l.week]?.[i]||""
}
function expandedChapter(l,i){
 const base=l.body.split(/\n\s*\n/)[i]||"",extra=expansionFor(l,i);
 return extra?base+"\n"+extra:base
}
function expansionSearchText(l){
 if(!l.id.startsWith("v6-"))return [];
 return l.week===1?(READING_INTRO[l.subject]||[]).flat():(READING_LATER[l.subject]?.[l.week]||[])
}
