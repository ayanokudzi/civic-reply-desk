const fs=require("node:fs");
const path=require("node:path");
const readline=require("node:readline");
const cases=require("./cases.js");
const {draft}=require("./engine.js");
const cli=readline.createInterface({input:process.stdin,output:process.stdout});
let item, proposal, phase="select";
const logPath=path.join(__dirname,"local-audit.jsonl");
function wrap(text){
  let line="";
  for(const word of text.split(/\s+/)){if((line+" "+word).length>76){console.log(line);line="";}line+=(line?" ":"")+word;}
  if(line)console.log(line);
}
function log(action,text){
  const row={id:item.id,time:new Date().toISOString(),action,text};
  fs.appendFileSync(logPath,JSON.stringify(row)+"\n",{mode:0o600});
}
function menu(){
  phase="select";console.log("\nFILES   1  Certificate collection   2  Conflicting letters   3  Two topics");
  cli.setPrompt("Open a file [1/2/3] or quit [q] > ");cli.prompt();
}
console.log("CIVIC REPLY DESK   /   Officer console   /   Local training registry");
menu();
cli.on("line",line=>{
  const cmd=line.trim();
  if(cmd==="q"){cli.close();process.stdin.pause();return;}
  if(phase==="select"){
    if(!["1","2","3"].includes(cmd)){menu();return;}
    item=cases[Number(cmd)-1];proposal=null;
    console.log("\n"+item.id+"   /   "+item.channel+"   /   Documents and Certificates");
    console.log("\nCITIZEN");wrap(item.question);
    console.log("\nVERIFIED FILE");wrap([item.facts.reference,item.facts.status,item.facts.office,item.facts.date,item.facts.evidence].join("  |  "));
    phase="prepare";cli.setPrompt("Prepare a draft [Enter] > ");cli.prompt();return;
  }
  if(phase==="prepare"){
    proposal=draft(item.question,item.facts);
    if(!proposal.text){log("Manual review",proposal.reason);wrap(proposal.reason);menu();return;}
    log("Prepared "+proposal.template,proposal.text);
    console.log("\nOFFICER REVIEW   /   "+proposal.template);wrap(proposal.text);
    phase="review";cli.setPrompt("Sign checked copy [s] / edit [e] / return to officer [r] > ");cli.prompt();return;
  }
  if(phase==="edit"){
    if(cmd){proposal.text=cmd;console.log("\nREVISED DRAFT");wrap(cmd);}
    phase="review";cli.setPrompt("Sign checked copy [s] / edit [e] / return to officer [r] > ");cli.prompt();return;
  }
  if(cmd==="e"){phase="edit";cli.setPrompt("Enter the revised reply > ");cli.prompt();return;}
  if(cmd==="s"){log("Signed local copy",proposal.text);console.log("\nSIGNED LOCAL COPY   /   Officer approval recorded. Delivery is simulated.");menu();return;}
  if(cmd==="r"){log("Queued for manual reply",proposal.text);console.log("\nMANUAL REPLY QUEUE   /   Officer retains the file. Rejected draft logged.");menu();return;}
  cli.prompt();
});
