/* ============================================================
   Health Insurance Subrogation: knowledge checks and practical simulations, Days 1 to 5.
   Adds ten sims to window.CS_PRACTICE (see the header of cs-practice.js for the step kinds):
     hs1-check … hs5-check  — Day N Knowledge Check: 20 knowledge questions + 5 process questions
     hs1-sim   … hs5-sim    — Day N Practical Simulation: John Doe's file, worked step by step
   Every fact comes from that day's deck (decks/hs-dayN) and the HS guides in the course; the
   Medicare procurement-cost and common-fund figures follow the general rules in the lien law
   guide. All companies and providers in the case briefs are fictional; the client is always John Doe.
   ============================================================ */
Object.assign(window.CS_PRACTICE, {

  /* ---------------------------------------------------------- Day 1 */
  "hs1-check": {
    title: "Day 1 Knowledge Check",
    intro: "Twenty questions on Day 1 (the jargon, what health insurance subrogation is, when to open it, how to protect the client, the LOR and HIPAA), then five on the workflow.",
    scenarios: [
      {
        title: "Knowledge questions",
        brief: ["Answer each question as you would on a new injury file."],
        steps: [
          { t: "choice", q: "What is health insurance subrogation?", options: [
            { a: "The client asking their own health plan to pay a bill the provider sent them", fb: "That's an ordinary claim. Subrogation runs the other way: the plan asks to be paid back by the party responsible." },
            { a: "The health insurer asking the third party (or its insurance) to reimburse the medical expenses it paid for its insured, when that party is legally accountable for the injury", ok: true, fb: "Right. The key words are legally accountable: someone else caused the injury, so the plan wants its money back out of the recovery." },
            { a: "A provider billing the client for the difference between its charge and what insurance paid", fb: "That's a balance bill. Subrogation is the insurer seeking reimbursement for what it paid." },
            { a: "The health insurer refusing to pay because another party caused the accident", fb: "The plan usually pays first, then seeks reimbursement. It doesn't simply refuse." }
          ] },
          { t: "choice", q: "On a case note you see \"PHI\". What does it stand for?", options: [
            { a: "Primary Health Insurer", fb: "Not on the jargon list. PHI is Protected Health Information, which HIPAA protects." },
            { a: "Personal Health Insurance", fb: "Close, but PHI is Protected Health Information: records, bills and other identifying health details." },
            { a: "Protected Health Information", ok: true, fb: "Right. PHI is what HIPAA protects, and we handle it every day: records, bills, lien ledgers." }
          ] },
          { t: "choice", q: "What is the health insurance subrogation lien?", options: [
            { a: "A list of all the payments the health insurance made", ok: true, fb: "Right. It's the itemized record of what the plan paid and wants back. You compare each line against the client's treatment." },
            { a: "The total of every provider's full billed charges", fb: "The lien lists what the plan paid, which is usually a discounted amount, not the gross bills." },
            { a: "The client's unpaid balances with each provider", fb: "Those are provider balances. The subrogation lien is the plan's own payments." }
          ] },
          { t: "choice", q: "For a client who is not on Medicare, when do you initiate subrogation?", options: [
            { a: "On every file at intake, whatever treatment there was", fb: "That's the Medicare rule. For other clients, there must be a hospital visit and use of health insurance." },
            { a: "Only after the case settles and the plan sends a lien", fb: "Too late. Setting up the HI subro claim happens early in the case workflow, not at the end." },
            { a: "Only when the client was seen at a hospital or related facility and has used their health insurance", ok: true, fb: "Right. Both must be true. With no hospital visit, or no use of health insurance, there's generally nothing for the plan to claim back." }
          ] },
          { t: "choice", q: "Your new client is on Medicare but says all his treatment was paid by his auto policy. What do you do?", options: [
            { a: "Initiate Medicare subrogation as soon as the case is set up", ok: true, fb: "Right. Medicare clients are the exemption: subrogation is initiated at case setup whether or not they treated under Medicare." },
            { a: "Skip Medicare: it paid nothing", fb: "Medicare clients are exempt from the hospital-and-health-insurance test. Open it at setup, every time." },
            { a: "Wait to see whether Medicare sends a lien", fb: "Don't wait. Medicare subrogation is initiated as soon as the case is set up." }
          ] },
          { t: "choice", q: "The client has no health insurance and a large hospital bill. What do you check first?", options: [
            { a: "Tell the client to pay the bill in full now", fb: "The deck's path is emergency Medicaid first, then the attorney liens option." },
            { a: "Ask the defendant's insurer to pay the hospital directly", fb: "That isn't the path taught. Check emergency Medicaid, then ask the case manager about attorney liens." },
            { a: "Whether the client can apply for emergency Medicaid; if not, ask the case manager whether the bill can go under Attorney Liens, with a reduction requested at settlement", ok: true, fb: "Right. Decide on a path early and document it. Don't leave an uninsured hospital bill unaddressed." }
          ] },
          { t: "choice", who: "Subrogation analyst", line: "It would help if you sent me the at-fault driver's auto insurance and claim number.", q: "What do you do?", options: [
            { a: "Send it: the analyst is entitled to it", fb: "Refrain. If the plan has those details it may notify the defendant's carrier, which can lead to a lien on the file." },
            { a: "Don't volunteer it. If the plan truly requires it, that's a deliberate decision to make, and you escalate to your supervisor or attorney", ok: true, fb: "Right. Releasing the defendant's auto insurance details is a decision, not something you hand over on request." },
            { a: "Give the claim number but not the carrier's name", fb: "Neither goes out by default. Refrain, and escalate if the plan says it needs them." }
          ] },
          { t: "choice", q: "What must go to the subrogation department together with the LOR?", options: [
            { a: "The client's itemized medical records", fb: "Records may come later. The LOR goes with a signed HIPAA form." },
            { a: "A copy of the police report", fb: "Not what the deck teaches. The LOR goes with a signed HIPAA form, so the plan can share the client's health information with us." },
            { a: "The defendant's insurance details", fb: "Never by default: refrain from sharing those." },
            { a: "A signed HIPAA form", ok: true, fb: "Right. The LOR says we represent the client; the signed HIPAA lets the plan share PHI with us. Then confirm they received it." }
          ] },
          { t: "choice", q: "Why should medical bills go to the health insurance as soon as possible?", options: [
            { a: "Providers often have a limited time from the DOL (typically 30 to 90 days) to submit a claim; a late bill can be denied for timely filing and leave the client with the full charge", ok: true, fb: "Right. Getting the insurance details to providers early protects the client." },
            { a: "Because the health plan pays more on older bills", fb: "There's no such rule. The risk is a timely filing denial." },
            { a: "It doesn't matter: the bills can always wait for the settlement", fb: "Providers aren't obligated to wait, and a late submission can be denied for timely filing." }
          ] },
          { t: "choice", q: "Which HIPAA rule sets the standards for safeguarding electronic PHI (ePHI)?", options: [
            { a: "The Privacy Rule", fb: "The Privacy Rule sets standards for medical records and PHI generally. ePHI has its own rule." },
            { a: "The Enforcement Rule", fb: "That governs how violations are investigated and penalized by the HHS Office for Civil Rights." },
            { a: "The Breach Notification Rule", fb: "That covers who must be notified after a breach of unsecured PHI." },
            { a: "The Security Rule", ok: true, fb: "Right. It keeps ePHI confidential, accurate (integrity) and available: portal downloads, emailed ledgers, scanned records." }
          ] },
          { t: "choice", q: "A client took an ambulance and saw an ER physician who ordered X-rays. How many bills should you typically expect?", options: [
            { a: "One: the hospital bill covers everything", fb: "Each provider bills separately. Expect the ambulance, the hospital, the ER physician and radiology." },
            { a: "Four: ambulance, hospital, emergency room physician and radiology", ok: true, fb: "Right. Each comes from a different provider and may be billed to health insurance separately, so each can end up on the lien." },
            { a: "Two: the ambulance and the hospital", fb: "You're missing the ER physician and the radiology for the X-rays." }
          ] },
          { t: "choice", q: "If unsecured PHI is breached, who must the covered entity or business associate notify?", options: [
            { a: "Only the client's attorney", fb: "The rule names the affected individuals, HHS and sometimes the media." },
            { a: "Nobody, if it was an accident", fb: "Accidental or not, a breach of unsecured PHI triggers the Breach Notification Rule." },
            { a: "The affected individuals, the U.S. Department of Health and Human Services (HHS), and sometimes the media, depending on the breach's size", ok: true, fb: "Right. That's the Breach Notification Rule." }
          ] },
          { t: "choice", q: "Who investigates and penalizes HIPAA violations under the Enforcement Rule?", options: [
            { a: "The HHS Office for Civil Rights (OCR)", ok: true, fb: "Right. HIPAA has an enforcer, and violations are investigated." },
            { a: "The client's health plan", fb: "Plans are covered entities that must comply. Enforcement belongs to the HHS Office for Civil Rights." },
            { a: "The Centers for Medicare & Medicaid Services (CMS)", fb: "CMS runs Medicare and Medicaid. HIPAA enforcement is the HHS Office for Civil Rights." }
          ] },
          { t: "choice", q: "Under HIPAA's civil penalties, what is the most that can be charged in a year for identical violations?", options: [
            { a: "$50,000.00", fb: "$50,000 is the top of the per-violation range ($100 to $50,000). The annual maximum for identical violations is $1.5 million." },
            { a: "$250,000.00", fb: "That's the top criminal penalty (with up to 10 years) for offenses with personal gain or malicious intent. The civil annual maximum is $1.5 million." },
            { a: "$1,500,000.00", ok: true, fb: "Right. $100 to $50,000 per violation, up to $1.5 million a year for identical violations." }
          ] },
          { t: "choice", q: "On the jargon list, what does MCO stand for?", options: [
            { a: "Medical Claims Office", fb: "Not on the list. MCO is a Managed Care Organization." },
            { a: "Managed Care Organization", ok: true, fb: "Right. You'll meet MCOs again with Medicaid, where a plan may be managed through an MCO." },
            { a: "Medicare Coordination Office", fb: "Not on the list. MCO is a Managed Care Organization." }
          ] },
          { t: "choice", q: "Why is the Letter of Representation (LOR) essential in health insurance subrogation?", options: [
            { a: "It establishes the attorney-client relationship and directs all communications to the attorney", ok: true, fb: "Right. It's the formal document saying the firm represents the client, so the plan deals with us." },
            { a: "It authorizes the plan to pay the provider", fb: "Payment isn't what the LOR does. It establishes that we represent the client." },
            { a: "It sets the amount of the lien", fb: "The plan's payments set the lien. The LOR establishes our representation." }
          ] },
          { t: "choice", q: "What does the Medical Representation Letter ask a provider to do?", options: [
            { a: "Treat the client on a lien until the case settles", fb: "Providers aren't obligated to treat on a lien. The letter is about representation, billing and records." },
            { a: "Send its bill to the defendant's insurer", fb: "Not in the sample. It asks the provider to deal with the firm on the client's treatment and billing." },
            { a: "Place the firm's name on the chart, give the exact amount of the bills and any balance owing, and send a copy of the records (a HIPAA authorization is enclosed)", ok: true, fb: "Right. It authorizes the firm to act on the client's treatment, billing and claims with that provider." }
          ] },
          { t: "choice", q: "Who does HIPAA's Privacy Rule apply to?", options: [
            { a: "Only hospitals", fb: "Wider than that: providers, plans and clearinghouses, and their business associates." },
            { a: "Healthcare providers, health plans and clearinghouses (Covered Entities), and their Business Associates who handle PHI", ok: true, fb: "Right. When we handle PHI on a client's behalf, the same care applies." },
            { a: "Only the patient", fb: "The patient has rights under it. The duties fall on covered entities and business associates." }
          ] },
          { t: "choice", q: "For what purposes may Covered Entities and Business Associates use or disclose PHI?", options: [
            { a: "Any purpose, once it's in their files", fb: "No. Only for permissible purposes." },
            { a: "Only for marketing, with a notice", fb: "Not on the list. Treatment, payment, healthcare operations, or with the individual's authorization." },
            { a: "Treatment, payment, healthcare operations, or when the individual authorizes it", ok: true, fb: "Right. That's why the signed HIPAA matters: it's the client's authorization for the plan to share PHI with us." }
          ] },
          { t: "choice", q: "How long can a medical provider's bill take to be paid by health insurance and show on the subrogation lien?", options: [
            { a: "Up to 30 days", ok: true, fb: "Right. A missing bill on an early lien may simply not have been processed yet. Allow the time, then follow up." },
            { a: "Same day", fb: "Plan for up to 30 days before a bill reflects on the lien." },
            { a: "At least a year", fb: "Far too long. The deck says up to 30 days." }
          ] }
        ]
      },
      {
        title: "Process questions",
        brief: ["Each question puts you mid-file: pick the next step, or put the steps in order."],
        steps: [
          { t: "order", proc: true, q: "Put these stages of the case workflow in order.", items: [
            "Intake",
            "Send LOR",
            "Open the 3P / 1P claim",
            "Set up the HI subro claim",
            "Records and bills acquisition",
            "Lien, if there is any"
          ] },
          { t: "choice", proc: true, q: "You've just sent the LOR with the signed HIPAA to the subrogation department. What's the next step?", options: [
            { a: "Wait for the lien to arrive", fb: "Sending isn't receiving. Confirm first." },
            { a: "Confirm the department received it, and note who confirmed and when", ok: true, fb: "Right. If you don't confirm, you may find out months later that no file was opened." },
            { a: "Send the defendant's insurance details so they can open a file", fb: "Refrain from sharing those. Confirm receipt of the LOR." }
          ] },
          { t: "choice", proc: true, q: "Intake is done. The client went to the ER and used her health insurance. What do you do before you open the HI subro claim?", options: [
            { a: "Check both conditions on the file (hospital visit, health insurance used) and note what you found", ok: true, fb: "Right. Check, then note it, then open the claim." },
            { a: "Wait until treatment ends", fb: "Setting up the HI subro claim happens early, while the client is still treating." },
            { a: "Ask the defendant's insurer whether it will pay the hospital", fb: "Not part of opening subrogation. Check the two conditions and note them." }
          ] },
          { t: "choice", proc: true, q: "You're about to email a lien ledger with PHI to the analyst. What's the last step before you click Send?", options: [
            { a: "Remove the client's name from the subject line", fb: "The real risk is the wrong recipient. Double-check the address." },
            { a: "Double-check every recipient", ok: true, fb: "Right. A misdirected email with records attached is how a breach process starts." },
            { a: "Copy the client so they know", fb: "That adds another recipient to check. Verify who it's going to." }
          ] },
          { t: "choice", proc: true, q: "On an early call you remind the client to give every provider his health insurance information. What do you do next?", options: [
            { a: "Nothing: it was only a reminder", fb: "Note it. The file should show the client was told." },
            { a: "Call each provider and pay their bills", fb: "That isn't the step. Note on the file that you gave the reminder." },
            { a: "Note on the file that you gave the reminder", ok: true, fb: "Right. A simple note shows the client was told, and whoever picks up the file knows it was done." }
          ] }
        ]
      }
    ]
  },

  "hs1-sim": {
    title: "Day 1 Practical Simulation",
    intro: "John Doe's new file, from the intake call to the first lien and his calls about bills. Today's date moves with the file; every date is in the brief.",
    scenarios: [
      {
        title: "Opening the file",
        brief: ["Intake call, 09/16/2026. Client: John Doe · Date of loss: 09/14/2026 · Rear-ended at a stop light",
          "Desert Valley EMS took him to Summit Ridge Medical Center. The ER physician ordered X-rays (Summit Ridge Imaging).",
          "He showed his card at the hospital: Silverline Health Plan · Member ID SHP302918 · Group 4410",
          "No MedPay or PIP on his auto policy."],
        steps: [
          { t: "fields", q: "Write the Notes entry recording your subrogation decision on this file (what you checked, and what you did).", fields: [
            { label: "Notes entry", re: "^(?=.*summit ridge)(?=.*silverline)(?=.*(initiat|open|set up|setup)).*$", answer: "Client seen at Summit Ridge Medical Center and used Silverline Health Plan. HI subro initiated." }
          ] },
          { t: "choice", who: "John Doe", line: "I gave the hospital my Silverline card, so I'm all set, right?", q: "What do you tell him?", options: [
            { a: "Yes, the hospital will pass it on to everyone", fb: "Don't count on it. Each provider bills separately and needs the insurance information." },
            { a: "Give his Silverline information to every provider from that visit (the ambulance company, the ER physician and radiology) without delay; each bills separately", ok: true, fb: "Right. When providers have the insurance details, bills are processed on time. Note on the file that you gave the reminder." },
            { a: "He doesn't need to give it to anyone: the firm will pay the providers", fb: "That isn't what the deck teaches. Prompt him to share his insurance with providers." }
          ] },
          { t: "order", q: "Put today's subrogation tasks on John's file in order.", items: [
            "Check the file: hospital visit and health insurance used",
            "Send the LOR with the signed HIPAA to Silverline's subrogation department",
            "Confirm Silverline received the LOR",
            "Note who confirmed it and when",
            "Allow up to 30 days for the bills to show on the lien"
          ] },
          { t: "fields", q: "You email the LOR with the signed HIPAA to Silverline. Write the subject line (client's name - insurance provider - type of letter).", fields: [
            { label: "Subject line", re: "^john doe - silverline( health plan)? - (lor|letter of representation)( (with|and|&) (signed )?hipaa)?$", answer: "John Doe - Silverline Health Plan - LOR with HIPAA" }
          ] },
          { t: "choice", who: "Silverline subrogation analyst", line: "We'd open the file faster with the at-fault driver's carrier and claim number.", q: "What do you do?", options: [
            { a: "Give it: faster is better for John", fb: "If the plan has those details it may notify the defendant's carrier, which can lead to a lien on the file. Refrain." },
            { a: "Don't share it. Offer what helps (John's injuries, treatment and facilities), and if Silverline says it truly requires the auto details, take that decision to your supervisor or attorney", ok: true, fb: "Right. Releasing the defendant's auto insurance details is a decision, not something you hand over on request." },
            { a: "Tell the analyst you'll send it once the case settles", fb: "Don't promise it. Refrain, and escalate if the plan says it can't proceed without it." }
          ] },
          { t: "choice", who: "Silverline subrogation analyst", line: "Which of John's claims are from the accident?", q: "What do you give the analyst?", options: [
            { a: "Nothing: it's the plan's job to sort it out", fb: "Help the analyst help you: the better the information, the more accurate the lien." },
            { a: "The defendant's auto insurance and claim number", fb: "Refrain from sharing the defendant's auto insurance details." },
            { a: "John's injuries, his treatment and the facilities: Desert Valley EMS, Summit Ridge Medical Center, the ER physician and Summit Ridge Imaging, all on 09/14/2026", ok: true, fb: "Right. That helps the analyst identify the accident-related care, so the lien is accurate and you spend less time disputing charges later." }
          ] },
          { t: "fields", q: "On 09/30/2026 you call Silverline. Dana in the subrogation department confirms the LOR and HIPAA were received; reference SR55120. Write the Notes entry.", fields: [
            { label: "Notes entry", re: "^(?=.*0?9/30/(20)?26)(?=.*dana)(?=.*(receiv|confirm))(?=.*sr ?55120).*$", answer: "09/30/2026 Called Silverline subrogation. Dana confirmed the LOR and HIPAA were received. Ref SR55120." }
          ] }
        ]
      },
      {
        title: "The first lien",
        brief: ["Silverline Health Plan · Subrogation lien itemization · dated 10/05/2026 · Member: John Doe · Ref SR55120",
          "09/14/2026 Desert Valley EMS · billed $1,850.00 · paid $1,120.40",
          "09/14/2026 Summit Ridge Medical Center · billed $9,600.00 · paid $4,310.75",
          "09/14/2026 Summit Ridge ER Physicians · billed $1,400.00 · paid $562.00",
          "Not listed: Summit Ridge Imaging (X-rays, 09/14/2026, billed $780.00)."],
        steps: [
          { t: "number", q: "What is Silverline's lien amount on this itemization?", answer: 5993.15, tol: 0.01, unit: "$", fb: "$1,120.40 + $4,310.75 + $562.00 = $5,993.15. The lien is what the plan paid, not what the providers billed." },
          { t: "number", q: "John asks how much less Silverline paid than the three providers billed. What do you tell him?", answer: 6856.85, tol: 0.01, unit: "$", fb: "$12,850.00 billed − $5,993.15 paid = $6,856.85. Health insurance pays a discounted amount, which is why using his coverage shrinks what has to be paid back." },
          { t: "choice", q: "Summit Ridge Imaging isn't on the lien. What do you do?", options: [
            { a: "Nothing: a smaller lien is better for John", fb: "A bill that should be on the lien will show up later. Find out why it's missing." },
            { a: "Check whether Summit Ridge Imaging has John's Silverline information; if it does, allow time (bills can take up to 30 days to be paid and show on the lien) and follow up", ok: true, fb: "Right. Providers can only bill insurance they know about, and processing takes time." },
            { a: "Tell John to pay the $780.00 himself", fb: "The goal is for the bill to go to health insurance, not for John to carry it." }
          ] },
          { t: "fields", q: "Save the lien and write the Notes entry (the date of the lien, the amount, and what's still pending).", fields: [
            { label: "Notes entry", re: "^(?=.*silverline)(?=.*\\$?5,?993\\.15)(?=.*(imaging|radiology|x-?rays?)).*$", answer: "Received Silverline lien dated 10/05/2026: $5,993.15. Summit Ridge Imaging (X-rays) not on the lien yet; following up." }
          ] }
        ]
      },
      {
        title: "John calls about a bill",
        brief: ["10/21/2026. John calls the office.",
          "He has a full-balance statement from Summit Ridge Imaging for $780.00 and is worried about his credit."],
        steps: [
          { t: "choice", who: "John Doe", line: "The X-ray place sent me a bill for the whole $780. Do I have to pay it?", q: "What do you check first?", options: [
            { a: "Tell him to pay it today so it doesn't go to collections", fb: "Paying is one option, but first check whether the bill ever went to insurance." },
            { a: "Whether Summit Ridge Imaging has John's Silverline information and has billed it", ok: true, fb: "Right. Clients get bills directly when the provider doesn't know which insurance to bill. (On a file with MedPay or PIP, also check whether it already paid.)" },
            { a: "Tell him to ignore it until the case settles", fb: "A full-balance statement may mean the bill never went to insurance. Follow up now." }
          ] },
          { t: "choice", who: "John Doe", line: "Can't all my doctors just wait until my case settles?", q: "How do you answer?", options: [
            { a: "Yes, every provider has to wait for the settlement", fb: "Not true. Providers aren't obligated to treat on a lien or to wait for payment." },
            { a: "Tell him the firm will pay the providers now", fb: "That's not what the deck teaches. Set expectations and prompt him to give providers his insurance." },
            { a: "Explain that we don't have relationships with all providers, and providers aren't obligated to treat on a lien or wait until the case is resolved; share his insurance with them without delay", ok: true, fb: "Right. Setting this expectation early avoids surprises. Note on the file that you gave the reminder." }
          ] },
          { t: "choice", who: "John Doe", line: "How do I keep these bills from hurting my credit?", q: "What do you share?", options: [
            { a: "Options to consider: pay the bill promptly, enter a payment plan, negotiate directly with the provider, or wait and pay from the settlement proceeds", ok: true, fb: "Right. Present them as options for John to consider, not instructions." },
            { a: "Tell him to stop answering calls from providers", fb: "Not one of the tips. Offer the options the deck lists." },
            { a: "Tell him to apply for Medicaid even though he has health insurance", fb: "The Medicaid tip is for clients without health insurance." }
          ] },
          { t: "choice", q: "You email Summit Ridge Imaging John's Silverline card and HIPAA. Before you click Send, the address has auto-completed to a different company. What do you do?", options: [
            { a: "Send it: the other company will delete it", fb: "That could be a breach of unsecured PHI. Double-check recipients before sending." },
            { a: "Send it and fix it next time", fb: "PHI must be handled securely every time. Check recipients before sending." },
            { a: "Stop, correct the recipient, and if PHI may already have gone to the wrong place, raise it with your supervisor straight away", ok: true, fb: "Right. A misdirected email with records attached is exactly how a breach process starts." }
          ] }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------- Day 2 */
  "hs2-check": {
    title: "Day 2 Knowledge Check",
    intro: "Twenty questions on Day 2 (providers, networks, the types of health insurance, the government programs and ERISA, and the subrogation companies), then five on the workflow.",
    scenarios: [
      {
        title: "Knowledge questions",
        brief: ["Answer each question as you would when sorting out a new lien."],
        steps: [
          { t: "choice", q: "What makes a provider \"in-network\"?", options: [
            { a: "It's close to the client's home", fb: "Network is about contracts, not location." },
            { a: "It has an agreement with the insurance company to offer services at reduced rates, and the plan typically covers a higher percentage of the cost", ok: true, fb: "Right. That agreement is why the plan's payment is lower than the provider's full charge." },
            { a: "It treats patients on a lien", fb: "Treating on a lien has nothing to do with network status." }
          ] },
          { t: "choice", q: "An out-of-network provider was paid by the client's plan at a lower rate. What may the client receive?", options: [
            { a: "A refund from the plan", fb: "No. The provider may bill the client for what insurance didn't pay." },
            { a: "Nothing more: insurance paid", fb: "Out-of-network coverage is less favorable, so there's often a balance left." },
            { a: "A balance bill for the difference between what insurance paid and the provider's charge", ok: true, fb: "Right. So one treatment can mean two claims on the settlement: the plan's lien and the provider's balance." }
          ] },
          { t: "choice", q: "What does a subrogation company do?", options: [
            { a: "Acts on behalf of insurance providers to recover the expenses they covered for the insured's medical treatment", ok: true, fb: "Right. It's usually who sends the lien letter and who we negotiate with." },
            { a: "Pays the client's medical bills when the plan won't", fb: "It collects for the plan; it doesn't pay bills." },
            { a: "Represents the injured client against the at-fault driver", fb: "That's our role. The subrogation company works for the insurer." }
          ] },
          { t: "choice", q: "In the three-way connection, who places the lien on the settlement?", options: [
            { a: "The healthcare provider", fb: "The provider bills the health insurance for the treatment." },
            { a: "The health insurance company's member services", fb: "The insurer pays and may engage a subrogation company to recover." },
            { a: "The client's auto insurer", fb: "Not in this connection. Provider bills the insurer; insurer pays; subrogation company places the lien." },
            { a: "The subrogation company, so the insurer is reimbursed", ok: true, fb: "Right. Provider bills the insurer, the insurer pays and may bring in a subrogation company, and that company places the lien." }
          ] },
          { t: "choice", q: "What does CHIP cover?", options: [
            { a: "Adults 65 and older", fb: "That's Medicare." },
            { a: "Children in low-income families who don't qualify for Medicaid but need affordable coverage", ok: true, fb: "Right. CHIP is the Children's Health Insurance Program." },
            { a: "Military families", fb: "That's TRICARE." }
          ] },
          { t: "choice", q: "Who administers Medicare, and who does it cover?", options: [
            { a: "The states; low-income families", fb: "That describes Medicaid, which is run jointly by federal and state governments." },
            { a: "The Department of Defense; service members", fb: "That's TRICARE." },
            { a: "The federal government through CMS; people 65 and older, younger people with disabilities, and people with end stage renal disease", ok: true, fb: "Right. If a client fits any of these groups, ask about Medicare early." }
          ] },
          { t: "choice", q: "Why must you confirm which state's Medicaid program paid?", options: [
            { a: "Eligibility criteria and benefits can differ across states", ok: true, fb: "Right. A Medicaid file in one state may not work like one in another." },
            { a: "Medicaid is the same everywhere, so it doesn't matter", fb: "It's joint federal-state, and eligibility and benefits differ by state." },
            { a: "Only Nevada has Medicaid", fb: "Every state has a Medicaid program; the rules differ." }
          ] },
          { t: "choice", q: "A lien letter mentions ERISA. What does that tell you?", options: [
            { a: "It's a government program like Medicaid", fb: "ERISA is a federal law about private industry plans, not a government program." },
            { a: "It's an individual plan bought on the Marketplace", fb: "ERISA covers employer-provided plans." },
            { a: "The plan is employer-provided: ERISA (1974) is the federal law setting minimum standards for pension and health plans in private industry", ok: true, fb: "Right. Flag it: the kind of employer plan can affect the reimbursement rules." }
          ] },
          { t: "choice", q: "An older letter on the file is from Equian; a newer one is from Optum. What do you do?", options: [
            { a: "Add both to the net sheet as separate liens", fb: "Equian is now part of Optum. Don't assume two liens." },
            { a: "Confirm with the vendor whether it's the same claim before adding anything to the net sheet", ok: true, fb: "Right. Several vendor names (Equian, Ingenix) lead back to Optum." },
            { a: "Ignore the older letter", fb: "Don't ignore it. Confirm whether it's the same claim." }
          ] },
          { t: "choice", q: "How do you find out which subrogation company manages the lien for a client's health plan?", options: [
            { a: "Ask the defendant's insurer", fb: "No. The deck says to contact the provider, meaning the health insurance company." },
            { a: "Wait for a lien letter to arrive", fb: "Be proactive. Call and ask." },
            { a: "Guess from the carrier's name", fb: "Many insurers outsource. The company you negotiate with is often not the one on the card." },
            { a: "Contact the health insurance company and ask, and write down who you spoke with, the vendor's name and any reference number", ok: true, fb: "Right. Always identify who is actually handling the recovery before you send anything." }
          ] },
          { t: "choice", q: "The client says his health insurance comes through his job. What type of plan is it, and why does it matter?", options: [
            { a: "An individual and family plan: he's the one covered", fb: "Through his job means the employer provides it: employer-sponsored." },
            { a: "Employer-sponsored: the kind of employer plan can affect the reimbursement rules, so note it straight away", ok: true, fb: "Right. Employer plans often cover the employee and family, with the employer paying part of the premium." },
            { a: "A government program", fb: "Coverage through an employer is employer-sponsored, not a government program." }
          ] },
          { t: "choice", q: "The client bought his plan himself on Healthcare.gov. What kind of coverage is this?", options: [
            { a: "An individual and family plan", ok: true, fb: "Right. Bought through the Marketplace or a private insurer, often subsidized based on income." },
            { a: "An employer plan", fb: "Healthcare.gov is for people shopping without employer coverage." },
            { a: "Medicaid", fb: "Healthcare.gov is the federal marketplace for buying plans." }
          ] },
          { t: "choice", q: "The client's wife is retired Army, and the family is covered through the military. What do you ask about?", options: [
            { a: "Whether Medicare paid", fb: "Military coverage points to TRICARE." },
            { a: "Nothing: military coverage never seeks repayment", fb: "Ask whether TRICARE paid, and make it part of intake." },
            { a: "Whether TRICARE paid for any treatment", ok: true, fb: "Right. TRICARE, run by the Department of Defense, covers active-duty members, retirees and their families." }
          ] },
          { t: "choice", q: "The client's plan is a short-term health plan. What do you check?", options: [
            { a: "Nothing: short-term plans don't pay accident claims", fb: "They may pay. They're temporary and less comprehensive." },
            { a: "Whether the employer pays part of the premium", fb: "The key fact for a short-term plan is its coverage period." },
            { a: "The coverage dates against the date of the accident and the dates of treatment", ok: true, fb: "Right. Coverage is for a limited time, so it may cover some of the care but not all." }
          ] },
          { t: "choice", q: "A young, healthy client has a catastrophic plan. What should you expect on the plan's payment list?", options: [
            { a: "Much of the smaller treatment shows as the client's own responsibility, because of the high deductible", ok: true, fb: "Right. Low premium, high deductible, built to protect against major health events." },
            { a: "The plan paid everything", fb: "Catastrophic plans have high deductibles." },
            { a: "Higher payments than other plans", fb: "Low premium, high deductible: the plan often pays less of the smaller treatment." }
          ] },
          { t: "choice", q: "A lien letter comes from a company writing \"on behalf of\" the client's health plan. Who is it most likely to be?", options: [
            { a: "A collection agency for one of the providers", fb: "It says it acts for the plan, so it's asserting the plan's lien." },
            { a: "A specialized subrogation firm working for the plan, so treat it as the plan's lien", ok: true, fb: "Right. These firms focus solely on subrogation, often for many insurers. The name on the lien letter is often a vendor, not the carrier." },
            { a: "The defendant's insurer", fb: "The defendant's insurer doesn't assert the health plan's lien." }
          ] },
          { t: "choice", q: "The client's card says Blue Cross Blue Shield. Why note which BCBS company it is?", options: [
            { a: "BCBS is one national company, so it doesn't matter", fb: "BCBS is a federation of 36 independent companies." },
            { a: "Only BCBS plans have subrogation", fb: "Many plans have subrogation. The point is that BCBS isn't one company." },
            { a: "BCBS is a federation of 36 independent companies covering different regions, and the regional company that paid is the one you'll deal with on the lien", ok: true, fb: "Right. A Blue Cross plan in one state is run by a different company than in another." }
          ] },
          { t: "choice", q: "What is the difference between a premium and a deductible?", options: [
            { a: "The premium is the monthly cost of insurance; the deductible is what you pay out of pocket before insurance covers costs", ok: true, fb: "Right. A deductible the client paid is the client's own money, not the plan's, so it shouldn't be on the plan's lien." },
            { a: "They are the same thing", fb: "They're different: one is the monthly cost, the other is paid out of pocket before coverage starts." },
            { a: "The deductible is the monthly cost; the premium is paid per visit", fb: "It's the other way round." }
          ] },
          { t: "choice", q: "A letter on the file is from Ingenix Subrogation Services. What should you know?", options: [
            { a: "It's a government recovery unit", fb: "Ingenix is a private vendor." },
            { a: "It's part of the Optum group, so check it isn't the same claim as an Optum letter", ok: true, fb: "Right. Equian and Ingenix both lead back to Optum." },
            { a: "It only handles workers' compensation", fb: "It focuses on healthcare cost recovery, as part of Optum." }
          ] },
          { t: "choice", q: "When the client is represented, who does the subrogation company subrogate against?", options: [
            { a: "Only the client personally", fb: "It recovers from the at-fault insurance, or from the law firm that resolved the case." },
            { a: "The client's employer", fb: "Not in the deck. The at-fault insurance or the law firm that resolved the case." },
            { a: "The at-fault party's insurance, or the law firm that resolved the case", ok: true, fb: "Right. That's why the lien lands on our desk: we resolve it from the settlement." }
          ] }
        ]
      },
      {
        title: "Process questions",
        brief: ["Each question puts you mid-file: pick the next step, or put the steps in order."],
        steps: [
          { t: "order", proc: true, q: "Put the subrogation process in order.", items: [
            "Insurance payment: the plan pays the covered medical expenses",
            "Subrogation process: the plan's subrogation department identifies a liable party and tasks the subrogation company",
            "Claim recovery: the subrogation company pursues the claim by negotiation or litigation",
            "Settlement or judgment: the recovered funds reimburse the original insurer"
          ] },
          { t: "choice", proc: true, q: "A lien letter arrives from a vendor you've never heard of, for a plan that's already on the file. What's your first step?", options: [
            { a: "Add it to the net sheet", fb: "Not yet. Confirm who it is and whether it's the same claim." },
            { a: "Contact the health insurance company to confirm the vendor handles its recovery, and note who you spoke with and the reference number", ok: true, fb: "Right. Identify who is actually handling the recovery before you send anything or count anything." },
            { a: "Send the vendor the settlement figures", fb: "There's no reason to send figures to a company you haven't confirmed." }
          ] },
          { t: "choice", proc: true, who: "Subrogation negotiator", line: "Let's talk about the lien once the case settles.", q: "What do you prepare before that call?", options: [
            { a: "Nothing: they set the number", fb: "Come prepared. Subrogation companies are measured on what they recover." },
            { a: "The settlement amount, the itemized payments, and the reasons a reduction is fair", ok: true, fb: "Right. A clean, documented file gives the client a better chance of a fair result." },
            { a: "The defendant's claim number", fb: "Not what you need. Prepare the settlement amount, the itemized payments and your reasons." }
          ] },
          { t: "choice", proc: true, q: "The case has settled and the vendor has agreed a figure. What closes out the lien?", options: [
            { a: "Pay it and close the file the same day", fb: "Get the written confirmation that the lien is resolved first." },
            { a: "Give the money to the client to pay the vendor", fb: "The lien is paid from the settlement through our office." },
            { a: "Pay the agreed amount from the settlement and get written confirmation that the lien is resolved", ok: true, fb: "Right. Don't close the file without that confirmation." }
          ] },
          { t: "choice", proc: true, q: "An out-of-network provider treated the client. You're gathering balances before settlement. What do you request?", options: [
            { a: "The plan's lien for what it paid, and the provider's balance for the rest of its charge", ok: true, fb: "Right. One treatment, two claims on the settlement." },
            { a: "Only the plan's lien", fb: "An out-of-network provider may also hold a balance." },
            { a: "Only the provider's full charge", fb: "The plan paid part. Get the plan's lien and the provider's balance." }
          ] }
        ]
      }
    ]
  },

  "hs2-sim": {
    title: "Day 2 Practical Simulation",
    intro: "John Doe's file: work out what each network status means in dollars, find out who is really collecting, then pay the claims off from the settlement.",
    scenarios: [
      {
        title: "In and out of network",
        brief: ["Client: John Doe · Date of loss: 06/03/2026",
          "Health insurance: Granite Peak Health, through John's job at Ridgeline Supply",
          "EOB · Lakeview Orthopedic Group (out-of-network) · charged $4,800.00 · Granite Peak paid $2,150.00",
          "EOB · Harbor Physical Therapy (in-network) · contracted amount $1,900.00 · applied to deductible $750.00 (John paid) · Granite Peak paid the rest",
          "Granite Peak's lien letter lists Harbor Physical Therapy at $1,900.00."],
        steps: [
          { t: "fields", q: "Write the Notes entry recording John's health insurance and its type.", fields: [
            { label: "Notes entry", re: "^(?=.*granite peak)(?=.*(employer|job|work)).*$", answer: "Health insurance: Granite Peak Health, employer-sponsored through John's job at Ridgeline Supply." }
          ] },
          { t: "number", q: "What balance bill may Lakeview send John?", answer: 2650, tol: 0.01, unit: "$", fb: "$4,800.00 − $2,150.00 = $2,650.00: the difference between the provider's charge and what insurance paid." },
          { t: "number", q: "For Harbor Physical Therapy, what should Granite Peak's lien show?", answer: 1150, tol: 0.01, unit: "$", fb: "$1,900.00 − $750.00 = $1,150.00. The $750.00 deductible was John's own money, so the lien should reflect only what the insurer actually paid." },
          { t: "choice", q: "The lien letter shows Harbor at $1,900.00. What do you do?", options: [
            { a: "Accept it: the plan knows what it paid", fb: "The EOB shows John paid $750.00 of it. The lien should be the plan's payments only." },
            { a: "Ask Granite Peak to correct the Harbor line to $1,150.00, with the EOB showing the $750.00 deductible John paid, and get the corrected figure in writing", ok: true, fb: "Right. The lien is a list of what the plan paid. John's deductible isn't the plan's money." },
            { a: "Subtract it on the net sheet and say nothing", fb: "Get the plan to correct its lien, in writing. The net sheet follows the plan's corrected figure." }
          ] },
          { t: "number", q: "With Harbor corrected, what is the total that could sit against John's settlement from these two providers (Granite Peak's lien plus Lakeview's balance)?", answer: 5950, tol: 0.01, unit: "$", fb: "Lien: $2,150.00 + $1,150.00 = $3,300.00. Plus Lakeview's balance of $2,650.00 = $5,950.00. Account for both when you gather balances before settlement." }
        ]
      },
      {
        title: "Who is collecting?",
        brief: ["10/14/2026. A lien letter arrives from Keystone Recovery Services, \"on behalf of Granite Peak Health\" · Ref KRS20931 · claims $3,300.00",
          "An older letter on the file, from Bramble Cost Containment, claims $2,150.00 for Lakeview Orthopedic Group, 06/05/2026.",
          "You call Granite Peak member services. Tara tells you Keystone handles their subrogation and has absorbed Bramble."],
        steps: [
          { t: "choice", q: "What do you do with Keystone's letter?", options: [
            { a: "Forward it to John: it's a collection letter", fb: "It says it acts for Granite Peak, so it's the health plan's lien, and we handle it." },
            { a: "Treat it as the plan's lien: log the reference number and request the itemized payments", ok: true, fb: "Right. The name on the lien letter is often a vendor, not the carrier." },
            { a: "Ignore it: Keystone isn't the insurer", fb: "Vendors assert the plan's rights. Log it and respond." }
          ] },
          { t: "fields", q: "Write the Notes entry for your call with Granite Peak member services.", fields: [
            { label: "Notes entry", re: "^(?=.*tara)(?=.*keystone)(?=.*krs ?20931).*$", answer: "10/14/2026 Called Granite Peak member services, spoke with Tara: subrogation handled by Keystone Recovery Services (absorbed Bramble). Ref KRS20931." }
          ] },
          { t: "choice", q: "What about Bramble's $2,150.00 letter?", options: [
            { a: "List it on the net sheet next to Keystone's, to be safe", fb: "Counting the same claim twice takes money from the client. Confirm first." },
            { a: "Throw it away: Keystone replaced Bramble", fb: "Keep every letter. Confirm whether it's the same claim." },
            { a: "Confirm with Keystone whether Bramble's Lakeview claim is the same claim as the one in its $3,300.00 before adding anything to the net sheet", ok: true, fb: "Right. When a vendor has joined another group, letters under two names can lead back to one claim." }
          ] },
          { t: "number", q: "Keystone confirms Bramble's Lakeview claim is already in its $3,300.00. What single Granite Peak figure goes on the net sheet?", answer: 3300, tol: 0.01, unit: "$", fb: "$3,300.00 ($2,150.00 Lakeview + $1,150.00 Harbor). Adding Bramble's $2,150.00 on top would have counted the same claim twice." },
          { t: "choice", who: "Keystone Recovery Services", line: "Can you send us the at-fault driver's policy so we can go after them directly?", q: "What do you do?", options: [
            { a: "Send it: it saves John money", fb: "Refrain from sharing the defendant's auto insurance details; if a release is needed, it's a decision for your supervisor or attorney." },
            { a: "Decline to volunteer it, and tell them the lien will be resolved from the settlement through our office; escalate if they say they can't proceed without it", ok: true, fb: "Right. When the client is represented, the vendor can recover from the law firm that resolves the case." },
            { a: "Tell them to ask John", fb: "John is represented: communications come to us. And the defendant's details aren't shared by default." }
          ] }
        ]
      },
      {
        title: "Paying off the claims",
        brief: ["John's case has settled.",
          "Keystone's letter of 11/20/2026 agrees to accept $2,800.00 in full satisfaction of Granite Peak's lien.",
          "Lakeview Orthopedic Group's letter of 11/21/2026 agrees to accept $2,000.00 for John's balance."],
        steps: [
          { t: "number", q: "How much goes out of the settlement to resolve these two claims?", answer: 4800, tol: 0.01, unit: "$", fb: "$2,800.00 to Keystone + $2,000.00 to Lakeview = $4,800.00, against the $5,950.00 you started with." },
          { t: "order", q: "Put the steps to close out Keystone's lien in order.", items: [
            "Get Keystone's agreed figure in writing",
            "Update the net sheet with the agreed figure",
            "Pay Keystone from the settlement through our office",
            "Get written confirmation that the lien is resolved",
            "Close the lien on the file"
          ] },
          { t: "choice", who: "John Doe", line: "Why does my insurance company get paid before I do?", q: "How do you explain it?", options: [
            { a: "Granite Peak paid his medical bills, and because another driver was at fault, it has the right to be reimbursed from the recovery before he receives the remaining funds", ok: true, fb: "Right. That's how subrogation works after a car accident: the recovery first repays the health insurer." },
            { a: "It's the firm's policy to pay insurers first", fb: "It isn't a firm preference. The insurer has a right to be reimbursed from the recovery." },
            { a: "He doesn't have to: he can keep the money and the plan can bill him", fb: "Wrong. The lien is resolved from the settlement before funds go to John." }
          ] },
          { t: "fields", q: "Write the Notes entry once Keystone is paid and confirms in writing.", fields: [
            { label: "Notes entry", re: "^(?=.*keystone)(?=.*\\$?2,?800(\\.00)?)(?=.*(resolved|satisfied|confirm|release)).*$", answer: "Paid Keystone Recovery Services $2,800.00 from the settlement. Written confirmation that Granite Peak's lien is resolved saved to the file." }
          ] },
          { t: "choice", who: "Keystone Recovery Services", line: "Payment received, thanks. We'll mail the release in a few weeks.", q: "What do you do before closing the lien?", options: [
            { a: "Close the lien on the file now", fb: "Not until you have the written confirmation that the lien is resolved." },
            { a: "Ask for the written confirmation that the lien is resolved, set a follow-up, and keep the lien open until it arrives", ok: true, fb: "Right. Don't close the file without that confirmation." },
            { a: "Pay them again to be safe", fb: "The lien is paid. What's missing is the written confirmation." }
          ] }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------- Day 3 */
  "hs3-check": {
    title: "Day 3 Knowledge Check",
    intro: "Twenty questions on Day 3 (the Notice of Lien, the HI Subro workflow steps 1 to 9, the final lien and the subrogation lien ledger), then five on the workflow.",
    scenarios: [
      {
        title: "Knowledge questions",
        brief: ["Answer each question as you would while working a health subrogation file."],
        steps: [
          { t: "choice", q: "A Notice of Lien arrives from the client's health plan. What do you do with it?", options: [
            { a: "Pay it: it's the final amount", fb: "A notice isn't the final amount; it tells us the plan has an interest." },
            { a: "Treat it as an official claim on the recovery: log it, save it to the file and update your lien tracking", ok: true, fb: "Right. It means the plan may have paid accident claims and expects to be reimbursed when the case concludes." },
            { a: "Send it to the client to deal with", fb: "The lien is paid from the settlement through our office, so we handle it." }
          ] },
          { t: "choice", q: "Where does step 1 of the HI Subro workflow start?", options: [
            { a: "Calling member services", fb: "That's step 3." },
            { a: "Generating the Letter of Subrogation", fb: "That's step 5." },
            { a: "Checking the intake for the MVA questionnaire", ok: true, fb: "Right. It tells us what the client reported about the accident and treatment." }
          ] },
          { t: "choice", q: "Step 2 is confirming transport. Which questions do you ask?", options: [
            { a: "Was the client taken to a hospital, and which one? By EMS, and which company? Were X-rays or CT scans taken?", ok: true, fb: "Right. Each answer points to a provider whose bills may end up on the lien." },
            { a: "Who was at fault, and what is their insurance?", fb: "Liability is a different part of the case. Step 2 is about transport and imaging." },
            { a: "How much did the client pay at the hospital?", fb: "Step 2 is about where the client went and what was done." }
          ] },
          { t: "choice", q: "Step 4: which details go into the health insurance record in the CMS?", options: [
            { a: "Only the insurance company's name", fb: "Too little. Every letter you generate pulls from these fields." },
            { a: "The defendant's claim number", fb: "Not in the health insurance record." },
            { a: "Insurance type, insured party, the client's name exactly as on the card, the insurance company, member ID and group number; then mark Subro yes, add the subrogation company and update its contact card", ok: true, fb: "Right. Check each against the card: a wrong member ID can stall the set-up for weeks." }
          ] },
          { t: "choice", q: "Step 5: what must the Subrogation LOR state at the top?", options: [
            { a: "How it is being sent: fax, first-class mail and/or email", ok: true, fb: "Right. That line is our record of how and where we sent the request." },
            { a: "The settlement amount", fb: "There's no settlement yet at step 5." },
            { a: "The defendant's insurance", fb: "Never. Only state the sending method and the client's details." }
          ] },
          { t: "choice", q: "Step 7: the subrogation company won't set up a case without first- or third-party insurance information. What can you offer?", options: [
            { a: "The defendant's policy and claim number", fb: "That's the information we avoid sharing." },
            { a: "A lien protection letter, guaranteeing the lien will be settled when the case resolves (approved template)", ok: true, fb: "Right. It's a promise from the firm, so use it only when appropriate and approved." },
            { a: "Nothing: close the subrogation claim", fb: "The lien still exists. Offer the lien protection letter." }
          ] },
          { t: "choice", q: "Step 8: the providers have the insurance information and billed correctly, but their claims aren't on the lien yet. What do you do?", options: [
            { a: "Send a removal request", fb: "Removal is for unrelated claims." },
            { a: "Send an abundance letter", fb: "That's when a bill shows a health insurance payment that's missing from the lien." },
            { a: "Allow more time for processing and request the lien again after a month", ok: true, fb: "Right. Claims take time to process and show on the lien." }
          ] },
          { t: "choice", q: "After the bills have been submitted, you ask for the updated subrogation lien ledger. How long can it take?", options: [
            { a: "Anywhere from 2 weeks to 30 to 60 days", ok: true, fb: "Right. Put a follow-up date on the file so the request isn't lost." },
            { a: "Same day", fb: "Plan for the wait: 2 weeks to 30 to 60 days." },
            { a: "Six months", fb: "The deck gives 2 weeks to 30 to 60 days." }
          ] },
          { t: "choice", q: "The ER physician wants to be paid from the settlement instead of through insurance. What do you do?", options: [
            { a: "Agree, and list the full bill on the disbursement sheet", fb: "The goal is to get the bill through insurance." },
            { a: "After sending the billing letter with the HIPAA and insurance card, ask the ER physician to return the bills to the hospital so the hospital can bill the insurance", ok: true, fb: "Right. That's the deck's instruction for this situation." },
            { a: "Tell the client to pay the physician", fb: "No. Get the bill processed through insurance." }
          ] },
          { t: "choice", q: "When might it be best NOT to request the bills and records behind a lien?", options: [
            { a: "Never: always request everything", fb: "The deck gives an exception. Check with the attorney." },
            { a: "When the bills are under $1,000", fb: "There's no dollar rule. The exception is about policy limits." },
            { a: "When the policy limits have been exceeded and the funds need to be interpleaded; check with the attorney", ok: true, fb: "Right. Whether to request them usually depends on whether you need them for the demand." }
          ] },
          { t: "choice", q: "Step 3: what do you ask when you call the member services number on the back of the card?", options: [
            { a: "How much the lien will be", fb: "Too early. Step 3 is about where and how to send the LOR and HIPAA." },
            { a: "How to send the LOR and HIPAA, whether they handle subrogation themselves, and the particulars to set it up", ok: true, fb: "Right. And never give out the defendant's insurance, claim number or other pertinent information." },
            { a: "Whether they want the at-fault driver's insurance", fb: "Don't offer it: member services only needs what it takes to identify the client and set up the file." }
          ] },
          { t: "choice", q: "Step 7: when do you check that the subrogation company received the letter?", options: [
            { a: "Only when the case settles", fb: "Far too late. You may find no file was ever opened." },
            { a: "Never: a fax confirmation is enough", fb: "Sending is not receiving. Verify with the subrogation company." },
            { a: "Within 15 to 30 days: confirm it was received and a case was set up (the initial lien typically takes 30 days)", ok: true, fb: "Right. If they have no record at day 20, there's time to resend before the delay builds." }
          ] },
          { t: "choice", q: "The final ledger arrives. What do you check first on each line?", options: [
            { a: "The service dates, and that the dates and services link to the incident", ok: true, fb: "Right. Read every line before you accept the total." },
            { a: "Only the total at the bottom", fb: "Read every line. The total is only as good as the lines behind it." },
            { a: "The diagnosis code descriptions only", fb: "Start with the service dates and whether each service links to the incident." }
          ] },
          { t: "choice", q: "What must be in hand before any settlement proceeds go out on a health subrogation lien?", options: [
            { a: "A phone note that the plan agreed", fb: "Never issue proceeds on a phone note. Get the final payoff letter." },
            { a: "The client's OK", fb: "The client's agreement doesn't replace the final payoff letter." },
            { a: "The final payoff letter from the plan or its subrogation company", ok: true, fb: "Right. Never issue settlement proceeds without the final payoff letter." }
          ] },
          { t: "choice", q: "Step 9: you request the final lien. What may some subrogation companies ask for first?", options: [
            { a: "The settlement information", ok: true, fb: "Right. Have it ready, and update the disbursement sheet when the final lien arrives." },
            { a: "A new HIPAA form", fb: "The HIPAA went with the LOR. At step 9 some companies want the settlement information." },
            { a: "The client's medical records", fb: "Not what the deck says. Some companies require the settlement information before sending the final lien." }
          ] },
          { t: "choice", q: "A provider's bill shows a health insurance payment, but that claim isn't on the lien. What do you send?", options: [
            { a: "A request for removal", fb: "Removal takes off an unrelated claim. This one is related and missing." },
            { a: "Nothing: a smaller lien is better", fb: "A paid claim missing now becomes a surprise at the final payoff." },
            { a: "An abundance letter", ok: true, fb: "Right. Send it with the bill that shows the payment, so the claim is added." }
          ] },
          { t: "choice", q: "A provider never got the client's health insurance information. What happens, and what can you do?", options: [
            { a: "The claims won't be processed; the client should give it at the time of service, but if not, we can send the HI information to the provider", ok: true, fb: "Right. Without it, the bill never reaches the plan or the lien." },
            { a: "The plan pays anyway from the provider's records", fb: "The plan can't process a claim it never received." },
            { a: "Nothing: wait for the settlement", fb: "Send the provider the HI information so the bill can be processed." }
          ] },
          { t: "choice", q: "What does the cost-benefit analysis tell you about an unrelated bill on the lien?", options: [
            { a: "Always fight every unrelated bill", fb: "Pick your battles. Some bills cost more in time to remove than they're worth." },
            { a: "Weigh the bill's amount against the work it takes to remove it; some bills aren't worth fighting", ok: true, fb: "Right. Pick your battles, and note why you let one go." },
            { a: "Never question the plan's ledger", fb: "Review it every time. Then decide which removals are worth the work." }
          ] },
          { t: "choice", q: "What is a Final Subrogation Lien Letter?", options: [
            { a: "The firm's letter asking the plan to open a file", fb: "That's the Letter of Subrogation (LOR) at step 5." },
            { a: "A formal letter from the insurer or its vendor that confirms the final amount of the lien and outlines the subrogation claim", ok: true, fb: "Right. Until you have it, any lien amount is only an estimate." },
            { a: "The provider's final bill", fb: "It comes from the insurer side and confirms what the plan wants repaid." }
          ] },
          { t: "choice", q: "You ask for a reduction of the final lien. What are the possible outcomes?", options: [
            { a: "Approved or rejected, nothing else", fb: "There's a third: a counter offer." },
            { a: "Approved, rejected, or a counter offer (a different amount, perhaps with a request for the settlement information)", ok: true, fb: "Right. Whatever the outcome, get it in writing." },
            { a: "The lien is always cut in half", fb: "No set result. Approved, rejected or a counter offer." }
          ] }
        ]
      },
      {
        title: "Process questions",
        brief: ["Each question puts you mid-file: pick the next step, or put the steps in order."],
        steps: [
          { t: "order", proc: true, q: "Put the first six steps of the HI Subro set-up in order.", items: [
            "Check the intake for the MVA questionnaire",
            "Confirm whether the client was transported to the hospital",
            "Call member services for the HI information",
            "Set up the health subro in the CMS",
            "Generate the Letter of Subrogation with the signed HIPAA",
            "Send the letter with the HI card"
          ] },
          { t: "choice", proc: true, q: "The Letter of Subrogation went out 20 days ago and nothing has come back. What's next?", options: [
            { a: "Call the subrogation company to confirm it was received and a case was set up", ok: true, fb: "Right. Step 7, within 15 to 30 days. If there's no record, resend now." },
            { a: "Wait for the final lien at settlement", fb: "Too late to find out no file was opened. Confirm receipt now." },
            { a: "Generate a new letter and send it to a different company", fb: "First confirm with the company you sent it to." }
          ] },
          { t: "choice", proc: true, q: "The initial lien arrives. What do you do first?", options: [
            { a: "Request the final lien", fb: "That's step 9, when the case moves to settlement." },
            { a: "Ask for a reduction", fb: "Reductions come once you have the final lien ledger." },
            { a: "Save it in the health insurance tab, update the lien amount, and compare every claim against the bills", ok: true, fb: "Right. Step 8: hospital, ER physician, radiology, ambulance and the rest must match the bills." }
          ] },
          { t: "choice", proc: true, q: "The case moves to settlement. What's the next step on the HI subro?", options: [
            { a: "Disburse using the last ledger figure", fb: "That's an interim figure. Request the final lien first." },
            { a: "Request the final lien (with the settlement information if they ask), then update the disbursement sheet", ok: true, fb: "Right. Step 9." },
            { a: "Close the HI subro claim", fb: "Not until the final lien is resolved and paid." }
          ] },
          { t: "order", proc: true, q: "The final lien ledger has arrived. Put what follows in order.", items: [
            "Review each line's dates and services against the incident",
            "Request a reduction",
            "Get the outcome in writing",
            "Obtain the final payoff letter",
            "Update the disbursement sheet and disburse"
          ] }
        ]
      }
    ]
  },

  "hs3-sim": {
    title: "Day 3 Practical Simulation",
    intro: "Set up John Doe's HI subrogation in the CMS and send the Letter of Subrogation (steps 1 to 6), confirm and audit the lien (steps 7 and 8), then work the final lien to the payoff (step 9).",
    scenarios: [
      {
        title: "Steps 1 to 6: setting up the claim",
        brief: ["Client: John Doe · Date of loss: 08/21/2026 · Today: 09/02/2026",
          "MVA questionnaire: Red Canyon EMS took John to St. Avalon Regional Hospital; a CT scan was taken.",
          "HI card: Juniper Mutual Health · Member: John Doe · Member ID JMH448120 · Group 77031 · Insurance type: health",
          "Member services: Juniper doesn't handle its own subrogation. Send the LOR and HIPAA to Cobalt Subrogation Group, fax (702) 555-0186."],
        steps: [
          { t: "fields", q: "Step 4. Fill in the health subro fields in the CMS.", fields: [
            { label: "Member ID", re: "^jmh ?448120$", answer: "JMH448120" },
            { label: "Group number", re: "^77031$", answer: "77031" },
            { label: "Subro (yes/no)", re: "^y(es)?$", answer: "Yes" },
            { label: "Subrogation company", re: "^cobalt subrogation group$", answer: "Cobalt Subrogation Group" }
          ] },
          { t: "choice", who: "Juniper member services", line: "Is this from a car accident? Who is the other driver insured with?", q: "What do you say?", options: [
            { a: "Give the carrier's name, but not the claim number", fb: "Neither goes out. Do not provide the defendant's insurance, claim number or other pertinent information." },
            { a: "Say you can't give out the other party's insurance details; you're calling for how to send the LOR and HIPAA and who handles subrogation", ok: true, fb: "Right. Step 3: get what you need to set up the claim, and give nothing about the defendant." },
            { a: "Give it: member services is part of the plan", fb: "Member services is exactly who you don't give it to. Never provide the defendant's details." }
          ] },
          { t: "order", q: "Step 5. Put the Letter of Subrogation tasks in order.", items: [
            "Click Generate (or Regenerate) under Health Insurance Subrogation",
            "Download the letter and read it before sending",
            "Edit the letter: state the sending method at the top and check the enclosure line",
            "Download the HIPAA form from Intake and put the insurance company's name as the provider",
            "Attach the signed HIPAA with Nitro's insert or combine function"
          ] },
          { t: "fields", q: "Step 5. Write the line that goes at the top of the letter, stating how it is sent.", fields: [
            { label: "Top line", re: "^(?=.*(fax|facsimile))(?=.*555 ?- ?0186).*$", answer: "Via facsimile: (702) 555-0186" }
          ] },
          { t: "fields", q: "Step 6. You fax the letter with John's HI card through email. Fill in the To address and the subject line.", fields: [
            { label: "To (fax by email)", re: "^17025550186@metrofax\\.com$", answer: "17025550186@metrofax.com" },
            { label: "Subject line", re: "^john doe - juniper mutual health - (lor with hipaa|letter of subrogation( with hipaa)?)$", answer: "John Doe - Juniper Mutual Health - LOR with HIPAA" }
          ] },
          { t: "fields", q: "Write the Notes entry for what you sent today.", fields: [
            { label: "Notes entry", re: "^(?=.*0?9/0?2/(20)?26)(?=.*cobalt)(?=.*hipaa)(?=.*(fax|faxed)).*$", answer: "09/02/2026 Faxed Letter of Subrogation with signed HIPAA and HI card to Cobalt Subrogation Group at (702) 555-0186." }
          ] }
        ]
      },
      {
        title: "Steps 7 and 8: confirm and audit",
        brief: ["09/22/2026. You call Cobalt. Marcus says the letter was received, but Cobalt won't open a case without the third-party insurance information.",
          "10/06/2026. Cobalt's initial lien for John Doe claims $6,805.78 (ref CSG71402):",
          "08/21/2026 St. Avalon Regional Hospital · $5,240.18",
          "08/21/2026 Red Canyon EMS · $968.00",
          "08/21/2026 St. Avalon Radiology (CT) · $412.60",
          "07/30/2026 Allergy clinic follow-up · $185.00",
          "On the file: Mesa Orthopedics' bill for 09/10/2026 shows Juniper paid $377.50. That claim isn't on the lien."],
        steps: [
          { t: "choice", who: "Cobalt Subrogation Group", line: "We can open the file once you give us the third-party insurance information.", q: "What do you do?", options: [
            { a: "Give them the at-fault carrier and claim number", fb: "Don't share the defendant's insurance details." },
            { a: "Offer a lien protection letter, using the approved template", ok: true, fb: "Right. It guarantees the lien will be settled when the case resolves, without sharing the 3P information." },
            { a: "Close the subrogation claim", fb: "The plan's interest is still there." }
          ] },
          { t: "fields", q: "Write the Notes entry for the 09/22/2026 call.", fields: [
            { label: "Notes entry", re: "^(?=.*0?9/22/(20)?26)(?=.*marcus)(?=.*(receiv|confirm))(?=.*(lien protection|protection letter)).*$", answer: "09/22/2026 Called Cobalt. Marcus confirmed the letter was received; they need 3P info to open a case. Sending a lien protection letter." }
          ] },
          { t: "choice", q: "Step 8. What do you send about the Mesa Orthopedics and allergy clinic lines?", options: [
            { a: "A removal request for Mesa Orthopedics and an abundance letter for the allergy clinic", fb: "It's the other way round: Mesa is paid but missing; the allergy visit predates the accident." },
            { a: "Nothing: accept the lien as it is", fb: "An incomplete lien now can turn into a surprise after funds go out." },
            { a: "An abundance letter for Mesa Orthopedics (with the bill showing Juniper's payment), and a removal request for the 07/30/2026 allergy clinic visit", ok: true, fb: "Right. Paid but missing → abundance letter. Unrelated (before the accident) → removal request." }
          ] },
          { t: "fields", q: "Write the subject lines for the two letters (client's name - insurance provider - type of letter).", fields: [
            { label: "Mesa Orthopedics letter", re: "^john doe - juniper mutual health - abundance letter$", answer: "John Doe - Juniper Mutual Health - Abundance Letter" },
            { label: "Allergy clinic letter", re: "^john doe - juniper mutual health - (request for removal|removal request)$", answer: "John Doe - Juniper Mutual Health - Request for Removal" }
          ] },
          { t: "number", q: "Once Cobalt adds Mesa Orthopedics and removes the allergy clinic visit, what should the lien be?", answer: 6998.28, tol: 0.01, unit: "$", fb: "$6,805.78 + $377.50 − $185.00 = $6,998.28. Save it in the health insurance tab and update the lien amount." },
          { t: "choice", who: "Desert Bloom Emergency Physicians", line: "We'd rather be paid out of John's settlement than bill Juniper.", q: "How do you handle Desert Bloom's request?", options: [
            { a: "After sending Juniper the billing letter with the HIPAA and HI card, ask Desert Bloom to return its bills to the hospital so the hospital can bill the insurance", ok: true, fb: "Right. That's the deck's instruction when an ER physician prefers the settlement." },
            { a: "Agree, and add Desert Bloom's full bill to the disbursement sheet", fb: "The goal is to get the bill through insurance, at the plan's discounted rate." },
            { a: "Tell John to pay Desert Bloom himself", fb: "No. Get the bill processed through insurance." }
          ] }
        ]
      },
      {
        title: "Step 9: the final lien",
        brief: ["11/05/2026. John's case moves to settlement.",
          "Cobalt's final ledger (ref CSG71402) totals $7,094.28: the four corrected lines ($6,998.28) plus",
          "10/02/2026 Summit Dermatology · acne treatment · $96.00",
          "Juniper's reply to your 35% reduction request: \"Denied at 35%. As a show of good faith, the lien is reduced by 30%.\""],
        steps: [
          { t: "fields", q: "Write the subject line for your email requesting the final lien.", fields: [
            { label: "Subject line", re: "^john doe - juniper mutual health - (request for )?(the )?final (subrogation )?lien( request)?$", answer: "John Doe - Juniper Mutual Health - Request for Final Lien" }
          ] },
          { t: "choice", who: "Cobalt Subrogation Group", line: "Before we issue the final lien we need the settlement information.", q: "How do you respond to Cobalt?", options: [
            { a: "Refuse: the lien is none of their business", fb: "Some companies require the settlement information before sending the final lien. Have it ready." },
            { a: "Provide it, as some companies require before sending the final lien, and note what you sent and when", ok: true, fb: "Right. Then update the disbursement sheet when the final lien arrives." },
            { a: "Use the $6,998.28 ledger figure instead and disburse", fb: "That's an interim figure. Never disburse on it." }
          ] },
          { t: "number", q: "The 10/02/2026 dermatology line is unrelated. Once it comes off, what is the final lien before any reduction?", answer: 6998.28, tol: 0.01, unit: "$", fb: "$7,094.28 − $96.00 = $6,998.28. Read every line: dates and services must link to the incident." },
          { t: "number", q: "Apply Juniper's 30% reduction. What is the reduced lien?", answer: 4898.80, tol: 0.01, unit: "$", fb: "$6,998.28 × (1 − 0.30) = $4,898.80. A counter at a lower percentage is still a reduction: get the figure in writing." },
          { t: "fields", q: "The final payoff letter arrives on 11/19/2026 at the reduced figure. Write the Notes entry for the disbursement sheet update.", fields: [
            { label: "Notes entry", re: "^(?=.*\\$?4,?898\\.80)(?=.*(payoff|pay off|pay-off))(?=.*disbursement).*$", answer: "Received Juniper's final payoff letter 11/19/2026: $4,898.80. Updated the disbursement sheet." }
          ] }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------- Day 4 */
  "hs4-check": {
    title: "Day 4 Knowledge Check",
    intro: "Twenty questions on Day 4 (the Collateral Source Rule, Medicare from the Conditional Payment Letter to the final demand, timely filing, hospital liens and Medicaid), then five on the workflow.",
    scenarios: [
      {
        title: "Knowledge questions",
        brief: ["Answer each question as you would on a government-program file."],
        steps: [
          { t: "choice", q: "In Nevada, what does the Collateral Source Rule do?", options: [
            { a: "Lets the defendant pay less because health insurance paid the bills", fb: "That's the opposite. Nevada holds the defendant fully responsible." },
            { a: "Stops defendants reducing their liability by showing the plaintiff got compensation from third parties", ok: true, fb: "Right. That's one reason the health insurer, not the defendant, asks to be paid back from the settlement." },
            { a: "Bans health insurers from asserting liens", fb: "It's about the defendant's liability, not the insurer's lien." }
          ] },
          { t: "choice", q: "How do you open Medicare subrogation?", options: [
            { a: "Send the LOR and HIPAA to Medicare's Coordination of Benefits and Recovery Center, or open a claim in the Medicare portal", ok: true, fb: "Right. And open it early, even if Medicare didn't pay for treatment." },
            { a: "Wait for Medicare to contact the firm", fb: "Medicare needs pertinent information from the firm before it sends a Conditional Payment Letter." },
            { a: "Ask the client's doctor to call Medicare", fb: "The firm opens it, by letter or through the portal." }
          ] },
          { t: "choice", q: "Why are Medicare's payments called \"conditional\"?", options: [
            { a: "They depend on the client paying premiums", fb: "It's about the primary payer, not premiums." },
            { a: "Medicare only pays if the client wins", fb: "Medicare pays first; repayment is what's conditional." },
            { a: "Under the MSP statute, Medicare may pay and then seek reimbursement, so its payments are conditional on locating a primary payer", ok: true, fb: "Right. On our files, the primary payer is usually the liability settlement." }
          ] },
          { t: "choice", q: "If Medicare's lien isn't paid, what can Medicare claim, and from whom?", options: [
            { a: "Only the lien amount, from the client", fb: "It's more, and from more parties." },
            { a: "Up to three times the lien amount (treble damages), from any responsible party, including the defendant's insurer, the client's insurer or the law firm", ok: true, fb: "Right. That's why adjusters require a Medicare letter before settling." },
            { a: "Nothing, once the case is closed", fb: "An unpaid Medicare lien is a risk to the firm, not just the client." }
          ] },
          { t: "choice", q: "A Medicare case settles for $5,000 or less. What option may apply?", options: [
            { a: "Medicare waives its lien entirely", fb: "Not a waiver: a fixed percentage." },
            { a: "Medicare takes 55% of the settlement", fb: "55% is the hospital statutory lien cap. The Fixed % option is 25%." },
            { a: "The Fixed % option: Medicare accepts 25% of the settlement, whatever the size of its lien", ok: true, fb: "Right. It's quite uncommon, so raise it with the attorney when a small Medicare case comes up." }
          ] },
          { t: "choice", q: "For Medicare's final demand, what goes on the settlement detail you send by fax or mail?", options: [
            { a: "The settlement amount, the date of case resolution, Med Pay or PIP (if applicable), the attorney's fees and the member's injuries", ok: true, fb: "Right. Pull them from the settlement documents: the figures must match the closing statement exactly." },
            { a: "Only the settlement amount", fb: "Medicare needs the full detail to work out what it's owed and whether a reduction applies." },
            { a: "The defendant's policy limits and claim number", fb: "Not on the list." }
          ] },
          { t: "choice", q: "A provider chose not to bill Medicare. Twelve months after the date of service the case still hasn't resolved. What happens?", options: [
            { a: "The provider can keep pursuing the client for the full bill", fb: "No. Collection efforts must stop (apart from deductibles and co-pays)." },
            { a: "The provider must stop collection against the patient and the liability carrier, and drop its claims or liens", ok: true, fb: "Right. That's Medicare's timely filing period, 42 U.S.C. § 1395cc(a)(1). Flag a provider chasing a bill past a year." },
            { a: "The provider gets another 12 months", fb: "There's no extension in the deck. The 12-month window from the date of service is the limit." }
          ] },
          { t: "choice", q: "The client has Medicare or Medicaid, and the hospital chooses to assert a statutory lien instead. What's the limit?", options: [
            { a: "None: the full billed charges", fb: "There's a cap." },
            { a: "25% of the settlement", fb: "That's Medicare's Fixed % option." },
            { a: "55% of the billed charges", ok: true, fb: "Right. And hospitals are not entitled to UM/UIM benefits, only third-party settlements." }
          ] },
          { t: "choice", q: "A dual-eligible client had care paid by both Medicare and Medicaid. Which program takes precedence?", options: [
            { a: "Medicare: it's the primary payer, and Medicaid is the payer of last resort", ok: true, fb: "Right. Medicaid only seeks what it paid after Medicare and any other primary insurance were billed." },
            { a: "Medicaid: it's state-run", fb: "Medicaid is the payer of last resort." },
            { a: "Whichever lien arrives first", fb: "Payer order decides it: Medicare is primary." }
          ] },
          { t: "choice", q: "Why give Nevada Medicaid notice of the claim early?", options: [
            { a: "Nevada has a statutory reduction formula that only applies with notice", fb: "Nevada has no such formula; reductions are negotiated." },
            { a: "Under NRS § 422.293(4), the Director may reduce the lien when the Department got notice; without notice it isn't obligated to reduce", ok: true, fb: "Right. Early notice protects the client's chance at a reduction." },
            { a: "Medicaid waives liens it hears about early", fb: "There's no automatic waiver: notice keeps a reduction possible." }
          ] },
          { t: "choice", q: "A new client is on Medicare, but Medicare paid nothing for his treatment. Do you open Medicare subrogation?", options: [
            { a: "No: Medicare paid nothing", fb: "Medicare clients are the exemption: open it whether or not they treated under Medicare." },
            { a: "Only if the adjuster asks for it", fb: "The adjuster will ask, at settlement. Start now so the file doesn't stall." },
            { a: "Yes, early: you'll need the Conditional Payment Letter for the settlement release, and asking late leaves the file waiting on Medicare", ok: true, fb: "Right. Start the Medicare process early in every Medicare client's case." }
          ] },
          { t: "choice", q: "Where do you log in to the Medicare Secondary Payer Recovery Portal (MSPRP)?", options: [
            { a: "https://www.cob.cms.hhs.gov/MSPRP/login", ok: true, fb: "Right. The first screen is the Login Warning." },
            { a: "Healthcare.gov", fb: "That's the marketplace for buying plans. The MSPRP is on cob.cms.hhs.gov." },
            { a: "The Social Security website", fb: "Not the portal. Use cob.cms.hhs.gov/MSPRP/login." }
          ] },
          { t: "choice", q: "To Report A Case in the portal, what must you upload?", options: [
            { a: "The police report", fb: "Not what the portal asks for." },
            { a: "A Consent to Release or Proof of Representation document signed by the member (available on cms.gov)", ok: true, fb: "Right. Use Request Case Access instead when the claim is already open, and Case Listing to see your open cases." },
            { a: "The client's itemized medical bills", fb: "The portal asks for proof you may act for the member." }
          ] },
          { t: "choice", q: "On the New Case Request, which entries can stand in for each other?", options: [
            { a: "Last name OR date of birth", fb: "Both are required. The OR pairs are Case ID/date of incident and Medicare ID/SSN." },
            { a: "Medicare ID OR the client's phone number", fb: "The OR pairs are Case ID/date of incident and Medicare ID/SSN." },
            { a: "Case ID OR date of incident, and Medicare ID OR SSN", ok: true, fb: "Right. Then the last name (at least the first five letters), the date of birth and the insurance type." }
          ] },
          { t: "choice", q: "The portal shows a Current Conditional Payment Amount before the case settles. What do you do with it?", options: [
            { a: "Ignore it: it's not final", fb: "It's not final, but allocate it so the repayment to Medicare is covered." },
            { a: "Pay it straight away", fb: "Allocate it, then pay the final demand once Medicare works it out." },
            { a: "Allocate it in the numbers so the repayment to Medicare is covered", ok: true, fb: "Right. The conditional amount must be reimbursed once the case resolves." }
          ] },
          { t: "choice", q: "Why does Medicare want the Final Settlement Detail Document?", options: [
            { a: "It lets Medicare work out what it's owed and whether the case qualifies for a reduction", ok: true, fb: "Right. Send it by fax or mail once the case is settled and you've requested the final lien." },
            { a: "It opens the Medicare claim", fb: "The LOR and HIPAA or the portal open it. The settlement detail comes at the end." },
            { a: "It replaces the Proof of Representation", fb: "Different document, different purpose: it's how Medicare calculates the demand." }
          ] },
          { t: "choice", q: "The Case Information shows a conditional payment and, later, a Demand Amount. Which do you pay from the settlement?", options: [
            { a: "The conditional payment: it came first", fb: "The conditional payment is not the final demand." },
            { a: "The Demand Amount", ok: true, fb: "Right. The conditional payment is Medicare's running picture; the demand is what it's owed after the settlement detail." },
            { a: "Whichever is lower", fb: "Use the Demand Amount, whatever its size." }
          ] },
          { t: "choice", q: "The client's Medicaid plan is managed through an MCO. Who do you contact about the lien?", options: [
            { a: "Medicare's recovery contractor", fb: "This is a Medicaid lien." },
            { a: "The hospital's billing office", fb: "Medicaid's lien goes through the MCO or the state." },
            { a: "The MCO handling the plan; search online for Nevada Medicaid contacts to find the right number", ok: true, fb: "Right. The contact depends on whether the plan is direct Medicaid or managed through an MCO." }
          ] },
          { t: "choice", q: "The recovery is limited by the policy limits. What can you expect on a Nevada Medicaid reduction?", options: [
            { a: "A reduction by the state's statutory formula", fb: "Nevada has no statutory reduction formula for Medicaid liens." },
            { a: "Possibly a small reduction, negotiated; it may depend on the adjuster you reach, so be prepared with the numbers and ask again if the first answer is no", ok: true, fb: "Right. And it helps that notice was given early (NRS § 422.293(4))." },
            { a: "Nothing: Nevada Medicaid never reduces", fb: "It's willing to take small reductions when policy limits prevent a full recovery." }
          ] },
          { t: "choice", q: "A hospital has a contract with the client's insurance but declines to file a claim and asserts a lien instead. What follows?", options: [
            { a: "The lien becomes invalid: a contracted hospital must submit the claim and accept the agreed rate", ok: true, fb: "Right. Only a hospital without a contract may choose to file a lien instead of a claim." },
            { a: "The lien is valid for the full charges", fb: "Not when the hospital is under contract with the insurer." },
            { a: "The lien is capped at 25% of the settlement", fb: "That's Medicare's Fixed % option, not a hospital rule." }
          ] }
        ]
      },
      {
        title: "Process questions",
        brief: ["Each question puts you mid-file: pick the next step, or put the steps in order."],
        steps: [
          { t: "order", proc: true, q: "Put the Medicare portal steps in order.", items: [
            "Read the Login Warning on the MSPRP login page",
            "Accept the Privacy Act statement and attestation",
            "Sign in and complete Multi-Factor Authentication",
            "Click Report A Case",
            "Fill in the New Case Request",
            "Read the Case Information"
          ] },
          { t: "order", proc: true, q: "Put the example Medicaid lien process in order, as the deck lists it.", items: [
            "Report the third-party liability claim to the state Medicaid Recovery Unit",
            "Receive the notice of Medicaid lien",
            "Once the case settles, get the final lien amount to negotiate or pay",
            "Submit the settlement details: attorney fees, case expenses and the total recovery",
            "After paying, obtain a lien release"
          ] },
          { t: "choice", proc: true, q: "A Medicare client's case has just settled. What's the next step with Medicare?", options: [
            { a: "Pay the conditional payment amount", fb: "That isn't the final demand. Request the final lien first." },
            { a: "Request the final lien and send the Final Settlement Detail Document by fax or mail", ok: true, fb: "Right. Medicare then works out its demand and whether a reduction applies." },
            { a: "Disburse to the client and wait for Medicare's bill", fb: "Never disburse without addressing Medicare." }
          ] },
          { t: "choice", proc: true, q: "Medicare's Demand Amount appears in the portal after you sent the settlement detail. What's next?", options: [
            { a: "Put the Demand Amount on the disbursement sheet and pay Medicare from the settlement", ok: true, fb: "Right. The demand replaces the conditional payment figure." },
            { a: "Wait for the conditional payment to update", fb: "The demand is the figure you need." },
            { a: "Send the settlement detail again", fb: "Medicare already has it. Use the demand." }
          ] },
          { t: "choice", proc: true, q: "A provider that never billed Medicare is still chasing a Medicare client 14 months after the date of service, and the case hasn't resolved. What do you do?", options: [
            { a: "Tell the client to pay it", fb: "Past the 12-month timely filing period, the provider can't pursue the client (beyond deductibles and co-pays)." },
            { a: "Add it to the settlement figures", fb: "If the case didn't resolve within the 12 months, the provider must drop its claims." },
            { a: "Flag it: under Medicare's timely filing rule the provider must stop collection and drop its claims; raise it with the attorney", ok: true, fb: "Right. 42 U.S.C. § 1395cc(a)(1) protects the client here." }
          ] }
        ]
      }
    ]
  },

  "hs4-sim": {
    title: "Day 4 Practical Simulation",
    intro: "Open John Doe's Medicare claim in the portal, take it from the conditional payment to the final demand, then work a Medicaid lien and a hospital's statutory lien on another file.",
    scenarios: [
      {
        title: "Opening Medicare in the portal",
        brief: ["Client: John Doe · DOB 02/11/1958 (age 68) · Date of loss: 04/09/2026 · Today: 04/20/2026",
          "Medicare card: John Doe · Medicare ID 1EG4TE5MK73",
          "John says his urgent care bills went to his auto policy, not Medicare.",
          "John has signed the Proof of Representation form."],
        steps: [
          { t: "choice", who: "John Doe", line: "Medicare didn't pay anything. Why are you opening a Medicare claim?", q: "How do you explain it?", options: [
            { a: "We need Medicare's letter for the settlement release, and starting now prevents delays at the end", ok: true, fb: "Right. The adjuster requires a Medicare letter before settling, and Medicare needs our information before it sends a Conditional Payment Letter." },
            { a: "It's just a formality we do on every file", fb: "It isn't every file: it's every Medicare client, and there's a reason. The settlement release needs Medicare's letter." },
            { a: "So Medicare can pay his urgent care bills", fb: "The auto policy paid. We open it to get the Conditional Payment Letter for the settlement." }
          ] },
          { t: "fields", q: "Fill in the New Case Request.", fields: [
            { label: "Medicare ID", re: "^1eg4 ?te5 ?mk73$", answer: "1EG4TE5MK73" },
            { label: "Date of incident", re: "^0?4/0?9/(20)?26$", answer: "04/09/2026" },
            { label: "Last name", re: "^doe$", answer: "Doe" },
            { label: "Date of birth", re: "^0?2/11/(19)?58$", answer: "02/11/1958" }
          ] },
          { t: "choice", q: "The portal shows that a case for John is already open (a prior firm reported it). What do you do?", options: [
            { a: "Report A Case again", fb: "The claim already exists. Ask for access to it." },
            { a: "Use Request Case Access, with the signed Proof of Representation", ok: true, fb: "Right. Then it appears in your Case Listing." },
            { a: "Wait for the prior firm to close it", fb: "Don't wait. Request access to the open case." }
          ] },
          { t: "fields", q: "Write the Notes entry for today's portal work.", fields: [
            { label: "Notes entry", re: "^(?=.*0?4/20/(20)?26)(?=.*(msprp|portal))(?=.*(proof of representation|consent to release|case access)).*$", answer: "04/20/2026 Requested Case Access in the MSPRP portal with John's signed Proof of Representation." }
          ] }
        ]
      },
      {
        title: "From conditional payment to final demand",
        brief: ["Case Information: Current Conditional Payment Amount $4,416.90.",
          "John's case settles on 10/20/2026 for $60,000.00 · Attorney fee 33.33% · Case costs $1,802.00",
          "Med Pay paid $5,000.00 · Injuries: neck sprain, left shoulder"],
        steps: [
          { t: "choice", who: "Defense adjuster", line: "We can't release the settlement funds without Medicare's letter.", q: "What do you do?", options: [
            { a: "Argue that Medicare isn't the adjuster's concern", fb: "It is: Medicare can claim treble damages from any responsible party, the defendant's insurer included." },
            { a: "Send the Medicare letter on file, and keep the Medicare process moving to the final demand", ok: true, fb: "Right. The adjuster needs it to avoid treble damages, and this is why you opened Medicare early." },
            { a: "Tell the adjuster John has no Medicare claim", fb: "There's a conditional payment on file. Send the Medicare letter." }
          ] },
          { t: "fields", q: "Fill in the Final Settlement Detail Document.", fields: [
            { label: "Settlement amount", re: "^\\$?60,?000(\\.00)?$", answer: "$60,000.00" },
            { label: "Date of case resolution", re: "^10/20/(20)?26$", answer: "10/20/2026" },
            { label: "Med Pay or PIP", re: "^(med ?pay:? )?\\$?5,?000(\\.00)?$", answer: "$5,000.00" },
            { label: "Attorney's fees", re: "^33\\.33% - \\$?19,?998(\\.00)?$", answer: "33.33% - $19,998.00" },
            { label: "Member's injuries", re: "^(?=.*neck)(?=.*shoulder).*$", answer: "Neck sprain, left shoulder" }
          ] },
          { t: "number", q: "Estimate Medicare's demand. Under the procurement-cost rule (42 C.F.R. 411.37), Medicare's payments are reduced by the share of procurement costs (fees + costs) ÷ settlement. What should the demand be?", answer: 2812.09, tol: 0.05, unit: "$", fb: "Procurement costs: $19,998.00 + $1,802.00 = $21,800.00. Ratio: $21,800.00 ÷ $60,000.00 = 36.33%. Medicare's share: $4,416.90 × 36.33% = $1,604.81. Demand: $4,416.90 − $1,604.81 = $2,812.09. Medicare does the calculation; you check it." },
          { t: "choice", q: "The Case Information now shows a Demand Amount of $2,812.09. What goes on the disbursement sheet for Medicare?", options: [
            { a: "$4,416.90, the conditional payment", fb: "That was Medicare's running picture before the final demand." },
            { a: "Nothing: once the case settles, Medicare is paid by the defendant", fb: "Medicare's demand is paid from the settlement through our office." },
            { a: "$2,812.09, the demand amount", ok: true, fb: "Right. It matches your estimate, so the settlement detail was read the way you sent it." }
          ] },
          { t: "number", q: "If that $2,812.09 went unpaid, how much could Medicare claim under treble damages?", answer: 8436.27, tol: 0.01, unit: "$", fb: "3 × $2,812.09 = $8,436.27, from any responsible party, the law firm included." },
          { t: "number", q: "On another Medicare file, the case settles for $4,800.00 and Medicare's lien is $6,200.00. What would Medicare accept under the Fixed % option?", answer: 1200, tol: 0.01, unit: "$", fb: "The settlement is $5,000 or less, so Medicare accepts 25% of the settlement: $4,800.00 × 25% = $1,200.00, regardless of the $6,200.00 lien. Raise it with the attorney." }
        ]
      },
      {
        title: "Medicaid and the hospital lien",
        brief: ["Another file. Client: John Doe, a Nevada Medicaid recipient through Silver Sage Health, an MCO",
          "Mojave Valley Hospital didn't take payment through Medicaid. It asserts a statutory lien on its billed charges of $18,400.00.",
          "Third-party settlement: $40,000.00 (the policy limits) · Attorney fee 35% · Case expenses $1,260.00",
          "John also has a separate UIM recovery."],
        steps: [
          { t: "number", q: "What is the most Mojave Valley's statutory lien can be?", answer: 10120, tol: 0.01, unit: "$", fb: "When the client has Medicare or Medicaid and the hospital chooses a statutory lien, it's capped at 55% of the billed charges: $18,400.00 × 55% = $10,120.00." },
          { t: "choice", who: "Mojave Valley Hospital", line: "We'll also take our lien out of John's UIM recovery.", q: "What do you say?", options: [
            { a: "Agree: liens follow every recovery", fb: "Hospitals are not entitled to UM/UIM benefits." },
            { a: "Agree, but only for half", fb: "There's no split. Hospitals aren't entitled to UM/UIM benefits." },
            { a: "Hospitals aren't entitled to UM/UIM benefits, only third-party settlements", ok: true, fb: "Right. Check which funds a hospital lien is being asserted against." }
          ] },
          { t: "fields", q: "Silver Sage asks for the settlement details. Fill them in.", fields: [
            { label: "Attorney fees", re: "^(35% - )?\\$?14,?000(\\.00)?$", answer: "$14,000.00" },
            { label: "Case expenses", re: "^\\$?1,?260(\\.00)?$", answer: "$1,260.00" },
            { label: "Total recovery", re: "^\\$?40,?000(\\.00)?$", answer: "$40,000.00" }
          ] },
          { t: "choice", who: "Silver Sage Health recovery adjuster", line: "We don't do reductions. The lien is the lien.", q: "How do you respond to the adjuster?", options: [
            { a: "Accept it and pay in full", fb: "Nevada Medicaid will take small reductions when policy limits prevent a full recovery. Don't give up at the first no." },
            { a: "Stay polite, lay out the numbers (a policy-limits recovery), point out that notice was given early under NRS § 422.293(4), and ask again", ok: true, fb: "Right. The result can depend on the adjuster you catch or the day you ask." },
            { a: "Tell them Nevada's statutory formula requires a reduction", fb: "Nevada has no statutory reduction formula for Medicaid liens." }
          ] },
          { t: "fields", q: "Silver Sage accepts a reduced figure, you pay it, and the release arrives on 12/01/2026. Write the Notes entry.", fields: [
            { label: "Notes entry", re: "^(?=.*silver sage)(?=.*release).*$", answer: "12/01/2026 Received Silver Sage Health's lien release after payment. Medicaid lien satisfied." }
          ] }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------- Day 5 */
  "hs5-check": {
    title: "Day 5 Knowledge Check",
    intro: "Twenty questions on Day 5 (TRICARE, ERISA plans, the reduction steps and outcomes, PIP waivers, UM/UIM and how PIP and health insurance work together), then five on the workflow.",
    scenarios: [
      {
        title: "Knowledge questions",
        brief: ["Answer each question as you would when resolving the liens on a file."],
        steps: [
          { t: "choice", q: "Who usually handles TRICARE's subrogation recovery?", options: [
            { a: "The client's employer", fb: "TRICARE is a military program, not an employer plan." },
            { a: "Medicare's recovery center", fb: "TRICARE has its own contractor." },
            { a: "A dedicated contractor: the TRICARE Subrogation Contractor (TSC) or TRICARE Recovery Audit Contractor (TRAC)", ok: true, fb: "Right. Find out which contractor has the claim and send your correspondence there." }
          ] },
          { t: "choice", q: "The client's card looks like an ordinary HMO card, but you suspect an ERISA plan. What do you do?", options: [
            { a: "Request the plan documents", ok: true, fb: "Right. ERISA cards look like standard HMO cards. As US Airways v. McCutchen highlights, the plan's terms matter." },
            { a: "Treat it as a personal plan", fb: "Don't assume. Request the plan documents." },
            { a: "Ask the client's doctor", fb: "The plan documents tell you, not the doctor." }
          ] },
          { t: "choice", q: "What does ERISA preemption mean for a lien?", options: [
            { a: "State law always controls the plan", fb: "It's the reverse: federal ERISA rules generally override state regulations." },
            { a: "ERISA preempts state laws on employee benefit plans, so federal rules generally override state regulations; the attorney should review the file", ok: true, fb: "Right. That's why an ERISA lien can behave differently from other health liens." },
            { a: "The plan has no right to reimbursement", fb: "ERISA plans often have subrogation clauses." }
          ] },
          { t: "choice", q: "Where is an ERISA plan's subrogation clause usually set out?", options: [
            { a: "On the back of the insurance card", fb: "The card rarely tells you. Ask for the plan's documents." },
            { a: "In the Notice of Lien", fb: "The notice asserts the claim. The clause itself is in the plan's SPD." },
            { a: "In the Summary Plan Description (SPD)", ok: true, fb: "Right. Request it and keep it in the file whenever an ERISA plan asserts a lien." }
          ] },
          { t: "choice", q: "When will PIP be waived?", options: [
            { a: "Once PIP is completely exhausted and the third-party limits are submitted; send the request to the PIP adjuster, usually with the signed third-party release and the total billed amount", ok: true, fb: "Right. Have both documents ready so the request isn't delayed." },
            { a: "As soon as the client starts treating", fb: "Too early. PIP must be exhausted and the third-party limits submitted." },
            { a: "Only if the client asks the PIP carrier", fb: "We send the request to the PIP adjuster." }
          ] },
          { t: "choice", q: "What is typically the standard practice for a PIP reduction?", options: [
            { a: "A full waiver on every file", fb: "Waivers depend on the treatment picture and on PIP being exhausted." },
            { a: "A Mahler reduction; you can ask for more, but the PIP adjuster will want bills, third-party offers and other details", ok: true, fb: "Right. Gather the support before you send a request for more." },
            { a: "No reduction is ever possible", fb: "A Mahler reduction is typically the standard practice." }
          ] },
          { t: "choice", q: "The UM/UIM first-party limits are tendered. What happens to PIP?", options: [
            { a: "PIP is always waived; nothing to do", fb: "Usually, not always. Never assume it." },
            { a: "PIP can no longer be waived", fb: "A tender usually results in an automatic PIP waiver." },
            { a: "It usually results in an automatic PIP waiver, but you verify that in writing", ok: true, fb: "Right. An unconfirmed waiver can turn into a PIP claim after the client is paid." }
          ] },
          { t: "choice", q: "Both PIP and health insurance are available. Under coordination of benefits, who usually pays first?", options: [
            { a: "PIP, then health insurance may cover the rest once PIP is exhausted; neither pays more than the total medical expenses", ok: true, fb: "Right. Track what each paid so a bill isn't counted twice." },
            { a: "Health insurance, always", fb: "PIP usually pays first. If health insurance pays first, it may seek reimbursement from PIP." },
            { a: "They split each bill in half", fb: "There's an order: PIP usually first." }
          ] },
          { t: "choice", q: "Under the workers' compensation rule the deck cites, which UM/UIM does the 616.215 lien apply to?", options: [
            { a: "All UM/UIM, whoever paid for it", fb: "It's limited to the employer's UM/UIM." },
            { a: "Only UM/UIM paid for by employees", fb: "The reverse: the employer's UM/UIM only." },
            { a: "The employer's UM/UIM only, not UM/UIM paid for by employees", ok: true, fb: "Right. These are legal calls, so flag them for the attorney." }
          ] },
          { t: "choice", q: "The lien holder counters your reduction request with a different amount and asks for the settlement information. What do you do?", options: [
            { a: "Accept it on the call", fb: "Don't accept a counter offer without checking with the attorney." },
            { a: "Treat it as a counter offer: check with the attorney before accepting, and get the result in writing", ok: true, fb: "Right. The three outcomes are approved, rejected or counter offer, and whatever happens, get it in writing." },
            { a: "Treat it as a rejection and pay the full lien", fb: "A different amount is a counter offer, not a rejection." }
          ] },
          { t: "choice", q: "The TRICARE contractor asks the client to complete an injury questionnaire and keep it updated on the case. What applies?", options: [
            { a: "The client can ignore it: he's represented", fb: "Beneficiaries must provide information and cooperate with TRICARE's efforts." },
            { a: "Beneficiaries must provide information and cooperate with TRICARE, so help the client respond promptly and keep a record", ok: true, fb: "Right. Following TRICARE's subrogation rules avoids complications." },
            { a: "Send the whole case file instead", fb: "Cooperate with what's asked. Don't volunteer the defendant's details." }
          ] },
          { t: "choice", q: "Per the Health Plan Guide, whose law governs the reduction of a fully insured group plan, and of a self-funded ERISA plan?", options: [
            { a: "Federal law for both", fb: "Only the self-funded ERISA plan follows federal law and its own terms. A fully insured plan follows state law." },
            { a: "Fully insured: state law. Self-funded ERISA: federal law and the plan's own terms (Made Whole and Common Fund may not apply)", ok: true, fb: "Right. Check the plan type before you ask for a reduction: it decides which rules you can lean on." },
            { a: "State law for both", fb: "ERISA preempts state law for a self-funded plan." }
          ] },
          { t: "choice", q: "When can an ERISA plan's subrogation reach the client's UIM recovery?", options: [
            { a: "Always", fb: "Generally only when the plan says so." },
            { a: "Never: UIM is the client's own coverage", fb: "A health insurer may assert subrogation against UM/UIM, and an ERISA plan can reach UIM if the plan says so." },
            { a: "If the plan expressly states UIM", ok: true, fb: "Right. Read the plan language, and leave the legal judgment to the attorney." }
          ] },
          { t: "choice", q: "For a non-ERISA plan in Nevada, what applies to its lien?", options: [
            { a: "The make whole doctrine and similar rules, unless the plan language expressly excludes them (Canfora v. Coast Hotels and Casinos)", ok: true, fb: "Right. The plan language decides UM/UIM applicability." },
            { a: "Federal ERISA preemption", fb: "Not for a non-ERISA plan." },
            { a: "No subrogation at all", fb: "Non-ERISA plans can still have subrogation rights; the plan language decides." }
          ] },
          { t: "choice", q: "The client pays for his own health insurance, not through an employer. What should you expect?", options: [
            { a: "The same lien as an employer plan", fb: "A personal plan may have no subrogation claim at all." },
            { a: "A Medicare demand", fb: "This is a privately bought plan." },
            { a: "The insurer may have no subrogation claim; you'll learn that when you open the claim. Note who confirmed there's no claim", ok: true, fb: "Right. Don't be surprised if there's no lien, but document it so the file is clean at closing." }
          ] },
          { t: "choice", q: "The PIP carrier reimburses the health insurer for medical expenses the health insurer paid. What does that do to the health insurer's lien?", options: [
            { a: "Nothing: the lien stays in full", fb: "PIP's reimbursement covers what the health insurer paid, so that part of the lien is satisfied." },
            { a: "PIP satisfies that part of the lien", ok: true, fb: "Right. Get written confirmation from the health insurer, so the same claims aren't paid twice from the settlement." },
            { a: "The whole lien is cancelled", fb: "Only the part PIP reimbursed is satisfied." }
          ] },
          { t: "choice", q: "What does TRICARE cover?", options: [
            { a: "Only hospital stays", fb: "Wider: medical, dental and pharmacy." },
            { a: "Medical, dental and pharmacy benefits", ok: true, fb: "Right. So check every line on a TRICARE lien relates to the accident: a routine dental visit may be on it." },
            { a: "Only care at military bases", fb: "TRICARE provides civilian health benefits worldwide." }
          ] },
          { t: "choice", q: "Medicare or Medicaid asserts a lien against a limited UM/UIM recovery. What must you make sure of?", options: [
            { a: "That the client pays only their proportional share of the settlement if funds are limited; raise it with the attorney", ok: true, fb: "Right. Medicare holds priority and has a stake in UM/UIM, but the Ahlborn line protects a proportional share." },
            { a: "That the program gets nothing from UM/UIM", fb: "Medicare and Medicaid do have a stake in UM/UIM." },
            { a: "That the lien is paid in full before anything else", fb: "If funds are limited, the client should pay only the proportional share. Ask the attorney." }
          ] },
          { t: "choice", q: "How does the amount of treatment affect the chance of waiving PIP?", options: [
            { a: "It makes no difference", fb: "The deck says it does." },
            { a: "Less treatment makes a full waiver more likely", fb: "The reverse: less treatment lowers the chances significantly." },
            { a: "More treatment and follow-up recommendations make a full waiver more likely; less treatment lowers the chances", ok: true, fb: "Right. Look at the treatment picture before you promise a waiver." }
          ] },
          { t: "choice", q: "How do UnitedHealthcare, Cigna, Anthem, Humana, Kaiser Permanente and Aetna typically handle subrogation?", options: [
            { a: "Internally, through their own departments, and they expect the beneficiary to cooperate with information", ok: true, fb: "Right. With these carriers you usually deal with the insurer's own subrogation department." },
            { a: "Always through Optum", fb: "These carriers typically handle it in-house." },
            { a: "They don't pursue subrogation", fb: "They do, internally." }
          ] }
        ]
      },
      {
        title: "Process questions",
        brief: ["Each question puts you mid-file: pick the next step, or put the steps in order."],
        steps: [
          { t: "order", proc: true, q: "Put the steps to request a reduction of a subrogation lien in order.", items: [
            "Identify the subrogation lien holder",
            "Review the lien details: amount, basis and correspondence",
            "Prepare the reduction request: the reason and the supporting documents",
            "Submit the request by mail, email or the lien holder's portal",
            "Document everything"
          ] },
          { t: "choice", proc: true, q: "PIP is exhausted and the third-party limits have been submitted. What's the next step on PIP?", options: [
            { a: "Wait for PIP to waive itself", fb: "Send the request." },
            { a: "Send the waiver request to the PIP adjuster with the signed third-party release and the total billed amount", ok: true, fb: "Right. Those are what the adjuster generally requires." },
            { a: "Ask the health insurer to waive PIP", fb: "The waiver request goes to the PIP adjuster." }
          ] },
          { t: "choice", proc: true, q: "The UM/UIM first-party limits have just been tendered. What do you do about PIP?", options: [
            { a: "Mark PIP waived on the file", fb: "Not until it's confirmed in writing." },
            { a: "Ask the client to call the PIP carrier", fb: "We verify it, in writing." },
            { a: "Get written confirmation of the PIP waiver and put it in the file", ok: true, fb: "Right. A tender usually means an automatic waiver: usually, so confirm it." }
          ] },
          { t: "choice", proc: true, q: "You've just submitted a reduction request through the lien holder's portal. What's next?", options: [
            { a: "Document it: note the date and method of submission and keep a copy", ok: true, fb: "Right. Step five: keep a complete trail." },
            { a: "Pay the lien in full while you wait", fb: "Wait for the outcome. First, document the submission." },
            { a: "Send the same request by mail too, without noting either", fb: "Follow the lien holder's instructions, and document what you sent." }
          ] },
          { t: "choice", proc: true, q: "A lien letter arrives from an employer plan, quoting \"the plan's terms\". What do you do before you negotiate?", options: [
            { a: "Offer the standard reduction", fb: "You don't know yet which rules apply. Get the plan documents." },
            { a: "Request the plan documents (the SPD) to see what kind of plan it is and what its terms say", ok: true, fb: "Right. The plan type decides whether state law or federal ERISA rules govern the reduction." },
            { a: "Pay it so the file can close", fb: "Never pay before you know the plan type and its terms." }
          ] }
        ]
      }
    ]
  },

  "hs5-sim": {
    title: "Day 5 Practical Simulation",
    intro: "Audit John Doe's TRICARE lien, take an employer plan from its plan documents to a common-fund reduction request, then coordinate PIP, UIM and health insurance before disbursing.",
    scenarios: [
      {
        title: "A TRICARE lien",
        brief: ["Client: John Doe · Date of loss: 05/18/2026",
          "John's wife is on active duty; John is covered as a dependent on TRICARE Select",
          "The TRICARE Subrogation Contractor itemizes $5,531.00:",
          "05/18/2026 Harborline Medical Center ER · $3,980.00",
          "06/02/2026 Orthopedic follow-up · $1,240.00",
          "05/19/2026 Pharmacy, pain medication · $96.00",
          "03/02/2026 Routine dental cleaning · $215.00"],
        steps: [
          { t: "choice", who: "TRICARE Subrogation Contractor", line: "We need John to complete our injury questionnaire and keep us updated on the case.", q: "How do you respond?", options: [
            { a: "Decline: John doesn't have to help them", fb: "Beneficiaries must provide information and cooperate with TRICARE's efforts." },
            { a: "Send them the whole case file, including the defendant's details", fb: "Cooperate with what they ask for. Don't volunteer the defendant's details." },
            { a: "Help John complete it and respond promptly, and keep a record of the request and our response", ok: true, fb: "Right. Beneficiaries must follow TRICARE's subrogation rules to avoid complications." }
          ] },
          { t: "choice", q: "Which charge doesn't belong in the lien?", options: [
            { a: "The pharmacy charge", fb: "Pain medication the day after the accident is accident-related. TRICARE covers pharmacy too." },
            { a: "The 03/02/2026 routine dental cleaning: it's before the accident and unrelated", ok: true, fb: "Right. TRICARE covers medical, dental and pharmacy, so make sure every charge actually relates to the accident." },
            { a: "The orthopedic follow-up", fb: "Follow-up care after the accident is accident-related." }
          ] },
          { t: "number", q: "What is the accident-related TRICARE lien?", answer: 5316, tol: 0.01, unit: "$", fb: "$3,980.00 + $1,240.00 + $96.00 = $5,316.00 ($5,531.00 − $215.00)." },
          { t: "fields", q: "Write the subject line for your letter asking the contractor to take the dental charge off (client's name - insurance provider - type of letter).", fields: [
            { label: "Subject line", re: "^john doe - tricare( select)? - (subrogation )?(request for removal|removal request)$", answer: "John Doe - TRICARE - Request for Removal" }
          ] },
          { t: "choice", q: "The case settles. What must happen before funds go to John?", options: [
            { a: "Pay John first; TRICARE can bill him later", fb: "TRICARE is repaid from the settlement before funds go to the client." },
            { a: "TRICARE is repaid from the settlement, and you get its final amount in writing first", ok: true, fb: "Right. Beneficiaries must repay TRICARE from any settlement or judgment." },
            { a: "Nothing: military plans don't seek repayment", fb: "TRICARE pursues reimbursement from the at-fault party or the settlement." }
          ] }
        ]
      },
      {
        title: "Pinecrest: from plan documents to the reduction",
        brief: ["Client: John Doe · Health insurance card: Pinecrest HMO, through his job at Tallgrass Freight",
          "Pinecrest's letter asserts a $9,000.00 lien and quotes \"the plan's terms\".",
          "The SPD, when it arrives: a fully insured group policy issued by Pinecrest HMO. The attorney confirms Nevada law governs the reduction, and Nevada applies the common fund doctrine.",
          "Settlement: $50,000.00 · Attorney fee 35% ($17,500.00) · Case costs $2,500.00"],
        steps: [
          { t: "choice", q: "The card looks like a standard HMO card. What do you do first with Pinecrest's letter?", options: [
            { a: "Request the plan documents (the SPD) before negotiating", ok: true, fb: "Right. ERISA cards resemble standard HMO cards (US Airways v. McCutchen): the documents tell you what kind of plan it is and what its terms say." },
            { a: "Ask for a standard 33% reduction", fb: "You don't know yet which rules apply. Get the plan documents first." },
            { a: "Pay the $9,000.00 so the file can close", fb: "Never pay before you know the plan type and its terms." }
          ] },
          { t: "fields", q: "Write the subject line for your request (client's name - insurance provider - type of letter).", fields: [
            { label: "Subject line", re: "^john doe - pinecrest( hmo)? - (request for )?(the )?(plan documents|summary plan description|spd)( request)?$", answer: "John Doe - Pinecrest HMO - Request for Plan Documents" }
          ] },
          { t: "number", q: "Under the common fund doctrine the plan shares the procurement costs. What percentage of the settlement do the attorney fee and case costs make up?", answer: 40, tol: 0.01, unit: "%", fb: "($17,500.00 + $2,500.00) ÷ $50,000.00 = $20,000.00 ÷ $50,000.00 = 40%." },
          { t: "number", q: "Reduce Pinecrest's $9,000.00 lien by that share. What figure do you request?", answer: 5400, tol: 0.01, unit: "$", fb: "$9,000.00 × (1 − 0.40) = $5,400.00. The plan bears its pro-rata share of the fees and costs that produced the recovery." },
          { t: "fields", q: "Write the key sentence of the reduction request: the figure you ask for and the reason.", fields: [
            { label: "Request", re: "^(?=.*\\$?5,?400(\\.00)?)(?=.*common fund).*$", answer: "We request that the lien be reduced to $5,400.00 under the common fund doctrine, reflecting the plan's 40% share of the fees and costs." }
          ] },
          { t: "choice", who: "Pinecrest HMO subrogation", line: "We can't do $5,400.00. We'd consider $6,300.00 if you send us the settlement information.", q: "Which outcome is this, and what do you do?", options: [
            { a: "A rejection: pay the full $9,000.00", fb: "They proposed a different amount: that's a counter offer." },
            { a: "A counter offer: check with the attorney before accepting, and get the result in writing", ok: true, fb: "Right. A counter offer may come with a request for settlement information, which you can choose to provide." },
            { a: "Approved: pay $6,300.00 right away", fb: "It isn't approved yet. Check with the attorney, then get it in writing." }
          ] },
          { t: "fields", q: "On 11/18/2026 you submitted the request to Pinecrest by email. Write the Notes entry.", fields: [
            { label: "Notes entry", re: "^(?=.*11/18/(20)?26)(?=.*pinecrest)(?=.*e-?mail)(?=.*\\$?5,?400).*$", answer: "11/18/2026 Submitted reduction request to Pinecrest HMO by email: $5,400.00 under the common fund doctrine. Copy saved to the file." }
          ] }
        ]
      },
      {
        title: "PIP, UIM and Clearwater",
        brief: ["Another file. Client: John Doe · Total medical expenses: $16,500.00",
          "John's PIP ($10,000.00 limit) paid first and is exhausted; his health plan, Clearwater Health, covered the rest",
          "The at-fault driver's limits have been tendered and submitted, and John has a UIM claim on his own policy",
          "Clearwater asserts a subrogation lien for what it paid."],
        steps: [
          { t: "number", q: "Under coordination of benefits, how much could Clearwater have paid without the two policies paying more than the total medical expenses?", answer: 6500, tol: 0.01, unit: "$", fb: "$16,500.00 − $10,000.00 = $6,500.00. PIP usually pays first; health insurance may cover the remaining costs, and neither pays more than the total." },
          { t: "choice", q: "You want PIP waived. What do you send, and to whom?", options: [
            { a: "A letter to Clearwater asking it to waive PIP", fb: "The waiver request goes to the PIP adjuster." },
            { a: "A request to the PIP adjuster, with the signed third-party release and the total billed amount", ok: true, fb: "Right. PIP is exhausted and the third-party limits are submitted, so the waiver can be requested." },
            { a: "Nothing: PIP waives itself", fb: "Send the request to the PIP adjuster, with the release and total billed." }
          ] },
          { t: "choice", who: "PIP adjuster", line: "Since the UIM limits were tendered, PIP's waived. You're all set.", q: "What do you do?", options: [
            { a: "Thank them and mark PIP waived", fb: "Usually is the key word. Get it in writing." },
            { a: "Ask for the waiver in writing and put it in the file before you treat PIP as waived", ok: true, fb: "Right. An unconfirmed waiver can turn into a PIP claim after the client is paid." },
            { a: "Ask John to call and confirm", fb: "We verify the waiver, in writing." }
          ] },
          { t: "choice", q: "Clearwater says it will recover from the UIM money too. What do you do?", options: [
            { a: "Treat it as a lien to resolve before disbursing; the plan language and state law decide whether it reaches UIM, so check with the attorney", ok: true, fb: "Right. Health insurance liens must be resolved before the settlement is disbursed, and UM/UIM rules vary by state." },
            { a: "Tell them a lien can't reach the client's own policy", fb: "A health insurer may assert subrogation against UM/UIM coverage." },
            { a: "Pay Clearwater from the UIM funds today", fb: "Check the rules first: plan language and state law decide." }
          ] },
          { t: "number", q: "Clearwater's lien is $6,500.00. It says the PIP carrier already reimbursed it $2,200.00 of those claims. Once that's confirmed in writing, how much of Clearwater's lien is still open?", answer: 4300, tol: 0.01, unit: "$", fb: "$6,500.00 − $2,200.00 = $4,300.00. When PIP reimburses health insurance, PIP satisfies that part of the lien. Until the payment is confirmed in writing, treat the whole lien as open." },
          { t: "fields", q: "Write the Notes entry once Clearwater confirms it in writing.", fields: [
            { label: "Notes entry", re: "^(?=.*clearwater)(?=.*\\$?2,?200)(?=.*\\$?4,?300).*$", answer: "Clearwater confirmed in writing that PIP reimbursed $2,200.00 of its lien. Remaining Clearwater lien: $4,300.00." }
          ] }
        ]
      }
    ]
  }
});
