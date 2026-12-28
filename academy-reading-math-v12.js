
/* Readable equations in the actual reading. Source strings are never rewritten.
   Conservative presentation parser: unsupported/ambiguous expressions stay as text. */
const MATH_SUBS="₀₁₂₃₄₅₆₇₈₉",MATH_SUPS="⁰¹²³⁴⁵⁶⁷⁸⁹";
const MATH_NAMES=new Set(["ln","log","exp","sin","cos","tan","max","min","Var","Cov","MAD","IQR","SE","SD","FV","PV","RC","DV01","CAGR","AND","OR","XOR","NOT","NAND","E","P","F","C","D","U","N"]);
const MATH_STOP=new Set("a an as at be by do et en es il la le lo les un une des du de di da del dei dal con che per par sur son ses sa si se ne non no not of on or in is it if to up we so the and for are was has can may use via one two all any out new old day end aux est sont pas dans avec pour qui que plus moins tra fra nel sul una uno gli sia due tre ora une fois".split(" "));
const MATH_LABELS=new Set(["mean","median","variance","Variance","covariance","Covariance","speedup","Speedup","payoff","profit","loss","gain","rate","sum","volatility","probability","intersection","union","force","momentum","speed","distance","time","carry","intrinsic","media","mediana","varianza","covarianza","velocità","probabilità","profitto","perdita","moyenne","médiane","écart","vitesse","probabilité","gain","perte"]);
function mathTokens(s){
 const re=/\d+(?:[.,]\d+)*|\.\d+|[A-Za-zÀ-ÖØ-öø-ÿ]+(?:_[A-Za-z0-9]+)?|[α-ωΑ-Ωℏε∂Δπ∞](?:_[A-Za-z0-9]+)?|[₀-₉]+|[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ᵀᶜ]+|[\u0302\u0304]|[=≈≤≥≠∝×÷→⇔⇒≪≫+±−–\-*/^√∑∫∪∩∈∀∃¬⊕∧∨·~<>!%|()[\]{},:½⟩⟨]|\s+|./gu;
 return [...s.matchAll(re)].map(m=>({v:m[0],start:m.index,end:m.index+m[0].length}))
}
function mathWord(v){
 if(MATH_NAMES.has(v)||MATH_LABELS.has(v))return true;
 if(/^[A-Za-z]_[A-Za-z0-9]+$/.test(v)||/^[α-ωΑ-Ωℏε∂Δπ∞](?:_[A-Za-z0-9]+)?$/u.test(v))return true;
 if(/^[A-Za-z]$/.test(v))return true;
 if(["at","dt","Ke","eV","hc","hf","mv","np","qu","ab","ac","bc","ad","ax","bx","kx","px","vx","Fd","BR","RB","RS","mgh","rT","qT","kt","kBT","nℏ"].includes(v))return true;if(MATH_STOP.has(v.toLowerCase()))return false;
 return /^[A-Z]{2,4}$/.test(v)||/^[a-zA-Z]{2,3}$/.test(v)&&/^[abcdfghijklmnpqrstuvwxyzABCDKSTVXYZ]+$/.test(v)
}
const mtag=(n,x)=>"<"+n+">"+x+"</"+n+">",mrow=x=>mtag("mrow",x),mop=x=>mtag("mo",esc(x)),mi=x=>mtag("mi",esc(x)),mn=x=>mtag("mn",esc(x));
const MREL=/^[=≈≤≥≠∝→⇔⇒≪≫<>~∈]$/;
function parseReadingMath(source){
 const tokens=mathTokens(source).filter(t=>!/\s/.test(t.v)),v=tokens.map(t=>t.v);let i=0;
 const fail=()=>{throw Error("unsupported math")},peek=()=>v[i],take=()=>v[i++],atEnd=()=>i>=v.length;
 const binary=(a,op,b)=>({h:mrow(a.h+mop(op)+b.h),group:false});
 const frac=(a,b)=>({h:mtag("mfrac",a.inner||a.h,b.inner||b.h),group:false});
 const functionNames=new Set(["ln","log","exp","sin","cos","tan","max","min","Var","Cov","P","E","F","C","D","U","N"]);
 function script(a,k,b){return {h:mtag(k,a.h+b.h),group:false}}
 function atom(){
  const x=take();if(!x)fail();let a;
  if(x==="("||x==="["||x==="{"){
   const close={"(":")","[":"]","{":"}"}[x],parts=[relation()];
   while(peek()===","||peek()===":"){const op=take();parts.push({h:mop(op)},relation())}
   if(take()!==close)fail();const inner=mrow(parts.map(p=>p.h).join(""));a={h:mrow(mop(x)+inner+mop(close)),inner,group:true}
  }else if(x==="√"){const b=power();a={h:mtag("msqrt",b.inner||b.h)}}
  else if(x==="½"){a={h:mtag("mfrac",mn("1")+mn("2"))}}
  else if(x==="∑"||x==="∫"){a={h:mop(x)}}
  else if(/^(?:\d|\.\d)/.test(x)){a={h:mn(x)}}
  else if(mathWord(x)){
   const underscore=x.indexOf("_");
   if(underscore>0)a={h:mtag("msub",mi(x.slice(0,underscore))+mi(x.slice(underscore+1)))};
   else if(functionNames.has(x)||MATH_LABELS.has(x)||/^[A-Z]{2,4}$/.test(x))a={h:'<mi mathvariant="normal">'+esc(x)+"</mi>"};
   else a={h:mrow([...x].map(mi).join(""))};
  }else fail();
  return a
 }
 function power(){
  let a=atom();
  for(;;){const x=peek();
   if(x&&/^[₀-₉]+$/.test(x)){take();a=script(a,"msub",{h:mn([...x].map(c=>MATH_SUBS.indexOf(c)).join(""))})}
   else if(x&&/^[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ᵀᶜ]+$/.test(x)){take();const h=[...x].map(c=>MATH_SUPS.includes(c)?mn(MATH_SUPS.indexOf(c)):c==="ᵀ"?mi("T"):c==="ᶜ"?mi("c"):mop(c==="⁻"?"−":"+")).join("");a=script(a,"msup",{h:mrow(h)})}
   else if(x==="^"){take();let sign="";if(peek()==="−"||peek()==="-"||peek()==="+")sign=mop(take());const b=atom();a=script(a,"msup",{h:mrow(sign+(b.inner||b.h))})}
   else if(x==="̂"||x==="̄"){take();a={h:'<mover accent="true">'+a.h+mop(x==="̂"?"^":"¯")+"</mover>"}}
   else if(x==="!"||x==="%"){take();a={h:mrow(a.h+mop(x))}}
   else break
  }return a
 }
 function unary(){if(["+","−","-","–"].includes(peek())){const op=take();return {h:mrow(mop(op)+unary().h)}}return power()}
 function starts(x){return !!x&&(/^(?:\d|\.\d)/.test(x)||mathWord(x)||["(","[","{","√","½","∑","∫"].includes(x))}
 function implicit(){let a=unary();while(starts(peek())){const b=unary();a={h:mrow(a.h+b.h)}}return a}
 function product(){let a=implicit();while(["/","×","÷","*","·"].includes(peek())){const op=take(),b=implicit();a=op==="/"?frac(a,b):binary(a,op==="*"?"×":op,b)}return a}
 function sum(){let a=product();while(["+","±","−","-","–","∪","∩","⊕","∧","∨"].includes(peek())){const op=take();a=binary(a,op,sumTerm())}return a}
 function sumTerm(){return product()}
 function relation(){let a=sum();while(MREL.test(peek()||"")||peek()==="|"){const op=take();a=binary(a,op,sum())}return a}
 try{const a=relation();if(!atEnd())return null;return a.h}catch{return null}
}
/* Find complete mathematical islands, not substrings such as 2=11 in 3x+2=11.
   Whitespace between unrelated words is a boundary. */
