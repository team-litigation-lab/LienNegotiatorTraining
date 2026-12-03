Object.assign(window.CS_PRACTICE, {
  "ln1-check": {
    title: "Day 1 Knowledge Check",
    intro: "Check what you learned today about finding each kind of lien, the eight steps from payors to close-out, and requesting medical bill reductions.",
    scenarios: [
      {
        title: "Identifying Liens, the Eight Steps & Medical Bill Reductions",
        brief: ["Answer each question from today's lesson slides. Client: John Doe."],
        steps: [
          { t: "choice", q: "John Doe's case has just finished settlement negotiations. When does lien negotiation start, and when must it be done?", options: [
            { a: "It starts once the client has been paid, and runs until every lienholder agrees", fb: "Too late. Lien negotiation has to be finished before the client's funds are disbursed, not after." },
            { a: "It starts right after settlement negotiations are finalized, and must be finished before the client's funds are disbursed", ok: true, fb: "Right. Don't let the file sit once the case settles. Every lien has to be resolved before a dollar goes to the client." },
            { a: "It starts when the first lien notice arrives, whenever that is", fb: "Waiting for notices risks missing liens. Negotiation starts right after the settlement is finalized, and liens are identified from intake onward." }
          ] },
          { t: "choice", q: "John Doe qualifies for Medicare, but he was never taken to the emergency room. What do you do?", options: [
            { a: "Contact the Medicare hotline to submit the subrogation claim anyway", ok: true, fb: "Right. With Medicare, the ER visit isn't the trigger. If the client qualifies, you submit the subrogation claim whether or not he was transported to the ER." },
            { a: "Nothing: without an ER visit, Medicare has no claim", fb: "That's the health insurance check, not the Medicare rule. Qualifying for Medicare is enough to start the claim, ER or no ER." },
            { a: "Wait for Medicare to send a notice of lien", fb: "Don't wait. If John qualifies for Medicare, you contact the Medicare hotline and submit the subrogation claim yourself." }
          ] },
          { t: "choice", q: "John Doe's hospital bill shows his health insurance paid part of his ER visit. What are your next steps?", options: [
            { a: "Subtract the insurance payment from the bill and treat that part as closed", fb: "A paid bill isn't gone: the insurer may want repayment. Check whether it's handling subrogation before you treat anything as closed." },
            { a: "Ask John to repay the insurer himself, outside the settlement", fb: "Lienholders are repaid from the settlement funds. Your job is to confirm the claim and get the final lien letter, not to send John to pay it." },
            { a: "Call the insurer to check whether it's handling the subrogation, file the subrogation claim, and get the final subrogation lien letter", ok: true, fb: "Right. Those are the last three of the six health insurance steps, after verifying coverage and the HI ID, the ER visit, and the hospital bill." }
          ] },
          { t: "choice", q: "John Doe was treated at a Veterans Affairs facility after the accident. Who do you call, and what do you ask for?", options: [
            { a: "The VA doctor who treated him, for his medical records", fb: "Records aren't the lien. Each VA facility's Revenue Office handles third-party recoveries: that's who confirms a lien and sends the statement." },
            { a: "The facility's Revenue Office: ask for the Third-Party Liability Unit, confirmation of any active lien or subrogation claim, and a copy of the lien or billing statement", ok: true, fb: "Right. That statement goes in the file and later onto the net sheet." },
            { a: "Medicare, since the VA reports its claims through Medicare", fb: "The VA is its own lienholder. Call the facility's Revenue Office, which is responsible for third-party recoveries." }
          ] },
          { t: "choice", q: "John Doe was hurt on the job and may be getting workers' compensation benefits. How do you identify a workers' comp lien?", options: [
            { a: "Ask John during intake, check the court or comp board records, and contact the workers' comp carrier", ok: true, fb: "Right. Each step confirms the one before it. John may not remember every benefit paid, so the records and the carrier give the real picture." },
            { a: "Ask John, and rely on what he remembers", fb: "The client's memory isn't enough. Check the court or comp board records and contact the carrier too." },
            { a: "Contact his employer's HR department for a payroll history", fb: "The lien is for benefits paid (medical expenses, temporary disability and permanent impairment benefits). Ask John, check comp board records and contact the carrier." }
          ] },
          { t: "choice", q: "John Doe tells you another law firm handled his case before your firm took it over. What does that mean for the settlement?", options: [
            { a: "Nothing: once the client changes firms, the old firm loses any claim", fb: "Not so. A prior attorney who was terminated or replaced before the case settled may have a legal right to payment from the proceeds." },
            { a: "The prior firm automatically gets half the attorney's fee", fb: "The deck gives no such rule. Treat it as a possible lien and find out from the former attorney whether they're asserting a claim." },
            { a: "There may be a prior attorney lien: ask John, review the case file, and contact the former attorney for their position in writing", ok: true, fb: "Right. A charging lien or quantum meruit claim arises when the client changed attorneys mid-case and the case later settles. Resolve it before funds are distributed." }
          ] },
          { t: "choice", q: "A health plan rep tells you on the phone that John Doe's balance is \"about $4,000.\" What do you do with that figure?", options: [
            { a: "Put $4,000.00 on the net sheet and move on", fb: "A phone estimate isn't a number you can use. You need the plan's position in writing, with the exact amounts paid." },
            { a: "Ask for written confirmation of the lien or subrogation claim, with an itemized ledger or payment summary of the exact amounts paid", ok: true, fb: "Right. That's Step 2. Save it in the case file and keep it updated as treatment continues." },
            { a: "Ask the rep to accept a reduction on the call", fb: "First confirm the claim and the exact amounts in writing. Negotiation comes later, once the attorney decides to request a reduction." }
          ] },
          { t: "choice", q: "A billing rep agrees to a reduction for John Doe on a call, and says the letter will follow. Can you pay the reduced amount now?", options: [
            { a: "Yes: a verbal yes from the billing rep is enough", fb: "A verbal yes is the common mistake. No payment is made until written confirmation of the reduced amount is received." },
            { a: "Yes, as long as you note the call in the file", fb: "Notes help, but they don't replace the provider's written confirmation. Until it's agreed in writing, the full amount stays." },
            { a: "No: wait for written confirmation, then check the client name, dates of service, account and reduced figure against what was agreed", ok: true, fb: "Right. That's Step 6. If the letter doesn't match the agreement, catch it now, before the check is cut." }
          ] },
          { t: "choice", q: "John Doe's chiropractic bills are lien-free: no LOP, no lien filed. Should you still ask the provider for a reduction?", options: [
            { a: "No: without a lien, the bill isn't the firm's concern", fb: "The client still owes the bill. Lowering it raises his net settlement and keeps debt collectors from calling after the case closes." },
            { a: "Yes: it's still wise to negotiate it lower and pay it from the settlement", ok: true, fb: "Right. Skipping the request because there's no formal lien is a common mistake. Lowering it still helps the client." },
            { a: "Only if the provider asks to be paid from the settlement", fb: "Don't wait for the provider. Negotiating lien-free bills lower and settling them from the settlement is still the wise move." }
          ] },
          { t: "choice", q: "You're preparing John Doe's reduction request on an LOP bill. How should you use the deck's cash vs. LOP price comparison table?", options: [
            { a: "Learn the pattern: LOP charges run well above cash prices, which is why there's room to ask for a reduction", ok: true, fb: "Right. The figures are the deck's illustrative comparison. Compare the final bill to standard pricing for that treatment (it varies by state) to set your maximum offer." },
            { a: "Quote the table's cash price to the provider as the fair price for that treatment", fb: "Citing a number from that table to a provider as fact is the mistake the deck warns about. The figures are illustrative." },
            { a: "Put the table's cash price on the net sheet in place of the bill", fb: "The net sheet carries the actual bill until a reduction is agreed in writing. The table only shows why LOP bills leave room to negotiate." }
          ] }
        ]
      }
    ]
  },
  "ln2-check": {
    title: "Day 2 Knowledge Check",
    intro: "Check what you learned today about spotting ERISA plans, escalating a denial, the government plan workflows and your case tools.",
    scenarios: [
      {
        title: "ERISA, Government Plans & Know Your Tools",
        brief: ["Answer each question from today's lesson slides and Know Your Tools. Client: John Doe."],
        steps: [
          { t: "choice", q: "John Doe's EOB shows \"Aetna\" and \"Administrative Services Only (ASO).\" How do you treat the plan?", options: [
            { a: "As commercial insurance under state law, because Aetna is an insurance company", fb: "That's the pitfall \"Aetna means it's insurance.\" ASO means the employer pays the claims, and Aetna only administers them." },
            { a: "As an ERISA plan: ASO means the employer pays the claims, so treat Aetna as a TPA-equivalent", ok: true, fb: "Right. A claim handled by Aetna, Cigna or BCBS doesn't mean they paid it. ASO is still ERISA." },
            { a: "As a government plan, because it is federally regulated", fb: "ERISA plans are private, employer-sponsored plans under federal law, not government plans. ASO here means the employer pays: ERISA applies." }
          ] },
          { t: "choice", q: "A reimbursement demand for John Doe arrives from Rawlings, \"on behalf of the health plan.\" What is Rawlings, and what do you ask?", options: [
            { a: "The plan administrator: negotiate the ERISA terms with Rawlings", fb: "Rawlings is a recovery and subrogation vendor, not the plan administrator. It enforces liens but doesn't control the ERISA rules." },
            { a: "The plan itself: the lien's rights come from Rawlings's demand", fb: "Rights come from the plan document, not the recovery vendor's letter." },
            { a: "A recovery vendor: ask who the plan sponsor (employer) is, who the TPA or ASO administrator is, and whether the plan is self-funded under ERISA", ok: true, fb: "Right. That's Step 3C of the flowchart. Then request the plan documents from the actual TPA or employer." }
          ] },
          { t: "choice", q: "John Doe's losses exceed his settlement. Can you argue his self-funded ERISA plan must wait until he's made whole?", options: [
            { a: "No: the Made Whole Doctrine protects the client under state law, but it does not apply to ERISA liens", ok: true, fb: "Right. ERISA is federal law, which can override state lien reduction rules. Made Whole and Common Fund may not apply. Negotiation depends on the plan documents." },
            { a: "Yes: every health plan is repaid only after the client is made whole", fb: "That's the state-law Made Whole Doctrine, and it does not apply to ERISA liens." },
            { a: "Yes, if the plan's logo is BCBS or UHC", fb: "A logo doesn't decide anything. If the plan is self-funded ERISA, the Made Whole Doctrine doesn't apply." }
          ] },
          { t: "choice", q: "Medicare sends a Conditional Payment Letter for John Doe. At which stage can you get Medicare's lien reduced?", options: [
            { a: "After the Final Demand Letter, by negotiating the final amount", fb: "The Final Demand states the final amount and the payment deadline. Reductions happen earlier, when you review the CPL." },
            { a: "When you review the CPL and dispute unrelated charges, with medical records, physician statements or a timeline clarification", ok: true, fb: "Right. That's the only stage where reductions are possible. The CPL is a preliminary lien, not the final amount, so check it for unrelated treatment, pre-existing conditions and wrong dates of service." },
            { a: "At any stage, by presenting a hardship argument", fb: "Medicare is a strong statutory lien. Reductions come only from disputing unrelated charges on the CPL." }
          ] },
          { t: "choice", q: "Medicare issues its Final Demand Letter for John Doe's case. What do you need to watch?", options: [
            { a: "Nothing: Medicare deducts the amount from John's benefits", fb: "The firm pays Medicare from the settlement. Late payment can bring penalties and interest." },
            { a: "Send it to the client to pay", fb: "Medicare is paid from the settlement, then the case is closed only when Medicare confirms satisfaction." },
            { a: "The payment deadline, usually 60 days: late payment can bring penalties and interest", ok: true, fb: "Right. Then pay, get proof of payment and case closure confirmation, and upload them to the case management system and lien tracking module." }
          ] },
          { t: "choice", q: "John Doe has Medicare, and his spouse's employer plan is ERISA. No lien notice has arrived from either. What do you do?", options: [
            { a: "Wait for a lien notice before contacting either plan", fb: "That's the rule for non-priority plans like Medicaid, PEBA and Marketplace. ERISA and Medicare are priority plans." },
            { a: "Send a Letter of Representation to both automatically, whether or not a lien notice arrives", ok: true, fb: "Right. ERISA, Medicare, VA and TRICARE are the priority plans to chase immediately: they have absolute rights to recover, and early action prevents settlement delays." },
            { a: "Contact Medicare only; an ERISA plan has to come to you", fb: "ERISA (private) is one of the Big Four priority plans along with Medicare, VA and TRICARE. Chase it immediately too." }
          ] },
          { t: "choice", q: "John Doe's ERISA plan denied a reduction. You called the adjuster the same day, and the adjuster still refuses. What's your next step?", options: [
            { a: "Request supervisor review, as a final attempt before the attorney withdraws the case", ok: true, fb: "Right. Supervisors have more flexibility. If that fails, send a written justification to the supervisor, then escalate to the attorney." },
            { a: "Accept the full lien and close the file", fb: "Don't give up after one call. The escalation goes phone call, supervisor review, written justification, then attorney escalation." },
            { a: "Tell John to call the plan himself", fb: "Escalation stays with the firm: next is supervisor review, then written justification, then the attorney." }
          ] },
          { t: "choice", q: "John Doe asks you whether his ERISA plan will have to reduce its lien. What do you tell him?", options: [
            { a: "That it will, since ERISA plans usually reduce", fb: "Don't promise reductions. ERISA liens are harder to reduce, and reductions are limited." },
            { a: "Your opinion of his ERISA rights, so he knows what to expect", fb: "Don't communicate ERISA opinions to clients. That belongs to the attorney." },
            { a: "That you'll pass his question to the attorney, without promising a reduction or giving an ERISA opinion", ok: true, fb: "Right. ERISA's do-nots include promising reductions and communicating ERISA opinions to clients. The attorney sets the negotiation limits and legal strategy." }
          ] },
          { t: "choice", q: "John Doe's Medicaid lien statement has arrived. Which is true of the Medicaid lien?", options: [
            { a: "It can include his lost wages", fb: "Medicaid liens are limited to medical expenses only." },
            { a: "It's limited to medical expenses, the state's rules control any reduction, and the case isn't closed until the lien release is confirmed", ok: true, fb: "Right. Each state has its own Medicaid recovery process, and not all states allow negotiation. Pay the state agency and get the lien release and satisfaction confirmation." },
            { a: "It works the same way in every state, like ERISA", fb: "ERISA rules are the same nationwide; Medicaid lien rules vary by state, and state law controls how reductions are calculated." }
          ] },
          { t: "choice", q: "In the PIP Log, a provider's charges for John Doe are $3,000.00, PIP paid $1,600.00, there are no other payments, and adjustments are $200.00. What balance is owed?", options: [
            { a: "$1,400.00", fb: "That leaves out the adjustments. Square it: charges – PIP – other payments – adjustments = balance owed." },
            { a: "$1,200.00", ok: true, fb: "Right. $3,000.00 – $1,600.00 – $0.00 – $200.00 = $1,200.00. The provider's own ledger can lag behind the PIP Log, so square every bill with it." },
            { a: "$3,000.00", fb: "That's the charges, not the balance. Take off what PIP paid, other payments and adjustments." }
          ] }
        ]
      }
    ]
  },
  "ln3-check": {
    title: "Day 3 Knowledge Check",
    intro: "Check what you learned today about the Demo Guide's naming conventions and letters, the final net sheet, the settlement release and the client's decision.",
    scenarios: [
      {
        title: "Process Questions, the Live Demo & the Demo Guide",
        brief: ["Answer each question from the Demo Guide, the process questions and today's case work. Client: John Doe."],
        steps: [
          { t: "choice", q: "Your first name is Ana, and you're saving John Doe's reduction request for Riverton Spine & Rehab. What do you name the file?", options: [
            { a: "Riverton Spine & Rehab - Reduction Request - John Doe", fb: "The convention starts with MED and ends with your first name: MED - Provider's name - Reduction Request (your first name only)." },
            { a: "MED - Riverton Spine & Rehab - Reduction Request (Ana)", ok: true, fb: "Right. MED - Provider's name - Reduction Request (your first name only), like the guide's example MED - Medview Inc. - Reduction Request (Michelle)." },
            { a: "MED - Riverton Spine & Rehab - Reduction Request (Ana Smith)", fb: "Close, but the convention takes your first name only." }
          ] },
          { t: "choice", q: "What is the subject line of the email that sends John Doe's reduction request to the provider?", options: [
            { a: "Reduction Request for John Doe", fb: "The convention is Type of Request | LAST NAME, FIRST NAME of the client, in capitals." },
            { a: "MED - Reduction Request (your first name)", fb: "That's the file-naming style, not the subject line. The subject is Type of Request | LAST NAME, FIRST NAME." },
            { a: "Billing Reduction Request | DOE, JOHN", ok: true, fb: "Right. Type of Request | LAST NAME, FIRST NAME of the client, as in the guide's example." }
          ] },
          { t: "choice", q: "What must the reduction request email to the provider say about the client?", options: [
            { a: "The client's name and date of loss (DOL), with thanks for the care given and the bill reduction request attached", ok: true, fb: "Right. The template thanks the provider for the care given to LAST NAME, FIRST NAME - DOL mm/dd/yyyy, and points to the attached bill reduction request." },
            { a: "The client's full medical history, so the provider can judge the request", fb: "The template doesn't send a medical history. It names the client and the DOL and attaches the bill reduction request." },
            { a: "Only the account number, to protect the client's privacy", fb: "The provider needs to match the request to its patient: the template gives the client's name and DOL." }
          ] },
          { t: "choice", q: "A provider on John Doe's file isn't easily identifiable from the bill. How do you find it?", options: [
            { a: "Ask the defendant's insurer who the provider is", fb: "The Demo Guide points you to Google search or the NPI lookup sites, not the other side's insurer." },
            { a: "Leave it off the net sheet until the provider contacts you", fb: "Leaving a provider off risks a missed bill. Find it with Google search or an NPI lookup." },
            { a: "Use Google search or a National Provider Identifier (NPI) lookup such as npino.com or npidb.org", ok: true, fb: "Right. That's the Demo Guide's advice for providers that are not easily identifiable." }
          ] },
          { t: "choice", q: "John Doe's case has two types of settlement, BI and UM. How do you name the Settlement Release Forms?", options: [
            { a: "One file: John Doe – Settlement Release Forms", fb: "Each release is named by its type, so there's one file for BI and one for UM." },
            { a: "John Doe – Settlement Release Form BI, and John Doe – Settlement Release Form UM", ok: true, fb: "Right. The guide says to name each Settlement Release Form by its type." },
            { a: "Settlement Release Form 1 and Settlement Release Form 2", fb: "Number them and nobody can tell which is which. Name each by its type: Client's Name – Settlement Release Form BI or UM." }
          ] },
          { t: "choice", q: "You're sending John Doe his closing statement and settlement release forms. What's the email's subject line?", options: [
            { a: "DOE, JOHN - Closing Statement and Settlement Release Form/s", ok: true, fb: "Right. LAST NAME, FIRST NAME of the client - Closing Statement and Settlement Release Form/s. The email asks John to review, sign and return the documents." },
            { a: "Closing Statement | DOE, JOHN", fb: "That borrows the reduction request's Type of Request | NAME pattern. The client email uses LAST NAME, FIRST NAME - Closing Statement and Settlement Release Form/s." },
            { a: "John Doe – Closing Statement (your name)", fb: "That's the closing statement's file name, not the email subject line." }
          ] },
          { t: "choice", q: "You're finalizing John Doe's net sheet. One provider's bill in the file is out of date. What do you do?", options: [
            { a: "Use the old bill, since it's what's in the file", fb: "Check every date: a bill or payoff can be out of date. Request the updated bill or payoff first." },
            { a: "Estimate the current balance from the old bill and the PIP Log", fb: "Don't estimate a balance you can ask for. Request the updated bill; the provider sends the corrected one." },
            { a: "Request the updated bill or payoff from the provider, then finalize with the corrected bills, updated payoffs and each agreed reduction", ok: true, fb: "Right. The final net sheet carries the corrected bills, updated payoffs and agreed reductions, and the closing statement must match it exactly." }
          ] },
          { t: "choice", q: "A provider has received John Doe's reduction request but hasn't agreed to anything yet. What goes on the final net sheet for that provider?", options: [
            { a: "The balance owed until a reduction is agreed in writing", ok: true, fb: "Right. A requested or discussed reduction isn't a number you can use. Until it's agreed in writing, the full amount stays." },
            { a: "The amount you asked for in the reduction request", fb: "Asking isn't agreeing. Putting a requested figure on the net sheet is the mistake: the full amount stays until it's agreed in writing." },
            { a: "Nothing, until the provider answers", fb: "Leaving the bill off overstates John's net. Carry the balance owed until a reduction is agreed in writing." }
          ] },
          { t: "choice", q: "John Doe asks what happens once he signs the settlement release. What's the accurate answer?", options: [
            { a: "He can still sue the at-fault party later if new bills come in", fb: "Not once he signs. The release is binding, and he gives up further claims covered by it. That's why the terms are reviewed with him first." },
            { a: "It's binding: he gives up further claims covered by the release, so you review the terms with him before he signs", ok: true, fb: "Right. If a client signs without understanding, disputes and surprises follow, for example about who is responsible for the liens." },
            { a: "Nothing changes until the closing statement is signed", fb: "The release is binding once signed, on its own. Review its terms with the client before he signs." }
          ] },
          { t: "choice", q: "John Doe is unsure about accepting the settlement. A coworker suggests telling him it's his only chance so he'll sign quickly. What do you do?", options: [
            { a: "Push him to sign, since a quick signature closes the file sooner", fb: "That crosses the ethical line. Pressuring a client to accept a settlement isn't the legal team's role." },
            { a: "Tell him what you'd do in his place", fb: "Advice on whether to settle belongs to the attorney, not you. Make sure he can reach the attorney and decides for himself." },
            { a: "Don't pressure him: the decision is his, made with the attorney's advice, so refer his questions to the attorney", ok: true, fb: "Right. The legal team explains and advises; the client makes an informed decision. Pressure is where the ethical boundary is crossed." }
          ] }
        ]
      }
    ]
  }
});
