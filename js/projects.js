/*
  PROJECTS DATA
  -------------
  This is the only file you edit to add, remove or reorder portfolio projects.
  Copy one block, paste it at the end of the list (before the closing ];), change the text.
  See README.md > "Adding a project" for the full steps.

  Fields
    id        short unique word, lowercase, no spaces
    type      "Portfolio project" | "Work sample" | "Writing sample" | "Research project" | "Creative portfolio"
    cats      one or more of: "crm", "ops", "exec", "biz", "content"
    title     headline
    kicker    one-line category shown above the title
    hook      one sentence shown on the card
    tools     list of tools
    sbar      { s: Situation, b: Background, a: Assessment, r: Recommendation }
    note      optional small print (use it to say when data is fictional)
    images    optional list of { src, alt, caption }
    links     optional list of { label, url, kind }   kind "primary" makes the button solid
*/
window.PROJECTS = [
  {
    id: "oakline",
    skills: ["Lead intake","Custom CRM fields","Contact management","Sales pipeline configuration","Conditional workflow logic","Lead qualification","Automated opportunity routing","Duplicate prevention","Exception handling","Workflow testing","Troubleshooting"],
    embeds: [{ label: "Case study", src: "https://drive.google.com/file/d/1vxrKIr1wqrLGc55HX-FUrs91gQ9p7YfX/preview" }],
    featured: true,
    stamp: "Fictional data",
    margin: "Test the failure paths, not just the happy one.",
    type: "Portfolio project",
    cats: ["crm"],
    title: "Oakline CRM & Automation System",
    kicker: "CRM administration · Workflow automation · GoHighLevel",
    hook: "Inquiries for a fictional renovation company get collected, checked, scored and routed to the right pipeline stage without anyone sorting them by hand.",
    tools: ["GoHighLevel", "Custom fields", "Pipelines", "Conditional workflows"],
    sbar: {
      s: "A home renovation business gets inquiries of very different quality. Some are outside its service area, some come from renters, some are repeat submissions, and some have no real budget. Someone has to sort them before sales can spend time on them.",
      b: "I built this on my own in GoHighLevel for a fictional company. It has a branded intake form, custom CRM fields, a six-stage sales pipeline (New Inquiry, Needs Review, Qualified, Estimate Booked, Estimate Sent, Decision Pending), and a workflow that checks each inquiry against service area, ownership, scope, budget and timeline.",
      a: "The part I care about is the failure paths. The workflow looks for an existing opportunity before it creates one, so repeats don't pile up. When a lookup fails, it writes a note on the contact saying manual follow-up is needed instead of stopping quietly. I tested the workflow, fixed what broke, and kept the execution logs as evidence.",
      r: "Any team that receives inbound leads can use the same approach: write the qualification rules down first, then build them, then try to break them. The case study walks through the logic and the testing."
    },
    note: "Fictional business. Every name, email address and phone number in these screenshots is made up.",
    images: [
      { src: "assets/img/oakline/01-intake-form.png", alt: "Branded renovation inquiry form built in GoHighLevel", caption: "Intake form" },
      { src: "assets/img/oakline/02-sales-pipeline.png", alt: "Renovation Sales Pipeline with six stages and sample opportunities", caption: "Sales pipeline" },
      { src: "assets/img/oakline/03-routing-fields.png", alt: "Custom CRM fields used for qualification and routing", caption: "Qualification fields" },
      { src: "assets/img/oakline/04-workflow-overview.png", alt: "Overview of the Inquiry Intake and Qualification workflow with branching paths", caption: "Workflow overview" },
      { src: "assets/img/oakline/05-duplicate-prevention.png", alt: "Duplicate prevention step in the workflow", caption: "Duplicate prevention" },
      { src: "assets/img/oakline/06-exception-handling.png", alt: "Contact activity showing an automation exception note when the opportunity lookup failed", caption: "Exception handling" },
      { src: "assets/img/oakline/07-execution-logs.png", alt: "Workflow execution logs showing successful runs", caption: "Execution logs" }
    ],
    links: [
      { label: "Read the case study (PDF)", url: "https://drive.google.com/file/d/1vxrKIr1wqrLGc55HX-FUrs91gQ9p7YfX/view?usp=sharing", kind: "primary" }
    ]
  },
  {
    id: "ecom-control",
    stamp: "Sample data",
    margin: "Starts with what needs action today.",
    images: [
      { src: "assets/img/ecom/01-ops-control-center.jpg", alt: "Bloom and Co. Ops Control Center dashboard showing active SKUs, stockout risk, open purchase orders, late shipments and a needs-action list", caption: "Dashboard" }
    ],
    note: "Fictional company (Bloom & Co.). The figures are sample data.",
    skills: ["E-commerce operations","Data organization","Operational reporting","Spreadsheet management","Inventory and order tracking","Business performance monitoring","Dashboard development","Process visibility"],
    embeds: [{ label: "Spreadsheet", src: "https://docs.google.com/spreadsheets/d/1-7vmL4Oszza0UdtR2TLxIlWEWvWXsRJMq4jj-T0CFB4/preview" }],
    type: "Portfolio project",
    cats: ["ops"],
    title: "E-commerce Operations Control Center",
    kicker: "Business operations · E-commerce · Google Sheets",
    hook: "A dashboard for a fictional e-commerce brand that shows stock risk, open purchase orders, late shipments and what needs action today.",
    tools: ["Google Sheets", "Formulas", "Dashboards"],
    sbar: {
      s: "In many small e-commerce operations the information exists, but it lives in separate tabs and separate people's heads. Nobody can answer a simple question like \"what needs attention today?\" without asking around.",
      b: "An independent project in Google Sheets for a fictional brand, Bloom & Co. The dashboard tracks active SKUs, stockout risk, items to reorder, overstock, open purchase orders, late shipments, open supplier claims, agency KPIs, overdue commitments and inventory value. Below it, a needs-action list gives each issue a severity, an owner, a due date and a plan. Other tabs cover products, sales, forecast, purchase orders and suppliers.",
      a: "It reflects the work I did at Venus Et Fleur, where I maintained product, inventory, customer and order records in Shopify, Fulfil and Excel. The skill on show is organizing messy operational data so that it can be reported on.",
      r: "A business at this stage doesn't need new software first. It needs its records structured and one place to read them. A sheet like this is a sensible starting point, and it makes a later move to a dedicated system easier."
    },
    links: [
      { label: "Open the spreadsheet", url: "https://docs.google.com/spreadsheets/d/1-7vmL4Oszza0UdtR2TLxIlWEWvWXsRJMq4jj-T0CFB4/edit?gid=2044442345#gid=2044442345", kind: "primary" }
    ]
  },
  {
    id: "greenaxis",
    skills: ["Administrative management","Workflow coordination","Task tracking","Operational documentation","Reporting","Process organization","Accountability and deadline management"],
    embeds: [{ label: "Spreadsheet", src: "https://docs.google.com/spreadsheets/d/1SYCM_exF-We3dLR6ql4Oky4aXHipGcwaAVn_unMTmWU/preview" }],
    stamp: "Sample data",
    margin: "Added a data dictionary so a new person can pick it up.",
    type: "Portfolio project",
    cats: ["ops"],
    title: "GreenAxis Administrative & Workflow Management",
    kicker: "Business administration · Workflow management · Google Sheets",
    hook: "A task and deliverable tracker for a fictional energy company, with open and closed items, owner accountability and a live dashboard.",
    tools: ["Google Sheets", "Dashboards", "Task tracking"],
    sbar: {
      s: "When tasks, owners and deadlines are scattered across messages, things slip and nobody can see which ones. Managers need a way to see status, workload and what is blocked without chasing people.",
      b: "An independent Google Sheets system for a fictional company with four divisions. It has open and closed item logs, an accountability view, a major deliverables view, a data dictionary that defines each field, and an operations dashboard that updates from the item logs.",
      a: "It demonstrates structure more than software: clear definitions, one source of truth for tasks, and reporting that comes straight from the records. The data dictionary is there so a new person can pick the system up without asking me.",
      r: "Any team that coordinates across departments can run on this kind of tracker. I would start by agreeing on what \"done\" and \"blocked\" mean, because the dashboard is only as honest as those definitions."
    },
    note: "Fictional company. The names and figures shown are sample data.",
    images: [
      { src: "assets/img/greenaxis/01-dashboard.png", alt: "GreenAxis Operations Dashboard showing task totals, status by division and team workload", caption: "Operations dashboard" },
      { src: "assets/img/greenaxis/02-open-items.png", alt: "Open items log", caption: "Open items" },
      { src: "assets/img/greenaxis/03-closed-items.png", alt: "Closed items log", caption: "Closed items" },
      { src: "assets/img/greenaxis/04-accountability.png", alt: "Accountability view", caption: "Accountability" },
      { src: "assets/img/greenaxis/05-major-deliverables.png", alt: "Major deliverables view", caption: "Major deliverables" },
      { src: "assets/img/greenaxis/06-data-dictionary.png", alt: "Data dictionary defining each field", caption: "Data dictionary" }
    ],
    links: [
      { label: "Open the spreadsheet", url: "https://docs.google.com/spreadsheets/d/1SYCM_exF-We3dLR6ql4Oky4aXHipGcwaAVn_unMTmWU/edit?usp=sharing", kind: "primary" }
    ]
  },
  {
    id: "calendar",
    skills: ["Executive scheduling","Calendar management","Time management","Meeting coordination","Priority management","Administrative organization"],
    embeds: [{ label: "Case study", src: "https://drive.google.com/file/d/1MXn6av3oXg6U58Sh6IbIuktOK3PDnemy/preview" }, { label: "Spreadsheet", src: "https://docs.google.com/spreadsheets/d/1DqUoPTL5X2r7DQAqisAEV0PguprMk51yEvKPr4vHFjQ/preview" }],
    stamp: "Illustrative",
    margin: "Priority first, then prep.",
    type: "Work sample",
    cats: ["exec"],
    title: "Executive Calendar Management",
    kicker: "Executive operations · Scheduling",
    hook: "A calendar tracker that ranks meetings by priority, tracks briefing status and keeps time zones straight.",
    tools: ["Google Sheets", "Scheduling", "Prioritization"],
    sbar: {
      s: "An executive's week is a set of competing claims on a limited number of hours. A calendar alone doesn't show which meetings matter most, which still need a briefing, or what has been rescheduled.",
      b: "A work sample with a case study and a supporting spreadsheet. Each meeting has a category, a time zone, a priority tier, a briefing status and a meeting status, with totals for scheduled hours, critical meetings and briefings ready.",
      a: "It shows how I think about executive support: priority first, preparation tracked, and time zones written down so nobody works them out in their head. It draws on my time as an Executive Assistant at Wave TV Podcast.",
      r: "For a busy executive I'd set this up in the first week, then agree on what counts as Tier 1 so it reflects their priorities and not mine."
    },
    note: "Illustrative schedule. The meetings and companies shown are examples.",
    images: [
      { src: "assets/img/calendar/01-calendar-tracker.png", alt: "Executive Calendar and Schedule Tracker with meetings, priority tiers, briefing status and meeting status", caption: "Schedule tracker" }
    ],
    links: [
      { label: "Read the case study (PDF)", url: "https://drive.google.com/file/d/1MXn6av3oXg6U58Sh6IbIuktOK3PDnemy/view?usp=sharing", kind: "primary" },
      { label: "Open the spreadsheet", url: "https://docs.google.com/spreadsheets/d/1DqUoPTL5X2r7DQAqisAEV0PguprMk51yEvKPr4vHFjQ/edit?usp=sharing" }
    ]
  },
  {
    id: "trello",
    stamp: "Sample board",
    margin: "Every open card has a due date.",
    images: [
      { src: "assets/img/trello/01-onboarding-board.png", alt: "Trello board titled New Hire Onboarding: VP of Marketing, with Backlog, In Progress and Done columns", caption: "Onboarding board" }
    ],
    note: "Sample board for a fictional hire.",
    skills: ["Project management","Task assignment","Deadline monitoring","Workflow organization","Team coordination","Progress tracking","Operational planning"],
    embeds: [{ label: "Project file", src: "https://drive.google.com/file/d/1u5cd6_QceRcN4pJlQNPUGgRjt6wtHWtc/preview" }],
    type: "Portfolio project",
    cats: ["ops"],
    title: "Project Management & Workflow Coordination",
    kicker: "Project management · Trello",
    hook: "A Trello board that shows what is waiting, what is moving and what is done, with a due date on every open card.",
    tools: ["Trello", "Task assignment", "Deadline tracking"],
    sbar: {
      s: "Projects stall when ownership is vague and deadlines live in someone's memory. A team needs to see the state of the work at a glance.",
      b: "An independent project built in Trello. The sample board plans the onboarding of a new VP of Marketing across Backlog, In Progress and Done, with colour labels and due dates on the open cards. The project file is a PDF of the workspace.",
      a: "It shows I can set up a board that a team will actually use: clear stages, dates that can be checked, and a Done column that shows progress. I've also worked with ClickUp, Asana, Monday.com and Notion.",
      r: "I'd pick the tool the team already uses. The structure matters more than the product: stages, owners, due dates and a regular check-in."
    },
    links: [
      { label: "Open the project file (PDF)", url: "https://drive.google.com/file/d/1u5cd6_QceRcN4pJlQNPUGgRjt6wtHWtc/view?usp=sharing", kind: "primary" }
    ]
  },
  {
    id: "hr-leads",
    images: [
      { src: "assets/img/hr-leads/01-leads-crm.jpg", alt: "Notion database of HR software leads with company and industry columns", caption: "Leads database (cropped)" }
    ],
    note: "The preview is cropped. Open the Notion workspace to see the full list.",
    skills: ["B2B lead generation","Prospect research","Company research","CRM organization","Lead categorization","Business development support","Research documentation"],
    type: "Portfolio project",
    cats: ["biz"],
    title: "HR Software Lead Generation & CRM",
    kicker: "Business development · Lead generation · Notion",
    hook: "A researched list of prospects in the HR software market, organized in a Notion CRM so each lead is easy to qualify and follow up.",
    tools: ["Notion", "Prospect research", "Company research"],
    sbar: {
      s: "Outreach is only as good as the list behind it. Without researched, categorized leads, a salesperson spends their time looking for people to contact instead of talking to them.",
      b: "An independent project in Notion. A database of leads with company, industry, employee count and decision maker, covering clinics, dealerships, gyms and fitness studios, and staffing and recruiting firms, so each lead can be categorized and prioritized.",
      a: "It shows B2B prospect and company research, careful record keeping, and the habit of checking details before something goes into a CRM.",
      r: "I'd agree on the ideal customer first, then build the list against that description and review it with the sales owner before any outreach starts."
    },
    links: [
      { label: "Open the Notion workspace", url: "https://app.notion.com/p/HR-Software-Leads-CRM-Paula-Florentino-41b8604b27ec801c9672d212e19adb34?source=copy_link", kind: "primary" }
    ]
  },
  {
    id: "outreach",
    images: [
      { src: "assets/img/outreach/01-outreach-sample.jpg", alt: "Writing sample: an initial outreach email inviting a podcast guest", caption: "Writing sample" }
    ],
    skills: ["Personalized outreach","Professional email writing","Partnership communications","Business development","Relationship management","Brand communication"],
    embeds: [{ label: "Writing sample", src: "assets/docs/Paula-Florentino-Outreach-Writing-Sample.pdf" }],
    stamp: "Illustrative",
    margin: "One clear ask. An easy way to say no.",
    type: "Writing sample",
    cats: ["biz", "content"],
    title: "Outreach & Partnership Communications",
    kicker: "Business development · Partnerships · Writing",
    hook: "An invitation email and a follow-up that stay short, personal and easy to say yes or no to.",
    tools: ["Email writing", "Relationship building"],
    sbar: {
      s: "A first message to someone who doesn't know you has a few seconds to earn a reply. A follow-up has to nudge without nagging.",
      b: "A writing sample: two emails inviting a prospective guest to a business podcast, one initial and one follow-up. It reflects the sponsor and partnership outreach I handled at Wave TV Podcast.",
      a: "Each email names a specific reason for the contact, makes one clear ask, and leaves a polite way out. That is what keeps a relationship intact when the answer is no.",
      r: "I'd use this style for partnership, sponsor and guest outreach, then track the replies in a CRM so no follow-up gets missed."
    },
    note: "Self-initiated sample. Illustrative scenario, not real client correspondence.",
    links: [
      { label: "Read the sample (PDF)", url: "assets/docs/Paula-Florentino-Outreach-Writing-Sample.pdf", kind: "primary" }
    ]
  },
  {
    id: "newsletter",
    images: [
      { src: "assets/img/newsletter/01-weekly-update.jpg", alt: "The Weekly Update, a business and operations newsletter sample", caption: "The Weekly Update" }
    ],
    skills: ["Newsletter writing","Copywriting","Content development","Editorial communication","Audience-focused messaging","Proofreading"],
    embeds: [{ label: "Writing sample", src: "https://drive.google.com/file/d/1NGMSJALaz7BQwCH3ximpea7S18QqyPcl/preview" }],
    type: "Writing sample",
    cats: ["content"],
    title: "Newsletter Writing",
    kicker: "Marketing & content · Editorial",
    hook: "A weekly business and operations newsletter, organized so it can be read quickly.",
    tools: ["Newsletter writing", "Copywriting", "Proofreading"],
    sbar: {
      s: "A newsletter competes with every other email in the inbox. It needs a clear point, an order that makes sense and copy that is clean.",
      b: "A writing sample in PDF form: The Weekly Update, a business and operations newsletter with sections such as This week at a glance and Tips corner. It shows how I organize content, choose what to include and write for a particular reader.",
      a: "It reflects my years as a copywriter at Way Better Studios, where I refined scripts and captions and checked content quality before it went to clients.",
      r: "I can draft, edit or proofread newsletters and keep a consistent voice across issues."
    },
    links: [
      { label: "Read the sample (PDF)", url: "https://drive.google.com/file/d/1NGMSJALaz7BQwCH3ximpea7S18QqyPcl/view?usp=drive_link", kind: "primary" }
    ]
  },
  {
    id: "pr-research",
    skills: ["Publicist research","Agency research","Contact discovery","Source verification","Research documentation","Contact database management","PR outreach preparation"],
    stamp: "Sample on request",
    margin: "Every contact traced to a source.",
    type: "Research project",
    cats: ["biz"],
    title: "Public Relations & Contact Research",
    kicker: "PR research · Business development · Google Sheets",
    hook: "Publicists, PR agencies and professional contacts across the UK and US, researched, sourced and organized for outreach.",
    tools: ["Google Sheets", "Source verification", "Contact research"],
    sbar: {
      s: "PR outreach depends on reaching the right person. A contact list full of outdated or unverified details wastes time and damages credibility.",
      b: "A research project in Google Sheets: finding publicists and agencies in the UK and US market, recording where each detail came from, and organizing contacts so they are ready for outreach.",
      a: "It shows research discipline: finding contacts, checking them against a source, and documenting where the information came from.",
      r: "I'd set the verification rules before starting and flag anything unconfirmed instead of passing it off as fact. Because the real list holds other people's contact details, I don't publish it. I can send a sanitized sample, or do a short paid trial task so you can judge the work first-hand."
    },
    note: "The working spreadsheet contains private contact details, so it is not published.",
    links: [
      { label: "Request a sample", url: "mailto:traehflorentino@gmail.com?subject=PR%20research%20sample%20request", kind: "primary" },
      { label: "Offer a paid trial task", url: "mailto:traehflorentino@gmail.com?subject=Paid%20trial%20task" }
    ]
  }
];