function automaticMathRanges(s){
 const ts=mathTokens(s),out=[];
 const op=/^[=≈≤≥≠∝×÷→⇔⇒≪≫+±−–\-*/^√∑∫∪∩∈∀∃¬⊕∧∨·~<>!%|()[\]{},:½⟩⟨]$/;
 const mathy=t=>t&&(/^(?:\d|\.\d)/.test(t.v)||mathWord(t.v)||op.test(t.v)||/^[₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ᵀᶜ̂̄]+$/.test(t.v));
 const core=/[=≈≤≥≠∝×÷+±−*/^√∑∫∪∩≪≫<>]|[⁰¹²³⁴⁵⁶⁷⁸⁹]/;
 const strong=/[=≈≤≥≠∝×÷*/^√∑∫∪∩≪≫<>]|[⁰¹²³⁴⁵⁶⁷⁸⁹]/;
 const meaningful=x=>! /^(?:km\/h|m\/s|I\/O|HTTP\/\d|kg·m\/s|photons\/s)$/i.test(x)&&!/^a\s+[−+]/.test(x)&&core.test(x)&&(!/^[\d.,]+[−–-][\d.,]+$/.test(x))&&(!/^[A-Za-zÀ-ÿ]+[-–−][A-Za-zÀ-ÿ]+$/.test(x)||strong.test(x));
 const connect=/^[=≈≤≥≠∝×÷→⇔⇒≪≫+±−*/^√∑∫∪∩∈·~<>|]$/;
 for(let a=0;a<ts.length;a++){
  const first=ts[a];if(!mathy(first)||/^[,.:;!?%)}\]⟩]$/.test(first.v))continue;
  if(a&&ts[a-1].end===first.start&&/[\p{L}\p{N}_]/u.test(ts[a-1].v)&&!op.test(ts[a-1].v))continue;
  let b=a,prev=first,depth=["(","["].includes(first.v)?1:0;
  for(let j=a+1;j<ts.length&&j-a<100;j++){
   let t=ts[j];if(/^\s+$/.test(t.v)){
    const next=ts[j+1];if(!mathy(next))break;
    const functionSpace=["ln","log","exp","sin","cos","tan","∑","∫"].includes(prev.v)||next.v==="["&&prev.v==="exp"||["exp","ln","log","sin","cos","tan"].includes(next.v)||depth>0&&mathWord(prev.v)&&mathWord(next.v);
    if(!connect.test(prev.v)&&!connect.test(next.v)&&!functionSpace&&!(prev.v===")"&&next.v==="("))break;
    continue
   }
   if(!mathy(t))break;
   if(t.v===","&&depth===0)break;
   if(t.v===":"&&depth===0)break;
   if(t.v==="("||t.v==="[")depth++;if(t.v===")"||t.v==="]"){if(depth===0)break;depth--}
   b=j;prev=t
  }
  let hit=null;
  for(let j=b;j>=a;j--){
   const end=ts[j].end,x=s.slice(first.start,end).trimEnd();
   if(/(?:^|\s)(?:of|di|de|sur)\s*$/i.test(s.slice(Math.max(0,first.start-12),first.start))&&/^\d/.test(x))continue;if(/^[0-9.,]+\s*=/.test(x)&&/[×÷*/]\s*$/.test(s.slice(Math.max(0,first.start-4),first.start)))continue;if(!meaningful(x)||!strong.test(x)&&!/[0-9α-ω]/u.test(x)||x.length>180)continue;
   if(/[=≈≤≥≠∝×÷+±−*/^√∑∫∪∩≪≫<>]$/.test(x))continue;
   // Do not turn a partial formula into a different mathematical statement.
   if(j<b&&connect.test(ts[j+1].v))continue; if(j<b&&ts[j].end===ts[j+1].start&&/^[\p{L}\p{N}₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺_]/u.test(ts[j+1].v))continue;
   const h=parseReadingMath(x);if(!h)continue;
   hit={start:first.start,end:first.start+x.length,text:x,html:h};break
  }
  if(hit){out.push(hit);while(a+1<ts.length&&ts[a+1].start<hit.end)a++}
 }
 return out
}
function equationHTML(r,display=false){
 return '<span class="reading-equation '+(display?"equation-block":"equation-inline")+'" data-action="annotate-word" '+(r.anchor?'id="'+esc(r.anchor)+'" ':"")+'data-anchor="'+esc(r.anchor||"")+'" data-quote="'+esc(r.text)+'" aria-label="'+esc(r.text)+'"><span class="equation-source" hidden>'+esc(r.text)+'</span><math xmlns="http://www.w3.org/1998/Math/MathML" display="'+(display?"block":"inline")+'" data-math-visual aria-hidden="true">'+mrow(r.html)+'</math></span>'
}
function displayEquation(r){return /[=≈≤≥≠∝]/.test(r.text)&&(r.text.length>=11||r.html.includes("<mfrac")||r.html.includes("<msqrt"))||r.text.length>=22}
function readableMathProse(s,blocks=false){s=String(s);let out="",last=0;for(const r of readingMathRanges(s)){out+=esc(s.slice(last,r.start))+equationHTML(r,blocks&&displayEquation(r));last=r.end}return out+esc(s.slice(last))}

