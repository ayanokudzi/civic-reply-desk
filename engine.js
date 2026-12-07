/* Civic Reply Desk, deterministic D0 prototype v1.0. No network calls. */
const CivicDesk = (() => {
  const templates = [
    ["T35","DOC",/entitlement card|replacement card|duplicate card/i,"appointment confirmed",
     "To replace your card, submit {evidence} with your application. Submit it at {office} on {date}."],
    ["T06","DOC",/collect.*certificate|pick up.*certificate|ready for collection|certificate.*collect/i,"ready for collection",
     "Your certificate is ready. Bring {evidence} to {office} from {date} to collect it."],
    ["T17","DOC",/document order|certificate order|ordered certificate/i,"in preparation",
     "Your document order is in preparation at {office}. The confirmed update date is {date}. Wait for the {evidence} before travelling."],
    ["T34","DOC",/archival record|extract from the register|history of.*payments/i,"appointment confirmed",
     "To request the historical extract, specify the {evidence} on your request. Submit it at {office} on {date}."],
    ["T16","BEN",/benefit decision|stage.*benefit application|status.*benefit application/i,"under review",
     "Your benefits file is under review at {office}. Expect a {evidence} by the recorded date of {date}."],
    ["T21","BEN",/child allowance|paperwork.*parent.*allowance/i,"appointment confirmed",
     "For the child allowance, bring ID and {evidence}. Bring the documents to {office} on {date} for assessment."],
    ["T22","BEN",/low-income support|assess my means/i,"appointment confirmed",
     "For low-income support, the officer assesses {evidence} for each household member. Bring your income records to {office} on {date}."],
    ["T23","BEN",/caregiver allowance|look after.*medical paperwork/i,"appointment confirmed",
     "For the caregiver allowance, you need a {evidence}. Submit it with your application at {office} on {date}."],
    ["T24","BEN",/senior transport pass|discounted bus card/i,"appointment confirmed",
     "For the senior transport pass, the minimum age is {evidence}. Bring proof of age to {office} on {date}."],
    ["T04","BEN",/apply for benefits|benefit application|start claiming/i,"appointment confirmed",
     "To open a benefits application, complete the {evidence} and include your supporting documents. File them at {office} on {date}."],
  ];
  function draft(request, facts) {
    const review = reason => ({state:"Manual review", reason, template:"", text:""});
    if (!request.trim()) return review("Enter the citizen’s question.");
    if (/appeal|refus(e|al)|am i (eligible|entitled)|do i qualify|can i qualify/i.test(request)) {
      return review("An officer must review personal entitlement or an appeal.");
    }
    const match = templates.find(([id,dept,pattern]) => dept === facts.department && pattern.test(request));
    if (!match) return review("No matching template. Read the citizen’s request and compose a reply.");
    if (!["reference","office","date","evidence"].every(k=> typeof facts[k]==="string" && facts[k].trim())) {
      return review("The case file is incomplete. Verify the missing information before drafting.");
    }
    if (facts.status !== match[3]) return review("The verified file status does not support the suggested reply.");
    const text=match[4].replace(/\{(\w+)\}/g,(_,key)=>facts[key]);
    return {state:"Officer review",reason:"Check every part of the question against the file, then edit and sign.",template:match[0],text:"File "+facts.reference+". "+text};
  }
  return {draft,version:"1.0",templates};
})();
if (typeof module !== "undefined") module.exports = CivicDesk;
