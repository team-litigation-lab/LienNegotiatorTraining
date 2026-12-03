Object.assign(window.CS_PRACTICE, {
  "ln1-check": {
    title: "Day 1 Knowledge Check",
    intro: "Check what you learned today about finding each kind of lien, the eight steps from payors to close-out, and requesting medical bill reductions: 20 questions, then 5 process questions on the day's workflow.",
    scenarios: [
      {
        title: "Knowledge questions",
        brief: ["Answer each question from today's lesson slides: liens, lien holders, the eight steps and reductions. Client: John Doe."],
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
          ] },
          { t: "choice", q: "John Doe asks why his providers and lienholders get paid before he does. What is a lien, in plain terms?", options: [
            { a: "A bill the client can pay whenever he likes, after the case closes", fb: "A lien isn't left for later. It's a claim attached to the settlement, and it's paid from the settlement before the client's portion." },
            { a: "A legal claim on the settlement by someone who paid for or gave care, or advanced money, repaid from the settlement before the client's portion", ok: true, fb: "Right. That's why every lien is found and resolved before a dollar goes to John." },
            { a: "A fee the firm charges for handling the case", fb: "The firm's fee is the attorney's fee, a separate line. A lien is a third party's claim on the settlement, paid before the client's portion." }
          ] },
          { t: "choice", q: "Harbor Point Chiropractic treated John Doe for four months after the accident and is waiting to be paid from the settlement. What type of lien is it?", options: [
            { a: "A miscellaneous lien", fb: "Miscellaneous liens don't come from treatment. A provider's claim for care after the accident is a medical lien." },
            { a: "A pre-settlement lien", fb: "Pre-settlement liens come from funding companies. Harbor Point treated John, so it's a medical lien." },
            { a: "A medical lien", ok: true, fb: "Right. Medical liens are claims by healthcare providers for services given after the accident, attached to the settlement." }
          ] },
          { t: "choice", q: "Bridgeway Funding advanced John Doe $3,000.00 while his case was pending. What type of lien is it?", options: [
            { a: "A pre-settlement lien", ok: true, fb: "Right. Funding companies give loans or advances while the case is pending and expect to be repaid from the settlement. Clients often forget to mention them, so ask." },
            { a: "Not a lien: it's a personal loan between John and Bridgeway", fb: "It's repaid from the settlement, so it's a pre-settlement lien. Missing one is a common mistake." },
            { a: "A medical lien", fb: "Bridgeway didn't treat John. It's a funding company, so this is a pre-settlement lien." }
          ] },
          { t: "choice", q: "John Doe's first law firm, Corley & Banks, claims fees for its work before he changed firms. What type of lien is it?", options: [
            { a: "A miscellaneous lien", fb: "There's a specific category for this: an attorney lien, a claim by an attorney for unpaid legal services on the case." },
            { a: "An attorney lien", ok: true, fb: "Right. An attorney lien makes sure the earlier attorney is paid for work on the case. Get the former attorney's position in writing." },
            { a: "Nothing to account for, since John has a new firm now", fb: "The earlier attorney's claim still has to be accounted for before funds are distributed." }
          ] },
          { t: "choice", q: "A notice from the state claims part of John Doe's settlement for unpaid child support. What type of lien is it?", options: [
            { a: "A workers' compensation lien", fb: "That's an insurer recovering benefits paid to an injured employee. Child support is a miscellaneous lien." },
            { a: "None: only treatment creates liens", fb: "Miscellaneous liens don't come from treatment, which is exactly why they're easy to miss." },
            { a: "A miscellaneous lien: it isn't a medical, attorney or pre-settlement lien", ok: true, fb: "Right. Unpaid debts, child support and government claims are miscellaneous liens. It's resolved from the settlement before John is paid." }
          ] },
          { t: "choice", q: "What is the difference between subrogation and a reduction?", options: [
            { a: "Subrogation is the payor's right to be repaid from the settlement for what it paid; a reduction is asking a lienholder to accept less than the full amount", ok: true, fb: "Right. Subrogation is the claim. A reduction is what you negotiate on it." },
            { a: "They mean the same thing: both lower the bill", fb: "Subrogation doesn't lower anything. It's the payor's right to be repaid. The reduction is the request to take less." },
            { a: "Subrogation is a request to the provider; a reduction is filed with the court", fb: "Neither is filed with the court. Subrogation is the payor's right to repayment; a reduction is a negotiated lower amount." }
          ] },
          { t: "choice", q: "John Doe's workers' comp carrier asserts a lien. What does a workers' comp lien cover?", options: [
            { a: "Only his lost wages", fb: "It covers more than wages: the benefits paid, which are medical expenses and temporary disability and permanent impairment benefits." },
            { a: "The pain and suffering part of his settlement", fb: "The carrier recovers what it paid out, not a share of pain and suffering: medical expenses, temporary disability and permanent impairment benefits." },
            { a: "The benefits paid to him: medical expenses, temporary disability and permanent impairment benefits", ok: true, fb: "Right. Confirm the figures with the comp board records and the carrier, since John may not remember every benefit paid." }
          ] },
          { t: "choice", q: "Riverton Spine & Rehab treated John Doe under an LOP. What does that mean for its bill?", options: [
            { a: "The provider treated him with no bill at all", fb: "An LOP doesn't waive the bill. It promises the provider will be paid from the settlement." },
            { a: "The provider agreed to treat him now and be paid from the settlement, so its bill is a lien on the settlement", ok: true, fb: "Right. A letter of protection makes the bill a lien. LOP charges often run above cash prices, which leaves room to ask for a reduction." },
            { a: "John's health insurance pays the bill in full", fb: "An LOP means the provider waits for the settlement, not the health insurer. The bill is paid from the settlement." }
          ] },
          { t: "choice", q: "How do you set your maximum offer before you request a reduction on John Doe's bill?", options: [
            { a: "Ask the provider what it would accept, and use that", fb: "Start from your own figure, not theirs. Compare the final bill to standard pricing for that treatment, which varies by state." },
            { a: "Use the cash price from the deck's comparison table", fb: "Those figures are illustrative, not a price to quote. Compare the final bill to standard pricing for that treatment in that state." },
            { a: "Compare the final bill to standard pricing for that treatment, which varies by state", ok: true, fb: "Right. That comparison sets your maximum offer, and the request goes out in writing." }
          ] },
          { t: "choice", q: "On John Doe's settlement breakdown, what is the total net disbursement?", options: [
            { a: "The total settlement before anything comes off", fb: "That's the starting figure. The net disbursement is what's left for John after the deductions." },
            { a: "What John receives: the settlement minus medical bills and expenses, liens, and attorney's fees", ok: true, fb: "Right. Every dollar you save on a lien shows up here, in John's net recovery." },
            { a: "The total of the liens owed", fb: "The liens are one deduction. The net disbursement is what's left for John after the medical bills and expenses, liens and attorney's fees." }
          ] }
        ]
      },
      {
        title: "Process questions",
        brief: ["Put today's workflow in order, and pick the next step mid-process. Client: John Doe."],
        steps: [
          { t: "order", proc: true, q: "John Doe has health insurance and was hurt in a car accident. Put the six health insurance steps in order.", items: [
            "Verify the coverage and the HI ID",
            "Confirm whether he went to the ER",
            "Review the hospital bill for an insurance payment",
            "Call the insurer to check whether it's handling the subrogation",
            "File the subrogation claim",
            "Get the final subrogation lien letter"
          ] },
          { t: "order", proc: true, q: "John Doe's case is in the lien negotiation phase. Put the lien verification steps in order.", items: [
            "Collect his coverage information",
            "Confirm the treatments he received",
            "Verify his last day of treatment",
            "Verify each lien balance",
            "Request the final lien balances",
            "Negotiate the liens"
          ] },
          { t: "order", proc: true, q: "John Doe mentions he had a lawyer before your firm. Put the steps for a possible prior attorney lien in order.", items: [
            "Ask John about the earlier representation",
            "Review the case file for the prior firm's work",
            "Contact the former attorney for their position in writing",
            "Resolve the claim before any funds are distributed"
          ] },
          { t: "choice", proc: true, q: "A provider agreed on a call to reduce John Doe's bill to $2,500.00. Its written confirmation arrives showing $2,900.00. What do you do next?", options: [
            { a: "Pay $2,500.00, since that's what was agreed on the call", fb: "The call isn't the agreement on paper. Nothing is paid until the written figure matches what was agreed." },
            { a: "Go back to the provider to correct the letter to the agreed $2,500.00 before any check is cut", ok: true, fb: "Right. That's why you check the client name, dates of service, account and reduced figure against what was agreed. Catch it before the check is cut." },
            { a: "Pay $2,900.00 and note the difference in the file", fb: "That gives away $400.00 of John's money. Get the letter corrected to the agreed figure first." }
          ] },
          { t: "choice", proc: true, q: "The provider's written confirmation of John Doe's reduced balance has arrived, and it matches what was agreed. What comes next?", options: [
            { a: "Save it in the case file and put the reduced figure on the net sheet, to be paid from the settlement", ok: true, fb: "Right. Now the reduced figure is one you can use. It's paid from the settlement before John's portion is disbursed." },
            { a: "Send it to John so he can pay the provider", fb: "Lienholders are paid from the settlement funds, not by the client directly." },
            { a: "Keep the full balance on the net sheet until the case closes", fb: "Once the reduction is agreed in writing, the reduced figure replaces the full balance on the net sheet." }
          ] }
        ]
      }
    ]
  },
  "ln2-check": {
    title: "Day 2 Knowledge Check",
    intro: "Check what you learned today about spotting ERISA plans, escalating a denial, the government plan workflows and your case tools: 20 questions, then 5 process questions on the day's workflow.",
    scenarios: [
      {
        title: "Knowledge questions",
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
          ] },
          { t: "choice", q: "A lien letter for John Doe reads: \"Peach State Health Plan · Fully insured group policy GRP-41208 · Notice of subrogation interest.\" What governs this plan's reduction?", options: [
            { a: "Federal ERISA: the plan's own terms override state law", fb: "That's a self-funded plan. This policy is fully insured, so state law governs." },
            { a: "State law: it's a fully insured plan, regulated by the state", ok: true, fb: "Right. The state's subrogation and reduction rules apply, including protections such as the Made Whole Doctrine where the state has them." },
            { a: "Nothing: health plans can't claim a share of a settlement", fb: "It can, through subrogation. The question is whose rules apply: here, the state's." }
          ] },
          { t: "choice", q: "John Doe's EOB reads: \"Administered by BCBS of Georgia · Plan Sponsor: Hartwell Logistics, Inc. · Self-funded group health plan.\" What kind of plan is it?", options: [
            { a: "ERISA self-funded: the employer funds the plan and BCBS only administers it, so federal law and the plan's terms govern", ok: true, fb: "Right. The logo is the administrator. The plan sponsor funds the claims, so Made Whole and Common Fund may not apply." },
            { a: "Fully insured BCBS: state law governs", fb: "BCBS is acting as administrator for a self-funded employer plan. That makes it ERISA self-funded, not state-regulated." },
            { a: "Medicaid, because BCBS administers some state plans", fb: "There's no state agency here: an employer plan, self-funded, administered by BCBS." }
          ] },
          { t: "choice", q: "A letter arrives from the Department of Veterans Affairs: \"Notice of claim for medical care provided\" to John Doe. How is this claim handled?", options: [
            { a: "Under state law, like a fully insured plan", fb: "The VA recovers under federal law and its own process, not state insurance law." },
            { a: "John handles it himself after the settlement", fb: "The claim attaches to the recovery. The firm resolves it before funds go out." },
            { a: "As a federal recovery claim: resolve it with the VA before disbursing", ok: true, fb: "Right. VA and TRICARE recover under federal law and their own process. The amount is held until it's resolved." }
          ] },
          { t: "choice", q: "What does the Common Fund Doctrine ask a health plan to do?", options: [
            { a: "Share in the cost of getting the recovery, such as the attorney's fees and costs, by reducing its lien", ok: true, fb: "Right. The plan benefits from the client's lawyer's work, so it shares the procurement costs. With a self-funded ERISA plan it may not apply: the plan documents control." },
            { a: "Wait until the client has been fully compensated before it's repaid", fb: "That's the Made Whole Doctrine. Common Fund is about sharing the attorney's fees and costs of the recovery." },
            { a: "Pay the client's medical bills that aren't covered", fb: "It doesn't add coverage. It asks the plan to share the cost of the recovery it's being repaid from." }
          ] },
          { t: "choice", q: "John Doe's only coverage is a Marketplace plan, and no lien notice has arrived. What do you do?", options: [
            { a: "Send a Letter of Representation right away, as with Medicare", fb: "That's the rule for the priority plans (ERISA, Medicare, VA and TRICARE). Marketplace is a non-priority plan." },
            { a: "Wait for a lien notice before contacting the plan", ok: true, fb: "Right. Non-priority plans like Medicaid, PEBA and Marketplace are worked once a lien notice arrives." },
            { a: "Treat the plan as having no claim and close the file", fb: "Don't close it out. A non-priority plan can still send a lien notice; you wait for it, then work it." }
          ] },
          { t: "choice", q: "Which plans are the priority plans you chase immediately, lien notice or not?", options: [
            { a: "Medicaid, PEBA and Marketplace", fb: "Those are the non-priority plans you work once a lien notice arrives." },
            { a: "Any plan with a large balance", fb: "Priority comes from the plan's rights, not the size of the balance. The Big Four are ERISA, Medicare, VA and TRICARE." },
            { a: "ERISA, Medicare, VA and TRICARE", ok: true, fb: "Right. They have absolute rights to recover, so early action prevents settlement delays." }
          ] },
          { t: "choice", q: "You're reviewing John Doe's Medicare Conditional Payment Letter. Which charge can you dispute?", options: [
            { a: "An ER charge from the day of the accident", fb: "That's accident-related care. Dispute charges for unrelated treatment, pre-existing conditions or wrong dates of service." },
            { a: "Treatment for a back condition he had before the accident", ok: true, fb: "Right. Pre-existing conditions, unrelated treatment and wrong dates of service are what you dispute on the CPL, with medical records, physician statements or a timeline clarification." },
            { a: "Physical therapy prescribed for his accident injuries", fb: "Accident-related therapy belongs on the CPL. Look for unrelated treatment, pre-existing conditions or wrong dates of service." }
          ] },
          { t: "choice", q: "The firm has paid Medicare's Final Demand for John Doe. When is the Medicare lien closed?", options: [
            { a: "As soon as the payment is sent", fb: "Sending payment isn't the end. The case is closed only when Medicare confirms satisfaction." },
            { a: "When John's next Medicare statement arrives", fb: "John's statements don't close the lien. Get proof of payment and Medicare's closure confirmation." },
            { a: "Once you have proof of payment and Medicare's case closure confirmation, uploaded to the case management system and the lien tracking module", ok: true, fb: "Right. Medicare confirms satisfaction, and the proof goes on the file where the team can find it." }
          ] },
          { t: "choice", q: "A provider's own ledger for John Doe shows a higher balance than the PIP Log supports. Which do you trust?", options: [
            { a: "The provider's ledger, since it's the provider's bill", fb: "The provider's ledger can lag behind PIP payments. Square the bill with the PIP Log." },
            { a: "Square the bill with the PIP Log: the provider's ledger can lag behind it", ok: true, fb: "Right. Charges – PIP – other payments – adjustments = balance owed. Then confirm the corrected balance with the provider." },
            { a: "Split the difference between the two", fb: "Don't guess. The PIP Log shows what PIP paid and when; square the bill with it." }
          ] },
          { t: "choice", q: "John Doe has a child support lien. Where does it go on the Net Sheet?", options: [
            { a: "Under non-medical liens", ok: true, fb: "Right. The Net Sheet runs: settlement, fees, expenses, medical bills, non-medical liens, total net settlement." },
            { a: "Under medical bills", fb: "Child support isn't for treatment. It goes under non-medical liens." },
            { a: "Nowhere: it's paid after John gets his share", fb: "Every lien comes off before John's share. It goes under non-medical liens." }
          ] }
        ]
      },
      {
        title: "Process questions",
        brief: ["Put the day's plan workflows in order, and pick the next step mid-process. Client: John Doe."],
        steps: [
          { t: "order", proc: true, q: "John Doe has Medicare. Put the Medicare lien workflow in order.", items: [
            "Send the Letter of Representation without waiting for a notice",
            "Receive the Conditional Payment Letter",
            "Dispute unrelated charges on the CPL",
            "Receive the Final Demand Letter",
            "Pay before the deadline, usually 60 days",
            "Upload proof of payment and the closure confirmation"
          ] },
          { t: "order", proc: true, q: "John Doe's ERISA plan has denied a reduction. Put the escalation in order.", items: [
            "Call the adjuster the same day",
            "Request a supervisor review",
            "Send a written justification to the supervisor",
            "Escalate to the attorney"
          ] },
          { t: "choice", proc: true, q: "Rawlings sent John Doe's reimbursement demand. You've learned the plan sponsor, the TPA, and that the plan is self-funded under ERISA. What's next?", options: [
            { a: "Negotiate the amount with Rawlings on the next call", fb: "Not yet. The plan's rights come from the plan documents, so get them first." },
            { a: "Pay the demand, since self-funded ERISA plans can't be reduced", fb: "ERISA liens are harder to reduce, not impossible. Get the plan documents to see what the terms allow." },
            { a: "Request the plan documents from the actual TPA or employer", ok: true, fb: "Right. Negotiation depends on the plan documents, not the vendor's letter." }
          ] },
          { t: "choice", proc: true, q: "John Doe's Medicaid lien has been paid to the state agency from the settlement. What do you do before you close it?", options: [
            { a: "Get the lien release and satisfaction confirmation from the state agency", ok: true, fb: "Right. The Medicaid lien isn't closed until the release is confirmed." },
            { a: "Nothing: payment closes it", fb: "Payment alone doesn't close it. Get the lien release and satisfaction confirmation." },
            { a: "Ask John to confirm with Medicaid himself", fb: "Closing the lien is the firm's work: get the release and satisfaction confirmation from the state agency." }
          ] },
          { t: "order", proc: true, q: "You're assigned John Doe's settled case in today's Case Activity. Put the work in order.", items: [
            "Download the Settlement Release(s)",
            "Email the release(s) to your trainer",
            "Receive the fully executed release",
            "Draft the initial Net Sheet",
            "Prepare to send the Reduction Request"
          ] }
        ]
      }
    ]
  },
  "ln3-check": {
    title: "Day 3 Knowledge Check",
    intro: "Check what you learned today about the Demo Guide's naming conventions and letters, the final net sheet, the settlement release and the client's decision: 20 questions, then 5 process questions on the day's workflow.",
    scenarios: [
      {
        title: "Knowledge questions",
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
          ] },
          { t: "choice", q: "Your name is Ana. What do you name John Doe's closing statement?", options: [
            { a: "MED - John Doe - Closing Statement (Ana)", fb: "MED - starts the reduction request's name. The closing statement is Client's Name – Closing Statement (your name)." },
            { a: "John Doe – Closing Statement (Ana)", ok: true, fb: "Right. Client's Name – Closing Statement (your name)." },
            { a: "Closing Statement | DOE, JOHN", fb: "That's a subject line pattern, not a file name. The file is Client's Name – Closing Statement (your name)." }
          ] },
          { t: "choice", q: "Why must John Doe's closing statement match the final net sheet exactly?", options: [
            { a: "It doesn't have to: the closing statement can round the figures", fb: "Any difference means a wrong disbursement. The closing statement must match the final net sheet exactly." },
            { a: "Because the provider signs both", fb: "The client signs the closing statement. The match matters because both show what he receives after every deduction." },
            { a: "Both show what John receives after every deduction, and a mismatch means a wrong disbursement or a dispute", ok: true, fb: "Right. The net sheet summarizes the deductions; the closing statement is what John signs. They must tell the same story." }
          ] },
          { t: "choice", q: "What does John Doe's closing statement show?", options: [
            { a: "The full financial breakdown: the gross settlement, the attorney's fee, the costs, the medical bills and liens, and his net", ok: true, fb: "Right. Every deduction is itemized, so John can see exactly how the gross becomes his net." },
            { a: "Only his net amount, so it's easy to read", fb: "A bare net hides the deductions. The statement shows the gross settlement, the fee, the costs, the medical bills and liens, and the net." },
            { a: "Only the liens that were reduced", fb: "It shows every deduction, reduced or not, from the gross settlement down to John's net." }
          ] },
          { t: "choice", q: "When should John Doe see the final net sheet?", options: [
            { a: "Before any lien negotiation, so he knows the worst case", fb: "The initial net sheet comes earlier, but the final one waits for the agreed reductions, so its figures are accurate." },
            { a: "After the lien negotiations are finalized, so the figures are the agreed ones and won't change", ok: true, fb: "Right. A net sheet built on requested reductions can change and confuse the client. The final one carries the agreed, written figures." },
            { a: "Only after the funds are disbursed", fb: "By then it's too late for him to review it. He sees the final net sheet once the reductions are finalized, before he signs." }
          ] },
          { t: "choice", q: "Medicare has a lien on John Doe's settlement. Which kind of lien is that?", options: [
            { a: "A contractual lien", fb: "Medicare's right doesn't come from a contract John signed. It's created by law: a statutory lien." },
            { a: "A medical provider lien", fb: "Medicare isn't a treating provider. Its right to repayment is created by federal law: a statutory lien." },
            { a: "A statutory lien: the right to repayment is created by law", ok: true, fb: "Right. Statutory liens, like Medicare's and Medicaid's, are enforceable by law and must be repaid from the settlement." }
          ] },
          { t: "choice", q: "John Doe's health plan claims repayment under the reimbursement clause in its plan terms. Which kind of lien is that?", options: [
            { a: "A contractual lien: the right comes from the agreement", ok: true, fb: "Right. A contractual lien rests on the terms of the plan or agreement. A medical provider lien comes from the treating provider, for example under an LOP." },
            { a: "A statutory lien", fb: "Statutory liens are created by law, like Medicare's. This right comes from the plan's terms, so it's contractual." },
            { a: "A medical provider lien", fb: "The plan didn't treat John. Its right comes from its terms, so it's a contractual lien." }
          ] },
          { t: "choice", q: "Which factors usually move a provider to agree to a reduction on John Doe's bill?", options: [
            { a: "The firm's size and how many cases it sends the provider", fb: "That isn't what the provider weighs. Point to the case: a limited settlement, the other liens, client hardship and what's already been paid." },
            { a: "A limited settlement amount, the total of the other liens, client hardship, what PIP or insurance already paid, and prompt payment", ok: true, fb: "Right. Those are the factors providers consider, and your request should speak to them." },
            { a: "A promise that John will pay the rest later", fb: "Never promise that. Providers weigh the settlement amount, the other liens, client hardship, what's been paid and prompt payment." }
          ] },
          { t: "choice", q: "What makes John Doe's reduction request persuasive?", options: [
            { a: "A strongly worded letter threatening to stop payment", fb: "Pressure doesn't persuade. Documentation does: the settlement amount, a lien summary and a client hardship letter." },
            { a: "Keeping it short, with only the amount you want", fb: "A bare number gives the provider no reason to agree. Back it with the settlement amount, a lien summary and a hardship letter." },
            { a: "Documentation: the settlement amount, a lien summary and a client hardship letter", ok: true, fb: "Right. Evidence of a limited recovery shared among several liens makes approval more likely." }
          ] },
          { t: "choice", q: "Why does transparency in John Doe's closing statement matter?", options: [
            { a: "An itemized, clear statement builds his trust and prevents disputes, because he sees and agrees to every deduction before he signs", ok: true, fb: "Right. When the client understands each line, there are fewer questions and complaints after disbursement." },
            { a: "It doesn't: the client only needs to know his net", fb: "Showing only the net invites disputes. Itemize every deduction so he can see and agree to it." },
            { a: "It lets the firm change figures after he signs", fb: "Figures don't change after he signs. Transparency means he sees every deduction first." }
          ] },
          { t: "choice", q: "What is the Lien Negotiator's part after John Doe's case settles?", options: [
            { a: "Deciding whether John should accept the settlement", fb: "That's the client's decision, with the attorney's advice. The Lien Negotiator resolves the liens." },
            { a: "Negotiating and resolving the liens with providers and lienholders, within the attorney's limits, and keeping the client informed, so the funds can be disbursed", ok: true, fb: "Right. The attorney sets the limits and strategy; you work with providers and lienholders and keep John informed until disbursement." },
            { a: "Negotiating the settlement amount with the defendant's insurer", fb: "Settlement negotiation is finished by then. The Lien Negotiator's work is post-settlement: the liens." }
          ] }
        ]
      },
      {
        title: "Process questions",
        brief: ["Put the demo and closing workflow in order, and pick the next step mid-process. Client: John Doe."],
        steps: [
          { t: "order", proc: true, q: "Continue John Doe's case in today's Case Activity. Put the work in order.", items: [
            "Request updated bills and payoffs where the file is out of date",
            "Send your Reduction Requests",
            "Finalize the Net Sheet",
            "Draft the Closing Statement",
            "Email the Closing Statement and the Settlement Release Form(s) to John"
          ] },
          { t: "order", proc: true, q: "Put the reduction request for one of John Doe's providers in order.", items: [
            "Draft the bill reduction request letter",
            "Save it as MED - Provider's name - Reduction Request (your first name)",
            "Email it with the subject Billing Reduction Request | DOE, JOHN",
            "Get the provider's agreement in writing",
            "Carry the agreed figure onto the final net sheet"
          ] },
          { t: "choice", proc: true, q: "You asked a provider for John Doe's updated bill, and the corrected bill has arrived. What's next?", options: [
            { a: "Draft the closing statement right away", fb: "The closing statement comes after the net sheet is final. Work the corrected bill first." },
            { a: "Square it with the PIP Log and send the reduction request on the corrected balance", ok: true, fb: "Right. Updated bills first, then reduction requests, then the final net sheet and the closing statement." },
            { a: "File it, and keep the old figure on the net sheet", fb: "The corrected bill replaces the old one. Square it and send the reduction request on it." }
          ] },
          { t: "choice", proc: true, q: "John Doe's final net sheet is done, and you've drafted his closing statement. What do you do before you send it?", options: [
            { a: "Send it now; he'll catch any mistakes", fb: "Checking is your job, not the client's. Match the closing statement to the final net sheet first." },
            { a: "Wait for the funds to be disbursed", fb: "He signs the closing statement before disbursement. Check it against the final net sheet, then send it." },
            { a: "Check every figure against the final net sheet so they match exactly", ok: true, fb: "Right. Then send it with the Settlement Release Form(s) for John to review, sign and return." }
          ] },
          { t: "choice", proc: true, q: "John Doe's case has BI and UM settlements. His closing statement matches the final net sheet. What's next?", options: [
            { a: "Name the release forms John Doe – Settlement Release Form BI and UM, and email them with the closing statement, subject DOE, JOHN - Closing Statement and Settlement Release Form/s", ok: true, fb: "Right. One release per type, sent with the closing statement, asking John to review, sign and return them." },
            { a: "Send only the closing statement, and the releases after he signs it", fb: "They go together, in one email: the closing statement and the Settlement Release Form/s." },
            { a: "Merge both releases into one file to keep it simple", fb: "Each release is named by its type, BI and UM, so nobody mixes them up." }
          ] }
        ]
      }
    ]
  }
});