const READING_MATH_EXACT={"P(A|B)=P(A∩B)/P(B)":"P(A|B)=\\frac{P(A∩B)}{P(B)}","P(A|B)=P(B|A)P(A)/P(B)":"P(A|B)=\\frac{P(B|A)P(A)}{P(B)}","P(statistics|finance)=15/30=0.5":"P(\\text{statistics}|\\text{finance})=\\frac{15}{30}=0.5","P(finance|statistics)=15/40=0.375":"P(\\text{finance}|\\text{statistics})=\\frac{15}{40}=0.375","hν=|E_i−E_f|":"hν=|E_i−E_f|","|z|²=a²+b²":"|z|^2=a^2+b^2","|α|²+|β|²=1":"|α|^2+|β|^2=1","|ψ⟩=α|0⟩+β|1⟩":"|ψ⟩=α|0⟩+β|1⟩","|+⟩=(|0⟩+|1⟩)/√2":"|+⟩=\\frac{|0⟩+|1⟩}{\\sqrt{2}}","|A∪B|=|A|+|B|−|A∩B|":"|A∪B|=|A|+|B|−|A∩B|","√(x²)=|x|":"\\sqrt{x^2}=|x|","1≤|c|<10":"1≤|c|<10","|x−3|≤2":"|x−3|≤2","P=|ψ₁+ψ₂|²":"P=|ψ_1+ψ_2|^2","|ψ₁+ψ₂|²":"|ψ_1+ψ_2|^2","x=[−b±√(b²−4ac)]/(2a)":"x=\\frac{−b±\\sqrt{b^2−4ac}}{2a}","u(ν)=8πν²k_BT/c³":"u(ν)=\\frac{8πν^2 k_B T}{c^3}","u(ν)=8πhν³/[c³(exp(hν/k_BT)−1)]":"u(ν)=\\frac{8πhν^3}{c^3(\\exp(\\frac{hν}{k_B T})−1)}","hν/(k_BT)":"\\frac{hν}{k_B T}","hν≪k_BT":"hν≪k_B T","hν/kBT":"\\frac{hν}{k_B T}","hν/k_BT":"\\frac{hν}{k_B T}","kBT≈.026":"k_B T≈0.026","S_T=S₀ exp[(r−σ²/2)T+σ√T Z]":"S_T=S_0\\exp[(r−\\frac{σ^2}{2})T+σ\\sqrt{T}Z]","S_T=S₀ exp[(μ−σ²/2)T+σ√T Z]":"S_T=S_0\\exp[(μ−\\frac{σ^2}{2})T+σ\\sqrt{T}Z]","P(X=k)=C(n,k)p^k(1−p)^(n−k)":"P(X=k)=C(n,k)p^k(1−p)^{n−k}","P(X=k)=e^(−λ)λ^k/k!":"P(X=k)=\\frac{e^{−λ}λ^k}{k!}","C(n,k)=n!/[k!(n−k)!]":"C(n,k)=\\frac{n!}{k!(n−k)!}","P(no successes)=0.8⁵=0.32768":"P(\\text{no successes})=0.8^5=0.32768","P(at least one)=0.67232":"P(\\text{at least one})=0.67232","P(no calls)=e^(−2)≈0.1353":"P(\\text{no calls})=e^{−2}≈0.1353","P(X>k)":"P(X>k)","Var(Z)=a²Var(X)+b²Var(Y)+2abCov(X,Y)":"\\op{Var}(Z)=a^2\\op{Var}(X)+b^2\\op{Var}(Y)+2ab\\op{Cov}(X,Y)","Var(X)=E[X²]−E[X]²":"\\op{Var}(X)=E[X^2]−E[X]^2","Z₂=ρZ₁+√(1−ρ²)ε":"Z_2=ρZ_1+\\sqrt{1−ρ^2}ε","wᵀΣw":"w^TΣw","ΔP/P≈−D_mod Δy":"\\frac{ΔP}{P}≈−D_{mod}Δy","h*=Cov(ΔS,ΔF)/Var(ΔF)=ρσ_S/σ_F":"h^*=\\frac{\\op{Cov}(ΔS,ΔF)}{\\op{Var}(ΔF)}=\\frac{ρσ_S}{σ_F}","S₀u^j d^(N−j)":"S_0u^j d^{N−j}","C₀=(qC_u+(1−q)C_d)/R":"C_0=\\frac{qC_u+(1−q)C_d}{R}","V₀=[qV_u+(1−q)V_d]/R":"V_0=\\frac{qV_u+(1−q)V_d}{R}","C_node=[qC_up+(1−q)C_down]/R":"C_{node}=\\frac{qC_{up}+(1−q)C_{down}}{R}","qS_u+(1−q)S_d=RS₀":"qS_u+(1−q)S_d=RS_0","C−P=S₀−Ke^(−rT)":"C−P=S_0−Ke^{−rT}","C−P=S₀e^(−qT)−Ke^(−rT)":"C−P=S_0e^{−qT}−Ke^{−rT}","C−P=S₀−KD(0,T)":"C−P=S_0−KD(0,T)","max(0,S₀−Ke^−rT)≤C≤S₀":"\\op{max}(0,S_0−Ke^{−rT})≤C≤S_0","max(0,Ke^−rT−S₀)≤P≤Ke^−rT":"\\op{max}(0,Ke^{−rT}−S_0)≤P≤Ke^{−rT}","S_T+max(K−S_T,0)=max(S_T,K)":"S_T+\\op{max}(K−S_T,0)=\\op{max}(S_T,K)","E_n≈−13.6/n²":"E_n≈\\frac{−13.6}{n^2}","E_n=−13.6/n²":"E_n=\\frac{−13.6}{n^2}","1/λ=R_H(1/n_f²−1/n_i²)":"\\frac{1}{λ}=R_H(\\frac{1}{n_f^2}−\\frac{1}{n_i^2})","2Re(ψ₁*ψ₂)":"2\\op{Re}(ψ_1^*ψ_2)","ΔxΔp≥ℏ/2":"ΔxΔp≥\\frac{ℏ}{2}","[x,p]=iℏ":"[x,p]=iℏ","J=∫F dt":"J=\\int F\\,dt","W=Fd cosθ":"W=Fd\\cos θ","x(t)=A cos(ωt+φ)":"x(t)=A\\cos(ωt+φ)","y(x,t)=A cos(kx−ωt+φ)":"y(x,t)=A\\cos(kx−ωt+φ)","I=I₀cos²θ":"I=I_0\\cos^2θ","λ_max T≈2.898×10⁻³":"λ_{max}T≈2.898×10^{−3}","log_b(x)=y":"\\op{log}_b(x)=y","log₂8=3":"\\op{log}_2 8=3","log₁₀0.01=−2":"\\op{log}_{10}0.01=−2","t=ln2/ln1.05≈14.21":"t=\\frac{\\op{ln}2}{\\op{ln}1.05}≈14.21","ln2/ln1.08≈9.01":"\\frac{\\op{ln}2}{\\op{ln}1.08}≈9.01","ln2/k":"\\frac{\\op{ln}2}{k}","NOT(A AND B)=(NOT A) OR (NOT B)":"¬(A∧B)=(¬A)∨(¬B)","NOT(A OR B)=(NOT A) AND (NOT B)":"¬(A∨B)=(¬A)∧(¬B)"};

