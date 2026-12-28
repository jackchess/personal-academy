
/* Native MathML, deliberately limited to the authored notation below. No CDN. */
function mathMarkup(source,display=false){
 let i=0;
 const tag=(n,s)=>"<"+n+">"+s+"</"+n+">",row=s=>tag("mrow",s);
 function group(){if(source[i]==="{"){i++;const s=sequence("}");if(source[i]==="}")i++;return row(s)}return atom()}
 function atom(){
  const c=source[i++];if(!c)return "";
  if(c==="{"){const s=sequence("}");if(source[i]==="}")i++;return row(s)}
  if(c==="\\"){
   const m=source.slice(i).match(/^[a-zA-Z]+/),cmd=m?.[0]||source[i++];if(m)i+=cmd.length;
   if(cmd==="frac")return tag("mfrac",group()+group());
   if(cmd==="sqrt")return tag("msqrt",group());
   if(cmd==="text"||cmd==="op"){let s="";if(source[i]==="{"){i++;while(i<source.length&&source[i]!=="}")s+=source[i++];i++}return tag(cmd==="text"?"mtext":"mi",esc(s))}
   if(cmd==="sum"||cmd==="prod"||cmd==="int")return tag("mo",({sum:"∑",prod:"∏",int:"∫"})[cmd]);
   if(cmd==="quad"||cmd===",")return '<mspace width="'+(cmd==="quad"?"0.7em":"0.16em")+'"/>';
   if(cmd==="bar")return '<mover accent="true">'+group()+tag("mo","¯")+"</mover>";
   if(["exp","cos","sin","ln","log","max"].includes(cmd))return '<mi mathvariant="normal">'+cmd+"</mi>";
   if(cmd==="approx")return tag("mo","≈");
   if(["sigma","mu","rho","div"].includes(cmd))return tag(cmd==="div"?"mo":"mi",({sigma:"σ",mu:"μ",rho:"ρ",div:"÷"})[cmd]);
   if(cmd==="int")return tag("mo","∫");
   if(cmd==="hat")return '<mover accent="true">'+group()+tag("mo","^")+"</mover>";
   return tag("mo",esc(cmd||""))
  }
  if(/\d/.test(c)||c==="."&&/\d/.test(source[i]||"")){let s=c;while(/[\d.]/.test(source[i]||"")&&i<source.length)s+=source[i++];return tag("mn",esc(s))}
  if(/\s/.test(c))return '<mspace width="0.14em"/>';
  if(/[a-zA-Zα-ωΑ-ΩℏεΣ]/u.test(c))return tag("mi",esc(c));
  return tag("mo",esc(c))
 }
 function sequence(end){let s="";while(i<source.length&&source[i]!==end){let a=atom(),sub="",sup="";while(source[i]==="_"||source[i]==="^"){const k=source[i++],v=group();if(k==="_")sub=v;else sup=v}if(sub&&sup)a=tag("msubsup",a+sub+sup);else if(sub)a=tag("msub",a+sub);else if(sup)a=tag("msup",a+sup);s+=a}return s}
 return '<math xmlns="http://www.w3.org/1998/Math/MathML" display="'+(display?"block":"inline")+'">'+row(sequence())+'</math>'
}
/* The prose stays selectable and unchanged, including offsets for saved notes. */
function mathRanges(s){
 const pattern=/(?:[A-Za-zα-ωΑ-Ωℏ][A-Za-z0-9α-ωΑ-Ωℏ₀-₉_̂]*(?:\([^\n()]{1,30}\))?|[|Δ][A-Za-zα-ωΑ-Ω₀-₉|]+|\d+(?:[.,]\d+)?%?|\([^()\n]{1,30}\)|√[A-Za-z0-9]+)(?:\s*(?:=|≈|≤|≥|≠|∝|×|÷|→|≪|≫)\s*(?:[A-Za-z0-9α-ωΑ-Ωℏ₀-₉²³⁴⁵⁶⁷⁸⁹⁰⁻⁺_̂^+−*/×÷√π.,%|()[\]{}∑∫Δ∞<>≤≥=≈:]+(?:\s*(?:[=≈≤≥×÷+−*/]|[−+])\s*[A-Za-z0-9α-ωΑ-Ωℏ₀-₉²³⁴⁵⁶⁷⁸⁹⁰⁻⁺_̂^+−*/×÷√π.,%|()[\]{}∑∫Δ∞<>≤≥=≈:]+)*))/gu;
 return [...String(s).matchAll(pattern)].map(m=>({start:m.index,text:m[0].replace(/[.,;:]+$/,"")})).filter(m=>m.text).map(m=>({...m,end:m.start+m.text.length}))
}
function mathProse(s){s=String(s);let out="",last=0;for(const m of mathRanges(s)){out+=esc(s.slice(last,m.start))+'<span class="math-inline">'+esc(m.text)+'</span>';last=m.end}return out+esc(s.slice(last))
}
const FORMULA_LABELS={en:["Formula reference","Symbols and meaning"],it:["Formulario","Simboli e significato"],fr:["Formulaire","Symboles et signification"]};
function formulaReference(l,i){
 const entries=FORMULA_BANK[l.subject]?.[l.week]?.[i]||[];
 if(!entries.length||!l.id.startsWith("v6-"))return "";
 const lang=l.locale==="it"?1:l.locale==="fr"?2:0,labels=FORMULA_LABELS[l.locale]||FORMULA_LABELS.en;
 return '<section class="formula-reference" aria-label="'+esc(labels[0])+'"><h2>'+esc(labels[0])+'</h2>'+entries.map(([formula,defs])=>'<div class="formula-card"><div class="formula-display">'+mathMarkup(formula,true)+'</div><p class="formula-label">'+esc(labels[1])+'</p><dl>'+defs.map(([symbol,...meanings])=>'<div><dt>'+mathMarkup(symbol)+'</dt><dd>'+esc(meanings[lang]||meanings[0])+'</dd></div>').join("")+'</dl></div>').join("")+'</section>'
}
