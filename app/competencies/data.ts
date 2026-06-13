const RAW = [
  {
    id: 1,
    name: "Ethics, Rules of Conduct and Professionalism",
    desc: "Understand professional standards, ethics and responsibilities.",
    level1: "Knowledge: RICS rules, codes and professional conduct.",
    level2: "Experience: Apply ethical judgement in casework and decision-making.",
    level3: "Advice: Maintain records, seek guidance on conflicts of interest.",
    questions: [
      "Describe a situation where you faced an ethical dilemma.",
      "How do you manage conflicts of interest?",
    ],
    hints: [
      "Structure answers using STAR: outline the situation, your task, actions taken and the result.",
      "Show awareness of RICS Rules of Conduct, relevant clauses and where you sought guidance.",
      "Demonstrate record-keeping, transparency with clients and escalation steps taken.",
      "Quantify impact where possible (e.g. mitigation of reputational or financial risk).",
      "Explain lessons learned and how you changed processes or controls afterwards."
    ],
  },
  {
    id: 5,
    name: "Contract Practice",
    desc: "Understand contract forms, administration and claims.",
    level1: "Knowledge: Standard forms and contractual obligations.",
    level2: "Experience: Administer contracts and manage claims.",
    level3: "Advice: Keep contemporaneous records and follow procedures.",
    questions: [
      "Describe a contract dispute you helped resolve.",
      "What steps do you take when a contractor defaults?",
    ],
    hints: [
      "Refer to the specific contract form (e.g. NEC, JCT, FIDIC) and the contractual clause relied upon.",
      "Describe the contemporaneous records you obtained (notices, programmes, site diaries) and how these supported your assessment.",
      "Explain technical evaluation steps: entitlement assessment, valuation of prolongation or loss and mitigation measures.",
      "Demonstrate client-focused advice and cost/time consequences, including recommended commercial resolution routes.",
      "Conclude with actions taken to prevent recurrence and any changes to contract administration."
    ],
  },
  {
    id: 9,
    name: "Quantification and Costing",
    desc: "Measurement, bills of quantities and elemental costing.",
    level1: "Knowledge: Measurement standards and elemental cost models.",
    level2: "Experience: Prepare BOQs and cost estimates.",
    level3: "Advice: Check rates, use consistent breakdowns and cross-check quantities.",
    questions: [
      "Explain how you prepare a bill of quantities.",
      "How do you check a contractor's pricing submission?",
    ],
    hints: [
      "Set out the scope and measurement basis used (standard method, order of work, assumptions).",
      "Describe sources of rates and data (historical costs, supplier quotes, benchmark rates) and validation steps.",
      "Explain cross-checks performed: elemental cost checks, cost per m2, trade analysis and sensitivity checks.",
      "Highlight how you manage omissions, provisional sums and contingencies and communicate assumptions to stakeholders.",
      "Provide evidence of value-for-money decisions and how costing supported procurement recommendations."
    ],
  },
  {
    id: 7,
    name: "Procurement and Tendering",
    desc: "Procurement routes, tender evaluation and contractor selection.",
    level1: "Knowledge: Procurement methods and tender processes.",
    level2: "Experience: Prepare tender documents and evaluate bids.",
    level3: "Advice: Define scope clearly and assess bidders objectively.",
    questions: [
      "Describe the procurement route you selected for a project and why.",
      "How do you evaluate value for money in tenders?",
    ],
    hints: [
      "Explain procurement options considered (open tender, selective, negotiated, framework) and the rationale for selection.",
      "Describe the tender evaluation criteria, weighting and how you assured impartial scoring and due diligence.",
      "Mention contractual terms you prioritised (liability, performance bonds, programme requirements) and risk allocation.",
      "Provide examples where you engaged stakeholders and balanced cost, programme and quality to achieve best value.",
      "Highlight post-tender actions: clarifications, commercial adjustments and recommendation report to client."
    ],
  },
  {
    id: 10,
    name: "Commercial Management",
    desc: "Commercial strategy, risk management and client advisory.",
    level1: "Knowledge: Commercial principles and market factors.",
    level2: "Experience: Manage commercial risk and advise clients.",
    level3: "Advice: Align commercial strategies to client objectives.",
    questions: [
      "Describe a commercial recommendation you made to a client.",
      "How do you manage commercial risk on a project?",
    ],
    hints: [
      "Frame answers around client objectives and commercial outcomes (cost certainty, risk transfer, programme delivery).",
      "Explain risk identification, quantification and mitigation measures you implemented (contingency, contract clauses, insurance).",
      "Provide financial metrics used: NPV, whole-life cost, cost-to-complete and sensitivity analysis.",
      "Describe negotiation outcomes, commercial compromises and how you safeguarded client value.",
      "Conclude with governance you put in place to monitor commercial performance (reports, KPIs, decision gates)."
    ],
  },
  {
    id: 6,
    name: "Design Economics and Cost Planning",
    desc: "Cost planning, budgeting and design-stage cost advice.",
    level1: "Knowledge: Cost planning methods and indices.",
    level2: "Experience: Produce cost plans and manage changes.",
    level3: "Advice: Use benchmarks, track variations and report early.",
    questions: [
      "How do you develop a cost plan at RIBA stage 2?",
      "Explain how you manage scope changes and cost control.",
    ],
    hints: [
      "Outline the cost planning stages and information required at each RIBA stage, including assumptions and exclusions.",
      "Explain use of elemental cost models, reference data and cost indices, and how you reconciled early estimates with supplier data.",
      "Describe change control: variation protocols, client approvals and impact assessment on programme and budget.",
      "Showcase scenario analysis and how you advised clients on options to align design and budget (value engineering).",
      "Provide examples of reporting formats and stakeholder engagement used to secure timely decisions."
    ],
  },
  {
    id: 8,
    name: "Project Financial Control and Reporting",
    desc: "Manage budgets, forecasts and financial reporting.",
    level1: "Knowledge: Financial controls and reporting cycles.",
    level2: "Experience: Monitor budgets, produce forecasts and reports.",
    level3: "Advice: Use KPIs, keep stakeholders informed and review cashflow.",
    questions: [
      "How do you report project cost variance to stakeholders?",
      "Give an example of forecast revision you implemented.",
    ],
    hints: [
      "Describe the financial control framework you operate: budget owners, reporting frequency and approval thresholds.",
      "Explain variance analysis techniques: earned value, cost-to-complete, trend analysis and root-cause explanations.",
      "Provide examples of corrective actions you recommended (rephasing works, scope reductions, commercial negotiations).",
      "Mention cashflow forecasting, retention management and how you protected client cashflow and solvency risks.",
      "Conclude with how you improved reporting or controls as a result of lessons learned."
    ],
  },
  {
    id: 11,
    name: "Conflict Avoidance, Management and Dispute Resolution",
    desc: "Preventing disputes and resolving conflicts efficiently.",
    level1: "Knowledge: ADR methods and dispute procedures.",
    level2: "Experience: Manage disputes, negotiate settlements.",
    level3: "Advice: Use mediation early and keep clear evidence trails.",
    questions: [
      "How did you resolve a contract disagreement?",
      "When would you recommend mediation over arbitration?",
    ],
    hints: [
      "Set out the timeline of events, contractual obligations and attempts made to resolve the issue informally.",
      "Describe evidence gathering (correspondence, notices, programmes, financial records) and how it supported your position.",
      "Explain the ADR route chosen and the commercial and time implications considered when advising the client.",
      "Demonstrate negotiation strategy, settlement terms and how risk allocation and costs were balanced.",
      "Highlight preventative measures implemented after the dispute (clearer notices, communication protocols, dispute boards)."
    ],
  },
];

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const COMPETENCIES = RAW.map((c) => ({ ...c, slug: slugify(c.name) }));

export default COMPETENCIES;