Object.assign(READING_MATH_EXACT,{"v=v₀+at":"v=v_0+at","x=x₀+v₀t+½at²":"x=x_0+v_0t+\\frac{1}{2}at^2","FV=PV e^(rT)":"FV=PV e^{rT}","FV=PV exp(rT)":"FV=PV\\exp(rT)","P=C−S₀+Ke^−.05≈10−100+95.12=5.12":"P=C−S_0+Ke^{−0.05}≈10−100+95.12=5.12","E(eV)≈1240/λ(nm)":"E(\\text{eV})≈\\frac{1240}{λ(\\text{nm})}","eV=p²/(2m)":"eV=\\frac{p^2}{2m}","λ=h/√(2meV)":"λ=\\frac{h}{\\sqrt{2meV}}","λ=h/√(2mK)":"λ=\\frac{h}{\\sqrt{2mK}}","a^m a^n=a^(m+n)":"a^m a^n=a^{m+n}","a^m/a^n=a^(m−n)":"\\frac{a^m}{a^n}=a^{m−n}","sum=A XOR B":"\\text{sum}=A⊕B","carry=A AND B":"\\text{carry}=A∧B","25% of 16=4":"25\\%×16=4","17% of 300=10%+5%+2%=30+15+6=51":"(10%+5%+2%)×300=30+15+6=51","×150=5400":"×150=5400","×100÷4":"×100÷4","×1000÷8":"×1000÷8","×100÷2":"×100÷2","λL/d=(5×10⁻⁷×2)/(2.5×10⁻⁴)=0.004":"\\frac{λL}{d}=\\frac{5×10^{−7}×2}{2.5×10^{−4}}=0.004","λL/d":"\\frac{λL}{d}","λ_n=2L/n":"λ_n=\\frac{2L}{n}","f_n=nv/(2L)":"f_n=\\frac{nv}{2L}","v=fλ=ω/k":"v=fλ=\\frac{ω}{k}","k=2π/λ":"k=\\frac{2π}{λ}","c=1/√(ε₀μ₀)":"c=\\frac{1}{\\sqrt{ε_0μ_0}}","eV_stop=K_max":"eV_{stop}=K_{max}","eV_s=K_max":"eV_s=K_{max}","ln X~N(m,s²)":"\\op{ln} X∼N(m,s^2)","X=F⁻¹(U)":"X=F^{−1}(U)","p̂±1.96SE":"\\hat{p}±1.96\\op{SE}","√[p̂(1−p̂)/n]":"\\sqrt{\\frac{\\hat{p}(1−\\hat{p})}{n}}","Q1−1.5 IQR":"Q_1−1.5\\op{IQR}","Q3+1.5 IQR":"Q_3+1.5\\op{IQR}","IQR=Q3−Q1":"\\op{IQR}=Q_3−Q_1","speedup=1/[(1−p)+p/N]":"\\text{Speedup}=\\frac{1}{(1−p)+\\frac{p}{N}}","F=−dU/dx":"F=−\\frac{dU}{dx}","w·r=0.4×0.05+0.6×(−0.02)=0.008":"w·r=0.4×0.05+0.6×(−0.02)=0.008","1.05^t=2":"1.05^t=2"});
Object.assign(READING_MATH_EXACT,{"v₀t":"v_0t","FV=PV e^(rT)":"FV=PV e^{rT}","FV=PV exp(rT)":"FV=PV\\exp(rT)","FV=PV e^rT":"FV=PV e^{rT}","PV=FV/(1+r)^T":"PV=\\frac{FV}{(1+r)^T}","FV=PV(1+j/m)^(mT)":"FV=PV(1+\\frac{j}{m})^{mT}","F₀=S₀e^((r−q)T)":"F_0=S_0e^{(r−q)T}","F₀=S₀e^((r_d−r_f)T)":"F_0=S_0e^{(r_d−r_f)T}","f_t=e^(−rτ)(F_t−K)":"f_t=e^{−rτ}(F_t−K)","Δ=(C_u−C_d)/(S_u−S_d)=20/40=.5":"Δ=\\frac{C_u−C_d}{S_u−S_d}=\\frac{20}{40}=0.5","Δ=(V_u−V_d)/(S_u−S_d)":"Δ=\\frac{V_u−V_d}{S_u−S_d}","q=(R−d)/(u−d)":"q=\\frac{R−d}{u−d}","z=(x−μ)/σ":"z=\\frac{x−μ}{σ}","Z=(X−μ)/σ":"Z=\\frac{X−μ}{σ}","SE=s/√n":"SE=\\frac{s}{\\sqrt{n}}","σ/√n":"\\frac{σ}{\\sqrt{n}}","√(a²+d)≈a+d/(2a)":"\\sqrt{a^2+d}≈a+\\frac{d}{2a}","√(a²+b)≈a+b/(2a)":"\\sqrt{a^2+b}≈a+\\frac{b}{2a}","r=A/P−1":"r=\\frac{A}{P}−1","x=(c−b)/a":"x=\\frac{c−b}{a}","x=F/(p−v)":"x=\\frac{F}{p−v}","x=(y−a)/b":"x=\\frac{y−a}{b}","w=(m−y)/(x−y)":"w=\\frac{m−y}{x−y}","ω=√(k/m)":"ω=\\sqrt{\\frac{k}{m}}","F=−kx":"F=−kx","U=½kx²":"U=\\frac{1}{2}kx^2","K=½mv²":"K=\\frac{1}{2}mv^2","p=√(2mK)":"p=\\sqrt{2mK}","λ=h/p":"λ=\\frac{h}{p}","ν₀=Φ/h":"ν_0=\\frac{Φ}{h}","λ₀≈1240/Φ=539":"λ_0≈\\frac{1240}{Φ}=539","λ=h/√(2meV)":"λ=\\frac{h}{\\sqrt{2meV}}","λ=h/√(2mK)":"λ=\\frac{h}{\\sqrt{2mK}}","eV=p²/(2m)":"eV=\\frac{p^2}{2m}","X=−ln(U)/λ":"X=\\frac{−\\op{ln}(U)}{λ}","F⁻¹(U)":"F^{−1}(U)","λ_max T≈2.898×10⁻³":"λ_{max}T≈2.898×10^{−3}","λL/d":"\\frac{λL}{d}"});
delete READING_MATH_EXACT["v₀t"];
function readingMathRanges(s){
 const exact=[];for(const [raw,formula] of Object.entries(READING_MATH_EXACT)){let start=-1;while((start=s.indexOf(raw,start+1))>=0){
  if(start>0&&/[\p{L}\p{N}_]/u.test(s[start-1])&&/[\p{L}\p{N}_]/u.test(raw[0]))continue;
  const end=start+raw.length;if(end<s.length&&/[\p{L}\p{N}_]/u.test(s[end])&&/[\p{L}\p{N}_]/u.test(raw.at(-1)))continue;
  const html=mathMarkup(formula).replace(/^<math[^>]*>/,"").replace(/<\/math>$/,"");exact.push({start,end,text:raw,html,exact:true})
 }}
 const automatic=automaticMathRanges(s);const preferred=exact.filter(e=>!automatic.some(a=>a.start<=e.start&&a.end>=e.end&&a.end-a.start>e.end-e.start&& !/[=≈≤≥≠]/.test(e.text)));const all=[...preferred.sort((a,b)=>(b.end-b.start)-(a.end-a.start)),...automatic],out=[];
 for(const r of all){if(out.some(x=>x.start<r.end&&x.end>r.start))continue;
  // A curated expression is preferred over any overlapping heuristic parse.
  if(!r.exact&&preferred.some(x=>x.start<r.end&&x.end>r.start))continue;out.push(r)}
 return out.sort((a,b)=>a.start-b.start)
}
