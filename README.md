# Civic Reply Desk
Team 13 · Case 07 · Civic Services Agency · D0 release 1.0

## Run the live demo
Unzip the archive. Open a terminal in the directory containing this README. With Node.js 18 or later installed, run **one command**:

```
node demo.cjs
```

No packages, API keys, cloud service or network connection are needed. The console opens immediately. It creates a local history in this writable directory. On Windows, macOS or Linux use the same command. To quit, type q and press Enter. The video uses this console.

1. Enter **1**, then press Enter at “Prepare a draft”. Read the pickup place, date and ID. Enter **s** to confirm that you checked the copy and sign it locally.
2. Enter **2**, then Enter. The previous letter is stale. Compare the new draft with the verified Riverside pickup record. Enter **s**.
3. Enter **3**, then Enter. The citizen mentions a valid card but needs a historical record. The suggestion is T35, a card replacement. Enter **r**. Show the manual queue and the rejected draft in local-audit.jsonl. Do not sign this example.

For an editable browser workspace run `node start.cjs` and visit http://127.0.0.1:7130. Select a case, edit its question, prepare the draft, check or edit it, and explicitly sign or return it. The browser uses its own local case history. A registry adapter provides three fixed case files. Both interfaces use the same ten-template engine. The training registry and local signature stand in for agency systems. There is no outbound delivery.

## Product boundary and versions
D0 uses rules and reviewed-by-the-author template rewrites; these are training examples awaiting departmental approval. No model, vendor calls, remote token spend or routing automation. The officer owns every decision. D1 with a local model is a later option from Assignment 5. Template families: BEN T04/16/21/22/23/24 and DOC T06/17/34/35. The first pilot departments and these ten template IDs are implementation choices for this submission. The other seven departments retain their current process.

Real deployments would need authenticated officers, actual signed records, controlled access, business continuity and independently reviewed rule text. Local JSONL and browser storage simulate those integrations. The fixture EVIDENCE field stands in for facts an officer has verified; available case data does not include the actual application register. Training case files simulate the required item, office and actionable date. No citizen identifiers are used.
 
## Frozen evaluation and limits
See evidence/results.csv for both scores and fingerprints, evidence/frozen-scores.csv and pilot-scores.csv for every verdict. The fixture pack and pass rule were set before the first release score. No matcher changes after that score. Use the holdout only for final evaluation, never for tuning. To reproduce the published results with the same engine and immutable fixtures, run `node evaluate.cjs`. It verifies the dataset SHA-256 and rewrites only the derived CSVs. The benchmark version is 1.0, pack provenance is synthetic course case 07 (archive period Sep 2024 to Aug 2026).

Each benchmark item is one citizen question plus a synthetic verified record and a reference answer checklist. Pass = correct template + reviewable draft + all required pieces (answer, reference, office, date, required item, next action). Every request counts, including handoffs, and a later officer edit cannot turn a first draft into a pass. Threshold from System Design: at least 92% of 400, or 368. This is a machine-checkable proxy for substantive QA. A separate blinded human review of full letters still needs to validate substantive quality. The 400 cases reuse a small bank of phrasings and vary file details. They are not 400 independently worded citizen letters. Historical templates may answer the wrong question, so their IDs are not a gold standard.

The frozen evaluation covers ten families, 40 fixtures each. Its 365 passes (91.25%) leave it three replies short. All 35 misses safely fell back to the officer. Rare phrasings about the pickup desk (T06, 8), document status (T17, 10), damaged travel credentials (T35, 6) and benefit status (T16, 11) had no matching rule. Examples and expected content are in the fixtures, indexed by failures.csv. The live two-topic demonstration is an additional failure mode outside the single-intent benchmark: a valid card mentioned in passing can outrank an archive request. The reviewer rejects it, and the decision is logged. Next revision: improve synonym handling and require disambiguation when two topics appear; evaluate it on a fresh holdout.

The **simulated pilot** is a separate 100-file batch (10 per family) scored with the identical function. The 4-week pilot scenario runs 2–29 Nov 2026 in Benefits and Documents, with 8 fictional officers. Distinct reference IDs identify these rehearsal files. The date on each file is an operational appointment/update date; it can differ from the pilot intake date. Both batches draw from the same phrase bank. Six phrasings were missed in the pilot versus 35/400 on the frozen test. Its higher score does not establish a production improvement. Rating and quotations in pilot-feedback.csv are simulated. There was no agency deployment, interview or payment.

## Case evidence and economics
evidence/scope-counts.csv counts unique archive request IDs in the two chosen departments with one of the ten selected historical template IDs; trim/case-normalise codes. 1 Sep 2025 to 31 Aug 2026, excluding test IDs, 1,675 of 10,726 civil requests. At the archive's approximate count multiplier of 37.5 that gives about 62,813 covered annual replies. Historical usage is a planning proxy. The archive is already a synthetic course data pack.

Scope economics: at a planning baseline of 34% repeats in covered traffic and a 16% relative reduction, the annual capacity equivalent is 1,675 × 37.5 × .34 × .16 × $14 = $47,838. The 34% comes from a one-off study; neither scoped repeats nor a 90-day impact has been observed. Model assumes one fewer repeat avoids one $14 handling episode and the scoped repeat rate and reduction apply to this volume. First-year allowance $35,000 plus 12 × $672 QA and maintenance = $43,064. Net $4,774 at 16%; minus $19,145 at 8%. Recurring $672 = $480 QA + $192 departmental lead time in Assignment 5. Baseline officer payroll is common to both options. These are values of capacity, not a cash saving. No automatic change in deadline compliance follows from these amounts.

The $35,000 is a proposed ceiling: 10 × 3 person-days × 8 hours × $24 = $5,760 for rewriting; planning allowances $10,000 case integration, $8,000 training, $6,000 evaluation setup, $5,240 contingency. These are estimates, not supplier quotes. 2,500 avoided requests recover setup alone; 3,076 cover all first-year incremental cost. D1 historic scenario at 5 minutes saved is $10,257,642/24 months vs D0 $11,251,128. Linear break-even is about 0.56 minute per eligible reply (70% of 400,000/year, $0.40/min). Stage-2 approval gate is stricter: 5 minutes, safe quality and a credible repeat effect. No GPU purchase or external price assumption is needed for D0.

The EDA used 9,812 deadline-mature requests: 18.7% late by its registration-time and interim-reply definition. In a separate sample of 100 apparently timely answers, 63 missed the citizen's question. An additional text review sampled 12 registered-on-time interim answers from the archive and found no substantive resolution in these 12, including one T11. See interim-review.csv. Small diagnostic, not a population estimate. The 12-item review used distinct annual registry records with parseable ISO dates within the mature window, ≤30 days to answer and T02/T10/T11, seed 713. Its sampling frame of 476 differs slightly from the cleaned EDA's 480.

Source documents: Case 07, exhibits 1–4; Team 13 Pitch and Architecture, cost and requirements zones; Kovyazin EDA report and manual review; instructor feedback; HW6 Demo Day rubric. All benchmark, pilot and scope files used to present results are included here.
