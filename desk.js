const el = id => document.getElementById(id);
let current, candidate;
function log(action,reply="") {
  const entries=JSON.parse(localStorage.getItem("civic-desk-log-v1")||"[]");
  entries.push({id:current.id,time:new Date().toISOString(),action,reply});
  localStorage.setItem("civic-desk-log-v1",JSON.stringify(entries)); historyList();
}
function historyList(){
  el("audit").replaceChildren();
  const entries=JSON.parse(localStorage.getItem("civic-desk-log-v1")||"[]").filter(x=>x.id===current.id);
  const rows=entries.length?entries.slice(-3).map(x=>x.time.slice(11,19)+" UTC · "+x.action+(x.reply?" — "+x.reply:"")):["Registered · assigned to the Documents and Certificates Department"];
  for(const text of rows){const li=document.createElement("li");li.textContent=text;el("audit").append(li);}
}
function clearDraft(){
  candidate=null;el("tools").hidden=true;el("reply").disabled=true;el("reply").value="";
  el("check").checked=false;el("sign").disabled=true;el("status").textContent="Awaiting a draft";
  el("reason").textContent="Check the proposed reply against the question and the case record.";
}
function loadCase(index){
  current=cases[index];clearDraft();el("case").textContent=current.id+" · "+current.channel;
  el("question").value=current.question;el("facts").replaceChildren();
  for (const [k,v] of Object.entries(current.facts)){
    const dt=document.createElement("dt"),dd=document.createElement("dd");
    dt.textContent=({date:"Verified date",evidence:"Required item",department:"Department"})[k]||k[0].toUpperCase()+k.slice(1);
    dd.textContent=v;el("facts").append(dt,dd);
  }
  document.querySelectorAll("[data-i]").forEach((b,i)=>b.classList.toggle("active",i===index));historyList();
}
document.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>loadCase(Number(b.dataset.i)));
el("question").oninput=clearDraft;
el("prepare").onclick=()=>{
  clearDraft();candidate=CivicDesk.draft(el("question").value,current.facts);
  el("status").textContent=candidate.state+(candidate.template?" · "+candidate.template:"");
  el("reason").textContent=candidate.reason;el("reply").value=candidate.text;
  el("reply").disabled=!candidate.text;el("tools").hidden=!candidate.text;
  log(candidate.template?"Prepared "+candidate.template:"Queued for manual reply: "+candidate.reason);
};
function checkSign(){el("sign").disabled=!(candidate && el("check").checked && el("reply").value.trim());}
el("check").onchange=checkSign;el("reply").oninput=()=>{el("check").checked=false;checkSign();};
el("sign").onclick=()=>{
  if(el("sign").disabled)return;
  log("Signed in this browser", el("reply").value.trim());
  el("status").textContent="Signed local copy";el("reason").textContent="The reviewed text is in the case history. Delivery is simulated.";
  el("tools").hidden=true;el("reply").disabled=true;candidate=null;
};
el("return").onclick=()=>{
  log("Returned by officer for manual reply",el("reply").value);
  clearDraft();el("status").textContent="Queued for manual reply";el("reason").textContent="The officer keeps ownership. The rejected draft stays in the case history.";
};
loadCase(0);
