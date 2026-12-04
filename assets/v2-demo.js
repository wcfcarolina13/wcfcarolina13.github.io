(function () {
  const CAL_BASE = 'https://cal.com/bradley-stone-8zvc5z/30min';

  const PRESETS = {
    fintech: {
      label: 'Payments & Lending',
      ingest: ['pdf', 'email'],
      rulebook: ['checklist', 'exceptions'],
      checks: ['missing', 'mismatch', 'citations'],
      outputs: ['followup', 'system'],
      addons: ['walkthrough', 'guides'],
      defaultTool: 'CRM / Onboarding Queue',
      defaultDoc: 'merchant sign-up packets',
      rawMeta: 'PACKET #PAY-042 · NORTHSTAR COMMERCIAL SUPPLY LLC',
      rawBody: 'Received 5 PDFs by email: LLC Articles, IRS Tax ID letter, Voided Bank Letter, Owner list (2 owners over 25%), and unsigned application.',
      defects: [
        { num: '[1]', text: 'Second owner (over 25%) photo ID is missing from packet' },
        { num: '[2]', text: 'Bank letter says "Northstar Supply Co." instead of legal LLC name' }
      ],
      rawTags: ['5 PDFs', 'Your Checklist', 'Sign-Up Queue'],
      checksCopy: {
        missing: { num: '[1]', status: 'FLAG', title: 'Caught [1]: Missing 2nd owner photo ID', simpleTitle: 'Missing owner photo ID', detail: '34% owner has no photo ID attached — held before bank review.', simpleDetail: '34% owner has no ID attached.', rule: 'Rule R-04' },
        mismatch: { num: '[2]', status: 'WARN', title: 'Caught [2]: Bank letter business name mismatch', simpleTitle: 'Bank letter name mismatch', detail: 'Bank letter name disagrees with the IRS tax ID letter — held to fix.', simpleDetail: 'Differs from IRS tax ID legal name.', rule: 'Rule R-07' },
        citations: { num: '[✓]', status: 'PASS', title: 'LLC Articles & Tax ID match', simpleTitle: 'Articles & Tax ID match', detail: 'Filing date and Tax ID match state records — marked ready.', simpleDetail: 'Matched against state records.', rule: 'Rule R-01' },
        duplicates: { num: '[✓]', status: 'PASS', title: 'No duplicate business on file', simpleTitle: 'No duplicate account', detail: 'Tax ID and bank routing pair are unique — safe to queue.', simpleDetail: 'Tax ID and routing # are unique.', rule: 'Rule R-11' },
        escalate: { num: '[!]', status: 'WARN', title: 'Flagged for manager review', simpleTitle: 'Flagged for manager review', detail: 'Open missing items remain — held before sending to partner bank.', simpleDetail: 'Held before sending to partner bank.', rule: 'Rule R-14' }
      },
      draftTitle: 'DRAFTED MISSING-DOC EMAIL + CRM UPDATE (HELD)',
      draftBody: 'To: ops@northstarsupply.com\nSubject: Two quick items to finish your merchant review\n\nHi Northstar team, two items are needed before merchant review: (1) photo ID for the 34% owner, and (2) an updated bank letter matching "Northstar Commercial Supply LLC."'
    },
    trades: {
      label: 'Home Trades',
      ingest: ['photos', 'email'],
      rulebook: ['checklist', 'pricing'],
      checks: ['missing', 'mismatch', 'citations'],
      outputs: ['system', 'followup'],
      addons: ['walkthrough', 'handoff'],
      defaultTool: 'ServiceTitan / Jobber',
      defaultDoc: 'tech job notes & photos',
      rawMeta: 'JOB TEXT #JOB-108 · TECH MARCUS · 4:42 PM',
      rawBody: '"Wrapped condenser swap at 418 Oak Ridge. Replaced 3-ton unit, used 2 lbs refrigerant + new whip + pad. Customer asked about 10yr parts warranty."',
      defects: [
        { num: '[1]', text: 'Tech forgot to type the condenser serial # from the photo' },
        { num: '[2]', text: 'Diagnostic fee credit wasn\'t applied on refrigerant/whip lines' }
      ],
      rawTags: ['Tech Text', 'Job Site Photo', 'Dispatch Queue'],
      checksCopy: {
        missing: { num: '[1]', status: 'FLAG', title: 'Caught [1]: Missing condenser serial number', simpleTitle: 'Missing condenser serial #', detail: 'Warranty registration needs the serial # — pulled from photo for office confirm.', simpleDetail: 'Pulled from photo before billing.', rule: 'Rule T-02' },
        mismatch: { num: '[2]', status: 'WARN', title: 'Caught [2]: Missing diagnostic fee credit', simpleTitle: 'Missing diagnostic credit', detail: 'Flat-rate diagnostic credit wasn\'t applied — flagged before sending the bill.', simpleDetail: 'Caught before invoice goes out.', rule: 'Rule T-06' },
        citations: { num: '[✓]', status: 'PASS', title: 'Job address & work order matched', simpleTitle: 'Address & work order matched', detail: '418 Oak Ridge matches work order #418-OR — linked automatically.', simpleDetail: 'Linked to work order #418-OR.', rule: 'Rule T-01' },
        duplicates: { num: '[✓]', status: 'PASS', title: 'No duplicate invoice open', simpleTitle: 'No duplicate invoice', detail: 'No invoice exists for 418 Oak Ridge in last 14 days — safe to draft.', simpleDetail: 'Safe to draft — none in last 14 days.', rule: 'Rule T-09' },
        escalate: { num: '[!]', status: 'WARN', title: 'Warranty question flagged', simpleTitle: '10yr warranty question', detail: 'Customer asked about 10yr parts — attached warranty PDF reminder.', simpleDetail: 'Warranty PDF reminder attached.', rule: 'Rule T-12' }
      },
      draftTitle: 'DRAFTED QUOTE & INVOICE IN JOB TOOL (HELD)',
      draftBody: 'Draft Invoice #418-OR: 3-Ton Condenser Replacement + Whip + Pad + 2 lbs Refrigerant.\nHeld for your click: Confirm serial # from the attached nameplate photo and verify diagnostic credit before sending.'
    },
    freight: {
      label: 'Trucking & Freight',
      ingest: ['pdf', 'email'],
      rulebook: ['checklist', 'exceptions'],
      checks: ['missing', 'mismatch', 'citations'],
      outputs: ['system', 'followup'],
      addons: ['guides', 'checkin'],
      defaultTool: 'Load Board / Dispatch',
      defaultDoc: 'rate confirmations & BOLs',
      rawMeta: 'LOAD #FRT-774 · CARRIER PACKET & RATE CON',
      rawBody: 'Broker PDF lists pickup 07:00 Charlotte, NC -> drop Savannah, GA, $1,450 all-in. Signed delivery sheet + wait-time claim attached.',
      defects: [
        { num: '[1]', text: 'Wait-time claim is missing signed in/out times and lumper receipt' },
        { num: '[2]', text: 'Delivery sheet shows 18 pallets while rate con lists 20' }
      ],
      rawTags: ['Rate Con PDF', 'Signed BOL', 'Payables Queue'],
      checksCopy: {
        missing: { num: '[1]', status: 'FLAG', title: 'Caught [1]: Missing lumper receipt & times', simpleTitle: 'Missing lumper receipt & time', detail: 'Detention pay requires signed in/out times — flagged before paying carrier.', simpleDetail: 'Held before paying wait time.', rule: 'Rule F-03' },
        mismatch: { num: '[2]', status: 'WARN', title: 'Caught [2]: Pallet count mismatch (18 vs 20)', simpleTitle: 'Pallet count mismatch (18 vs 20)', detail: 'Signed delivery sheet disagrees with rate con count — placed on short-load hold.', simpleDetail: 'Delivery sheet disagrees with rate con.', rule: 'Rule F-05' },
        citations: { num: '[✓]', status: 'PASS', title: 'Lane & $1,450 base rate matched', simpleTitle: 'Lane & $1,450 base matched', detail: 'Pickup, drop, and $1,450 base rate match — cleared.', simpleDetail: 'Pickup, drop, and rate cleared.', rule: 'Rule F-01' },
        duplicates: { num: '[✓]', status: 'PASS', title: 'No duplicate carrier pay', simpleTitle: 'No duplicate pay entry', detail: 'Load #FRT-774 has no prior payout — no double-pay risk.', simpleDetail: 'Load #FRT-774 has no prior pay entry.', rule: 'Rule F-08' },
        escalate: { num: '[!]', status: 'WARN', title: 'Hold payout for dispatcher review', simpleTitle: 'Flagged for dispatcher review', detail: '2-pallet difference isn\'t resolved — sent to dispatcher first.', simpleDetail: '2-pallet difference sent to dispatch.', rule: 'Rule F-10' }
      },
      draftTitle: 'DRAFTED LOAD ENTRY & CARRIER EMAIL (HELD)',
      draftBody: 'Load Row #FRT-774 staged as "Hold — Pending Docs".\nDraft email to dispatch@bluewaterfreight.com asking for signed in/out times and lumper receipt before releasing payout.'
    },
    staffing: {
      label: 'Staffing',
      ingest: ['pdf', 'forms'],
      rulebook: ['checklist', 'exceptions'],
      checks: ['missing', 'mismatch', 'duplicates'],
      outputs: ['system', 'sheet'],
      addons: ['guides', 'handoff'],
      defaultTool: 'Hiring & Time Tracker',
      defaultDoc: 'new-hire packets & timesheets',
      rawMeta: 'NEW-HIRE PACKET #CND-319 · PLACEMENT OPS',
      rawBody: 'Placement packet uploaded for Warehouse Lead role: resume, W-4, I-9 section 1, forklift card, and 44.5-hr weekly timesheet.',
      defects: [
        { num: '[1]', text: '4.5 overtime hours have no client supervisor initials' },
        { num: '[2]', text: 'Forklift certification expired last month' }
      ],
      rawTags: ['New-Hire Docs', 'Timesheet', 'Office Queue'],
      checksCopy: {
        missing: { num: '[1]', status: 'FLAG', title: 'Caught [1]: Missing supervisor overtime sign-off', simpleTitle: 'Missing overtime sign-off', detail: 'Overtime past 40 hrs needs client initials — held out of payroll batch.', simpleDetail: '4.5 overtime hrs need supervisor initials.', rule: 'Rule S-04' },
        mismatch: { num: '[2]', status: 'WARN', title: 'Caught [2]: Expired forklift card', simpleTitle: 'Expired forklift card', detail: 'Card expired before Monday start date — flagged before shift.', simpleDetail: 'Expired last month — flagged before shift.', rule: 'Rule S-02' },
        citations: { num: '[✓]', status: 'PASS', title: 'W-4 & I-9 Section 1 present', simpleTitle: 'W-4 & I-9 present', detail: 'Core hiring forms match your checklist — marked ready.', simpleDetail: 'Core hiring docs passed.', rule: 'Rule S-01' },
        duplicates: { num: '[✓]', status: 'PASS', title: 'Matched existing worker file', simpleTitle: 'Linked to worker file', detail: 'Applicant matches existing profile — linked without duplicate.', simpleDetail: 'Matched existing worker record.', rule: 'Rule S-07' },
        escalate: { num: '[!]', status: 'WARN', title: 'Recruiter alert prepared', simpleTitle: 'Flagged for account lead', detail: 'Card is expired — staged alert for the account lead.', simpleDetail: 'Flagged recruiter about expired card.', rule: 'Rule S-09' }
      },
      draftTitle: 'DRAFTED TRACKER UPDATE & FOLLOW-UP (HELD)',
      draftBody: 'Worker File #CND-319 updated with checklist status.\nDraft message prepared asking worker for renewed card and reminding client supervisor to sign the overtime line.'
    },
    accounting: {
      label: 'Bookkeeping & Tax',
      ingest: ['pdf', 'email'],
      rulebook: ['checklist', 'pricing'],
      checks: ['missing', 'mismatch', 'duplicates'],
      outputs: ['sheet', 'followup'],
      addons: ['walkthrough', 'checkin'],
      defaultTool: 'QuickBooks / Close Sheets',
      defaultDoc: 'client receipts & tax packets',
      rawMeta: 'CLIENT CLOSE #ACC-512 · MONTHLY BOOKKEEPING',
      rawBody: 'Client uploaded 14 PDFs and forwarded 9 vendor emails for March month-end close.',
      defects: [
        { num: '[1]', text: 'Three card charges over $500 have no receipt attached' },
        { num: '[2]', text: 'Utility invoice #88412 appears twice across email and portal' }
      ],
      rawTags: ['Bank CSV', 'Vendor PDFs', 'Month-End'],
      checksCopy: {
        missing: { num: '[1]', status: 'FLAG', title: 'Caught [1]: 3 card charges missing receipts', simpleTitle: '3 charges missing receipts', detail: 'Charges over $500 need receipt backup — added to client chase list.', simpleDetail: 'Charges over $500 added to chase list.', rule: 'Rule A-02' },
        mismatch: { num: '[!]', status: 'WARN', title: 'Bill total differs from bank statement', simpleTitle: 'Statement total mismatch', detail: 'Vendor PDF ($412.50) disagrees with card charge ($437.50) — flagged.', simpleDetail: 'PDF ($412.50) differs from charge ($437.50).', rule: 'Rule A-05' },
        citations: { num: '[✓]', status: 'PASS', title: 'Expense categories matched', simpleTitle: 'Categories pre-filled', detail: 'Matched recurring QuickBooks category rules — filled in close sheet.', simpleDetail: 'Matched recurring category rules.', rule: 'Rule A-01' },
        duplicates: { num: '[2]', status: 'FLAG', title: 'Caught [2]: Duplicate utility invoice #88412', simpleTitle: 'Duplicate invoice #88412', detail: 'Same invoice # arrived by email and portal — stopped double entry.', simpleDetail: 'Stopped double entry across email & portal.', rule: 'Rule A-06' },
        escalate: { num: '[!]', status: 'WARN', title: 'Owner review item queued', simpleTitle: 'Queued for owner review', detail: 'Difference is over $25 — held for your sign-off.', simpleDetail: 'Difference over $25 held for review.', rule: 'Rule A-09' }
      },
      draftTitle: 'DRAFTED CLOSE SHEET & CHASE EMAIL (HELD)',
      draftBody: 'Close sheet filled in with 11 matched items + 3 open receipt requests.\nDraft email to client asks for the 3 missing receipts and confirms whether #88412 was billed twice.'
    },
    custom: {
      label: 'Custom Setup',
      ingest: ['pdf', 'email'],
      rulebook: ['checklist'],
      checks: ['missing', 'mismatch', 'citations'],
      outputs: ['followup', 'sheet'],
      addons: [],
      defaultTool: 'Your Existing Tools',
      defaultDoc: 'incoming files & emails',
      rawMeta: 'CUSTOM SETUP #WRK-001 · LIVE EXAMPLE',
      rawBody: 'Incoming paperwork lands across email, web forms, or shared folders. Each file is checked against your written checklist before anyone sorts it by hand.',
      defects: [
        { num: '[1]', text: 'Required attachment or field left blank on submission' },
        { num: '[2]', text: 'Price or name disagrees across two uploaded files' }
      ],
      rawTags: ['Incoming Files', 'Your Checklist', 'Your Sign-Off'],
      checksCopy: {
        missing: { num: '[1]', status: 'FLAG', title: 'Caught [1]: Missing required details', simpleTitle: 'Missing required info', detail: 'Required box or attachment is blank — flagged before manual review.', simpleDetail: 'Blank items flagged before review.', rule: 'Rule C-01' },
        mismatch: { num: '[2]', status: 'WARN', title: 'Caught [2]: Mismatch across two files', simpleTitle: 'Mismatch across files', detail: 'Uploaded files disagree on a number or name — shown side by side.', simpleDetail: 'Conflicting numbers highlighted.', rule: 'Rule C-02' },
        citations: { num: '[✓]', status: 'PASS', title: 'Checklist rule shown per item', simpleTitle: 'Rule shown per item', detail: 'Every flag shows which checklist rule tripped — office checks in seconds.', simpleDetail: 'Office verifies each flag in seconds.', rule: 'Rule C-03' },
        duplicates: { num: '[✓]', status: 'PASS', title: 'Duplicate entries caught', simpleTitle: 'Duplicates caught', detail: 'Checks recent items so the same record isn\'t entered twice.', simpleDetail: 'Stops repeat entries.', rule: 'Rule C-04' },
        escalate: { num: '[!]', status: 'WARN', title: 'Unclear cases sent to owner', simpleTitle: 'Unclear cases flagged', detail: 'Anything outside your checklist goes to you instead of guessing.', simpleDetail: 'Sent to owner instead of guessing.', rule: 'Rule C-05' }
      },
      draftTitle: 'DRAFTED NEXT STEP IN YOUR TOOLS (HELD)',
      draftBody: 'Clean summary + drafted follow-up email or entry in your tool waiting for one click from your office.'
    }
  };

  const BRICK_LABELS = {
    ingest: { pdf: 'PDF Packets', email: 'Inbox / Email', photos: 'Field Photos & Notes', forms: 'Forms / Spreadsheets' },
    rulebook: { checklist: 'Your Checklist', pricing: 'Pricing & Discount Rules', exceptions: 'Special Cases List' },
    checks: { missing: 'Missing Info', mismatch: 'Price & Name Errors', citations: 'Shows Which Rule', duplicates: 'Duplicate Catch', escalate: 'Flag for Manager' },
    outputs: { followup: 'Follow-Up Email Draft', system: 'Job / Billing Tool Entry', sheet: 'Clean Summary Sheet', ticket: 'Task for Your Team' },
    addons: { walkthrough: 'Short Training Video', handoff: 'Live Team Walkthrough', guides: '1-Page Staff Guides', checkin: '30-Day Check-In', maintenance: 'Monthly Tune-Up' }
  };

  const SIMPLE_LABELS = {
    ingest: { pdf: 'PDFs', email: 'Emails', photos: 'Job Photos', forms: 'Spreadsheets' },
    checks: { missing: 'Missing Info', mismatch: 'Price/Name Errors', citations: 'Shows Why', duplicates: 'Duplicates' },
    outputs: { followup: 'Follow-Up Email', system: 'Tool Entry', sheet: 'Clean List' }
  };

  const SIMPLE_TIPS = {
    ingest: {
      pdf: 'Reads incoming PDFs and scanned paperwork directly.',
      email: 'Pulls details and attachments straight from your inbox.',
      photos: 'Reads job site photos and texted tech notes.',
      forms: 'Reads spreadsheet rows and web form entries.'
    },
    checks: {
      missing: 'Flags missing IDs, receipts, signatures, or serial numbers.',
      mismatch: 'Catches mistakes across forms, pricing rules, and totals.',
      citations: 'Shows which line of your checklist triggered each flag.',
      duplicates: 'Catches repeat items so nothing gets billed or entered twice.'
    },
    outputs: {
      followup: 'Writes the follow-up email or customer reply for your approval.',
      system: 'Prepares a filled-in draft inside your job or accounting tool.',
      sheet: 'Builds a clean spreadsheet summary with every issue highlighted.'
    }
  };

  const KNOWN_TOOLS = [
    'ServiceTitan', 'Jobber', 'Housecall Pro', 'QuickBooks', 'Xero', 'HubSpot', 'Salesforce',
    'Airtable', 'Notion', 'Excel', 'Google Sheets', 'Slack', 'Gmail', 'Outlook',
    'TMS', 'ATS', 'Zendesk', 'Linear', 'Zapier', 'Make', 'n8n', 'Monday', 'Asana',
    'ClickUp', 'Jira', 'Apollo', 'ZoomInfo', 'Granola', 'Fathom', 'Shopify', 'Stripe'
  ];

  const KNOWN_NOUNS = [
    'job photos', 'pictures', 'pics', 'job sheets', 'job notes', 'dispatch notes',
    'merchant packets', 'sign-up packets', 'onboarding packets', 'KYB packets', 'bank letters',
    'rate confirmations', 'bills of lading', 'BOLs', 'invoices', 'receipts', 'tax docs', 'tax returns',
    'resumes', 'timesheets', 'work orders', 'PDFs', 'emails', 'applications', 'owner IDs',
    'quotes', 'estimates', 'weekly reports', 'KPI reports', 'lead lists', 'prospect lists',
    'CRM records', 'contacts', 'transcripts', 'show notes', 'newsletters'
  ];

  const WORD_CLOUDS = {
    trades: [
      { text: 'HVAC', size: 'lg' },
      { text: 'Plumbing', size: 'lg' },
      { text: 'Jobber', size: 'lg' },
      { text: 'Job Sheets', size: 'lg' },
      { text: 'Site Photos', size: 'md' },
      { text: 'Roofing', size: 'md' },
      { text: 'Electrical', size: 'md' },
      { text: 'ServiceTitan', size: 'md' },
      { text: 'Quotes & Bids', size: 'md' },
      { text: 'Dispatch Notes', size: 'md' },
      { text: 'Housecall Pro', size: 'sm' },
      { text: 'Serial Numbers', size: 'sm' },
      { text: 'Missing Invoices', size: 'sm' },
      { text: 'Waste Management', size: 'sm' }
    ],
    fintech: [
      { text: 'Merchant Sign-Ups', size: 'lg' },
      { text: 'Underwriting', size: 'lg' },
      { text: 'Sponsor Bank', size: 'lg' },
      { text: 'Owner Photo ID', size: 'lg' },
      { text: 'Owner Info', size: 'md' },
      { text: 'IRS Tax ID Docs', size: 'md' },
      { text: 'Bank Letters', size: 'md' },
      { text: 'Onboarding Packets', size: 'md' },
      { text: 'Name Mismatches', size: 'md' },
      { text: 'Missing-Doc Emails', size: 'md' },
      { text: 'Voided Checks', size: 'sm' },
      { text: 'Watchlist Checks', size: 'sm' },
      { text: 'Sign-Up Queue', size: 'sm' },
      { text: 'Articles of Org', size: 'sm' }
    ],
    freight: [
      { text: 'Rate Confirmations', size: 'lg' },
      { text: 'Signed BOL / POD', size: 'lg' },
      { text: 'Load Boards', size: 'lg' },
      { text: 'Detention Claims', size: 'md' },
      { text: 'Lumper Receipts', size: 'md' },
      { text: 'Short/Damaged Loads', size: 'md' },
      { text: 'Pallet Counts', size: 'md' },
      { text: 'Carrier Pay', size: 'md' },
      { text: 'Factoring', size: 'md' },
      { text: 'Broker PDFs', size: 'sm' },
      { text: 'Carrier Dispatch', size: 'sm' },
      { text: 'Extra Charges', size: 'sm' },
      { text: 'Lane Checks', size: 'sm' },
      { text: 'Check Calls', size: 'sm' }
    ],
    staffing: [
      { text: 'New-Hire Packets', size: 'lg' },
      { text: 'Timesheets', size: 'lg' },
      { text: 'Hiring Tracker', size: 'lg' },
      { text: 'Overtime Sign-Off', size: 'md' },
      { text: 'Expired Certs', size: 'md' },
      { text: 'W-4 & I-9', size: 'md' },
      { text: 'Payroll Batch', size: 'md' },
      { text: 'Job Placements', size: 'md' },
      { text: 'Forklift Cards', size: 'sm' },
      { text: 'Recruiter Alerts', size: 'sm' },
      { text: 'Supervisor Initials', size: 'sm' },
      { text: 'Background Docs', size: 'sm' },
      { text: 'Warehouse Staffing', size: 'sm' },
      { text: 'Trade Staffing', size: 'sm' }
    ],
    accounting: [
      { text: 'Client Receipts', size: 'lg' },
      { text: 'Month-End Close', size: 'lg' },
      { text: 'QuickBooks', size: 'lg' },
      { text: 'Duplicate Invoices', size: 'md' },
      { text: 'Close Sheets', size: 'md' },
      { text: 'Bank Feeds', size: 'md' },
      { text: 'Tax Packets', size: 'md' },
      { text: 'Total Mismatches', size: 'md' },
      { text: 'Gmail Threads', size: 'sm' },
      { text: 'Missing Receipts', size: 'sm' },
      { text: 'Card Charges', size: 'sm' },
      { text: 'Expense Categories', size: 'sm' },
      { text: 'Bills & Invoices', size: 'sm' },
      { text: 'Owner Review', size: 'sm' }
    ],
    custom: [
      { text: 'Weekly KPI Reports', size: 'lg' },
      { text: 'CRM Cleanup', size: 'lg' },
      { text: 'Lead & Prospect Lists', size: 'lg' },
      { text: 'PDF to Excel', size: 'md' },
      { text: 'Call Transcripts', size: 'md' },
      { text: 'Morning Briefs', size: 'md' },
      { text: 'Shared Inbox', size: 'md' },
      { text: 'Spreadsheets', size: 'md' },
      { text: 'Web Forms', size: 'sm' },
      { text: 'Duplicate Contacts', size: 'sm' },
      { text: 'Newsletter Digests', size: 'sm' },
      { text: 'Missing Attachments', size: 'sm' },
      { text: 'Vendor Docs', size: 'sm' },
      { text: 'Status Updates', size: 'sm' }
    ]
  };

  const state = {
    step: 'pick', // 'pick' | 'builder'
    pendingIndustry: '',
    selectedCloudTerms: new Set(),
    mode: 'simple',
    mobileStep: 0,
    preset: 'trades',
    triageStatus: 'preset', // 'preset' | 'match' | 'vague' | 'offtopic' | 'boundary'
    hasInteracted: false,
    boundaryType: '',
    bottleneckText: '',
    detectedTools: [],
    detectedNouns: [],
    multiTeamHint: false,
    causalReasons: [],
    lastDeltaText: '',
    ingest: new Set(PRESETS.trades.ingest),
    rulebook: new Set(PRESETS.trades.rulebook),
    checks: new Set(PRESETS.trades.checks),
    outputs: new Set(PRESETS.trades.outputs),
    addons: new Set(PRESETS.trades.addons),
    customBricks: [],
    previewStatus: 'Waiting for your click',
    flaggedGap: false,
    lastChangedKeys: new Set(),
    lastEffectPulse: ''
  };

  const $ = (id) => document.getElementById(id);

  function truncate(str, max) {
    return str.length > max ? str.slice(0, max - 1) + '…' : str;
  }

  function escapeRegex(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function hasTerm(lower, term) {
    return new RegExp('\\b' + escapeRegex(term.toLowerCase()) + '\\b').test(lower);
  }

  function scrubPII(str) {
    return (str || '')
      .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[REDACTED_EMAIL]')
      .replace(/\b\d{3}[-.\s]?\d{2,3}[-.\s]?\d{4}\b/g, '[REDACTED_ID]')
      .replace(/\b\d{7,}\b/g, '[REDACTED_ID]');
  }

  function clearFlashLater() {
    setTimeout(() => {
      document.querySelectorAll('.flash-brick').forEach(el => el.classList.remove('flash-brick'));
      state.lastChangedKeys.clear();
      state.lastEffectPulse = '';
    }, 900);
  }

  let surgeTimer = null;
  function triggerFlowSurge() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = [$('simple-flow-wrap'), $('console-split')].filter(Boolean);
    targets.forEach(el => el.classList.remove('is-surging'));
    if (targets[0]) void targets[0].offsetWidth;
    targets.forEach(el => el.classList.add('is-surging'));
    clearTimeout(surgeTimer);
    surgeTimer = setTimeout(() => {
      targets.forEach(el => el.classList.remove('is-surging'));
    }, 650);
  }

  function setBridgeState(stateName, expertLabel) {
    const bridge = $('pane-bridge');
    const lbl = $('bridge-label');
    const icon = $('bridge-icon');
    const isSimple = state.mode === 'simple';
    if (bridge) bridge.dataset.state = stateName;
    if (lbl) lbl.textContent = isSimple ? '' : (expertLabel || 'CHECKS');
    if (icon) {
      if (stateName === 'paused' || stateName === 'hold') {
        icon.innerHTML = '<path d="M8 6.5V15.5M14 6.5V15.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>';
      } else if (stateName === 'unchecked') {
        icon.innerHTML = '<path d="M6 11H16" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>';
      } else {
        icon.innerHTML = '<path d="M4.5 11H16.5M11.8 6L17 11L11.8 16" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>';
      }
    }
  }

  function setMode(mode) {
    state.mode = mode === 'expert' ? 'expert' : 'simple';
    $('mode-simple-btn').classList.toggle('active', state.mode === 'simple');
    $('mode-simple-btn').setAttribute('aria-selected', String(state.mode === 'simple'));
    $('mode-expert-btn').classList.toggle('active', state.mode === 'expert');
    $('mode-expert-btn').setAttribute('aria-selected', String(state.mode === 'expert'));
    $('workbench-chassis').classList.toggle('is-simple', state.mode === 'simple');

    if (state.step === 'builder') {
      const p = PRESETS[state.preset] || PRESETS.custom;
      $('chassis-engine-label').textContent = p.label.toUpperCase();
    }

    $('simple-flow-wrap').classList.toggle('is-hidden', state.mode !== 'simple');
    $('expert-controls').classList.toggle('is-hidden', state.mode !== 'expert');
    renderAll();
  }

  function stepRef(simpleLabel, expertLabel) {
    return state.mode === 'expert' ? expertLabel : simpleLabel;
  }

  function loadPreset(key, opts) {
    const options = opts || {};
    const p = PRESETS[key] || PRESETS.custom;
    state.preset = key;
    state.ingest = new Set(p.ingest);
    state.rulebook = new Set(p.rulebook);
    state.checks = new Set(p.checks);
    state.outputs = new Set(p.outputs);
    state.addons = new Set(p.addons);
    state.previewStatus = 'Waiting for your click';
    state.flaggedGap = false;
    state.lastEffectPulse = '';

    if (state.step === 'builder') {
      $('chassis-engine-label').textContent = p.label.toUpperCase();
    }

    if (!options.keepPrompt) {
      state.triageStatus = 'preset';
      state.hasInteracted = false;
      state.boundaryType = '';
      state.bottleneckText = '';
      state.detectedTools = [];
      state.detectedNouns = [];
      state.multiTeamHint = false;
      state.customBricks = [];
      state.lastDeltaText = 'Loaded ' + p.label + ' — see how errors are caught before you approve.';
      state.causalReasons = [
        { because: 'Picked "' + p.label + '"', therefore: stepRef('Step 1 takes ', '01 Comes In: ') + p.ingest.map(id => BRICK_LABELS.ingest[id]).join(' + ') },
        { because: 'Catches common gaps', therefore: stepRef('Step 2 checks ', '03 Checks: ') + p.checks.map(id => BRICK_LABELS.checks[id]).join(', ') },
        { because: 'Nothing goes out alone', therefore: 'Your Sign-Off stays locked ON' }
      ];
      $('bottleneck-input').value = '';
      if ($('custom-brick-hint')) $('custom-brick-hint').textContent = '';
    }

    renderAll();
  }

  function parseBottleneck(text, opts) {
    const options = opts || {};
    const forcedPreset = options.forcedPreset || '';
    const raw = (text || '').trim();
    if (!raw) {
      loadPreset(forcedPreset || state.preset || 'trades');
      return;
    }
    const lower = raw.toLowerCase();
    state.bottleneckText = raw;
    state.hasInteracted = true;
    state.flaggedGap = false;
    state.lastChangedKeys.clear();
    state.lastEffectPulse = 'all';

    // 1. Word-boundary compliance & scope guards
    if (/\b(hipaa|patient charts?|medical records?|ehr|emr|clinical notes?|phi)\b/.test(lower)) {
      state.triageStatus = 'boundary';
      state.boundaryType = 'hipaa';
      state.detectedTools = [];
      state.detectedNouns = [];
      state.multiTeamHint = false;
      state.causalReasons = [];
      state.lastDeltaText = 'Paused on HIPAA boundary ➔ Human Sign-Off remains locked ON.';
      renderAll();
      return;
    }
    if (/\b(trading bots?|crypto bots?|arbitrage|auto-trade|betting bots?|gambling|fire my|fire staff|get rid of staff|eliminate staff|cut headcount)\b/.test(lower)) {
      state.triageStatus = 'boundary';
      state.boundaryType = 'scope';
      state.detectedTools = [];
      state.detectedNouns = [];
      state.multiTeamHint = false;
      state.causalReasons = [];
      state.lastDeltaText = 'Paused on scope boundary ➔ Human Sign-Off stays locked ON.';
      renderAll();
      return;
    }

    // 2. Score all verticals using word boundaries (no greedy first-match break)
    const presetTriggers = [
      { key: 'fintech', terms: ['kyb', 'kyc', 'merchant', 'merchants', 'underwriting', 'underwriter', 'compliance', 'ubo', 'onboarding packet', 'fintech', 'sponsor bank', 'ofac', 'aml', 'payments', 'lending', 'stablecoin', 'treasury', 'custody', 'onramp', 'bank letter', 'bank letters', 'tax id', 'ein', 'sign-up', 'signup', 'partner onboarding', 'compliance ops', 'merchant onboarding'] },
      { key: 'trades', terms: ['jobber', 'servicetitan', 'housecall', 'housecall pro', 'tech', 'techs', 'picture', 'pictures', 'pic', 'pics', 'guys', 'office lady', 'hvac', 'plumbing', 'plumber', 'roofing', 'roofer', 'electrical', 'electrician', 'waste', 'waste management', 'condenser', 'work order', 'work orders', 'job sheet', 'job sheets', 'service call', 'service calls', 'field notes', 'after-hours', 'serial number', 'serial numbers', 'warranty', 'flat-rate', 'office admin', 'estimate', 'estimates', 'bid', 'bids', 'quote', 'quotes', 'broken unit', 'broken units'] },
      { key: 'freight', terms: ['freight', 'tms', 'rate con', 'rate confirmation', 'rate confirmations', 'rate sheet', 'rate sheets', 'bol', 'bols', 'bill of lading', 'pod', 'carrier', 'carriers', 'lumper', 'detention', 'pallet', 'pallets', 'settlement', 'factoring', 'load board', 'accessorials', 'load', 'loads', 'truck', 'trucks', 'driver', 'drivers', 'broker', 'brokers', 'dispatch', 'dispatcher'] },
      { key: 'staffing', terms: ['staffing', 'resume', 'resumes', 'candidate', 'candidates', 'ats', 'timesheet', 'timesheets', 'recruiter', 'recruiters', 'placement', 'placements', 'applicant', 'applicants', 'shift', 'shifts', 'overtime', 'payroll', 'forklift', 'w-4', 'i-9', 'new hire', 'new hires', 'certification', 'certifications', 'background check'] },
      { key: 'accounting', terms: ['receipt', 'receipts', 'tax', 'taxes', 'quickbooks', 'xero', 'bookkeeping', 'bookkeeper', 'cpa', 'accounting', 'workpaper', 'workpapers', 'month-end', 'close', 'bank feed', 'card charges', 'chart of accounts', 'payables', 'receivables', '1099', 'w-9', 'reconciliation', 'reconcile', 'bills', 'expenses', 'books'] }
    ];

    let bestPreset = forcedPreset || null;
    let bestScore = forcedPreset ? 1 : 0;
    if (!forcedPreset) {
      presetTriggers.forEach(rule => {
        const score = rule.terms.reduce((acc, term) => acc + (hasTerm(lower, term) ? 1 : 0), 0);
        if (score > bestScore) {
          bestScore = score;
          bestPreset = rule.key;
        }
      });
    }

    const foundTools = KNOWN_TOOLS.filter(t => hasTerm(lower, t));
    const foundNouns = KNOWN_NOUNS.filter(n => hasTerm(lower, n));
    const hasOpsAction = /\b(retype|retypes|retyping|re-type|type|typing|check|checks|checking|chase|chases|chasing|copy|copying|sort|sorting|verify|flag|match|extract|parse|enter|keyed|inbox|email|emails|gmail|outlook|pdf|pdfs|spreadsheet|spreadsheets|excel|sheet|sheets|form|forms|crm|ticket|tickets|report|reports|invoice|invoices|quote|quotes|photo|photos|packet|packets|follow-up|followup|onboarding|duplicate|duplicates|missing|mismatch|billing|deduplicate|dedupe|clean up|cleanup|summarize|summary|transcribe|transcript|transcripts|reconcile|reconciliation|dispatch|screen|screening|qualify|research|lead list|prospect|prospects|kpi|weekly report|morning brief|newsletter|newsletters|audit|filing|organize|categorize|sync|import|export|migrate|show notes)\b/.test(lower);
    const hasPainWord = /\b(messy|manual|admin|busywork|slow|chaos|hours|paperwork|waste time|overload|drowning|takes forever|bottleneck|backlog|tedious|stuck|repetitive|sloppy)\b/.test(lower);

    // 3. Off-topic / dumb prompt or vague pain check
    if (!bestPreset && foundTools.length === 0 && foundNouns.length === 0 && !hasOpsAction) {
      state.detectedTools = [];
      state.detectedNouns = [];
      state.multiTeamHint = false;
      if (hasPainWord) {
        state.triageStatus = 'vague';
        state.boundaryType = '';
        loadPreset('custom', { keepPrompt: true });
        state.causalReasons = [
          { because: 'You shared what hurts ("' + truncate(raw, 42) + '")', therefore: 'Loaded starter checks so you can pick the file or tool below' }
        ];
        state.lastDeltaText = 'Got it — pick which file or tool piles up to finish setup.';
        renderAll();
        return;
      }
      state.triageStatus = 'offtopic';
      state.boundaryType = '';
      state.causalReasons = [];
      state.lastDeltaText = 'No paperwork or inbox queue spotted — paused instead of guessing.';
      renderAll();
      return;
    }

    // 4. Strong match
    const finalPreset = bestPreset || 'custom';
    state.triageStatus = 'match';
    state.boundaryType = '';
    loadPreset(finalPreset, { keepPrompt: true });

    state.detectedTools = foundTools;
    state.detectedNouns = foundNouns;
    state.multiTeamHint = /\b(multiple|several teams|across teams|departments|handoffs)\b/.test(lower);

    const matchedIngest = [];
    if (/\b(pdf|pdfs|packet|packets|scan|scans|document|documents|articles|rate confirmations?|bol|pod)\b/.test(lower)) matchedIngest.push('pdf');
    if (/\b(email|emails|gmail|outlook|inbox|forward|forwarded|threads?)\b/.test(lower)) matchedIngest.push('email');
    if (/\b(photo|photos|picture|pictures|pic|pics|text|texts|sms|field|note|notes|guy|guys)\b/.test(lower)) matchedIngest.push('photos');
    if (/\b(sheet|sheets|excel|form|forms|csv|spreadsheet|spreadsheets|workpapers?)\b/.test(lower)) matchedIngest.push('forms');

    if (finalPreset === 'custom' && matchedIngest.length > 0) {
      state.ingest = new Set(matchedIngest);
    } else {
      matchedIngest.forEach(id => state.ingest.add(id));
    }
    matchedIngest.forEach(id => state.lastChangedKeys.add('ingest:' + id));

    const reasons = [];
    reasons.push({
      because: forcedPreset
        ? ('Picked ' + PRESETS[finalPreset].label + ' items')
        : (bestPreset ? ('Matched ' + PRESETS[finalPreset].label.toLowerCase()) : 'Matched paperwork terms in your note'),
      therefore: 'Loaded ' + PRESETS[finalPreset].label + ' checks & example'
    });

    if (matchedIngest.includes('email')) reasons.push({ because: 'Mentioned email/inbox', therefore: stepRef('Step 1 (Comes In)', '01 Comes In') + ' includes Inbox / Email' });
    if (matchedIngest.includes('photos')) reasons.push({ because: 'Mentioned texts/photos', therefore: stepRef('Step 1 (Comes In)', '01 Comes In') + ' includes Field Photos & Notes' });
    if (matchedIngest.includes('forms')) reasons.push({ because: 'Mentioned sheets/forms', therefore: stepRef('Step 1 (Comes In)', '01 Comes In') + ' includes Forms / Spreadsheets' });
    if (matchedIngest.includes('pdf') && !matchedIngest.includes('photos')) reasons.push({ because: 'Mentioned PDFs/packets', therefore: stepRef('Step 1 (Comes In)', '01 Comes In') + ' includes PDF Packets' });

    if (/\b(duplicate|duplicates|twice|double)\b/.test(lower)) {
      state.checks.add('duplicates');
      state.lastChangedKeys.add('checks:duplicates');
      reasons.push({ because: 'Mentioned duplicates', therefore: stepRef('Step 2 (Checks)', '03 Checks') + ' turned ON Duplicate Catch' });
    }
    if (/\b(missing|chase|chases|chasing|forgot|incomplete)\b/.test(lower)) {
      state.checks.add('missing');
      state.lastChangedKeys.add('checks:missing');
      reasons.push({ because: 'Mentioned missing items', therefore: stepRef('Step 2 (Checks)', '03 Checks') + ' turned ON Missing Info' });
    }
    if (/\b(mismatch|mismatches|wrong|conflict|error|disagree)\b/.test(lower)) {
      state.checks.add('mismatch');
      state.lastChangedKeys.add('checks:mismatch');
      reasons.push({ because: 'Mentioned mistakes/errors', therefore: stepRef('Step 2 (Checks)', '03 Checks') + ' turned ON Price & Name Errors' });
    }
    if (/\b(escalate|escalation|manager|approve|exception|exceptions)\b/.test(lower)) {
      state.checks.add('escalate');
      state.lastChangedKeys.add('checks:escalate');
      reasons.push({ because: 'Mentioned manager review/exceptions', therefore: '03 Checks turned ON Flag for Manager' });
    }

    if (/\b(quote|quotes|pricing|price|rate|rates|invoice|invoices|estimate|estimates|bid|bids)\b/.test(lower)) {
      state.rulebook.add('pricing');
      state.lastChangedKeys.add('rulebook:pricing');
      reasons.push({ because: 'Mentioned quotes/invoices/pricing', therefore: stepRef('Step 2 checks', '02 Your Rules added') + ' pricing & discount rules' });
    }
    if (foundTools.length || /\b(retype|retypes|retyping|enter|keyed|crm|tms|ats|sheet)\b/.test(lower)) {
      state.outputs.add('system');
      state.lastChangedKeys.add('outputs:system');
      reasons.push({
        because: foundTools.length ? ('Named ' + foundTools.join(', ')) : 'Mentioned retyping into your tool',
        therefore: stepRef('Step 3 (Ready)', '04 Ready') + ' prepares ' + (foundTools.length ? foundTools.join(' / ') : 'Job / Billing Tool') + ' entry'
      });
    }
    if (/\b(chase|chases|chasing|reply|follow|followup|follow-up|email|notify)\b/.test(lower)) {
      state.outputs.add('followup');
      state.lastChangedKeys.add('outputs:followup');
    }
    if (/\b(ticket|tickets|linear|task|tasks)\b/.test(lower)) {
      state.outputs.add('ticket');
      state.lastChangedKeys.add('outputs:ticket');
      reasons.push({ because: 'Mentioned tasks/to-dos', therefore: '04 Ready turned ON Task for Your Team' });
    }
    if (/\b(training|new hire|new hires|turnover|staff)\b/.test(lower)) {
      state.addons.add('handoff');
      state.addons.add('guides');
      reasons.push({ because: 'Mentioned staff/new hires', therefore: 'Selected Live Team Walkthrough + 1-Page Guides' });
    }

    state.causalReasons = reasons;
    state.lastDeltaText = 'Matched ' + PRESETS[finalPreset].label + ' — checks and preview updated for your office.';
    renderAll();
    triggerFlowSurge();
    clearFlashLater();
  }

  function getScopeShape() {
    const ioCount = state.ingest.size + state.outputs.size;
    if (state.multiTeamHint || (ioCount >= 6 && state.checks.size >= 4)) {
      return 'FULL OFFICE AUDIT';
    }
    if (ioCount >= 4 || state.outputs.size >= 3 || state.customBricks.length >= 2) {
      return 'MULTI-STEP BUILD';
    }
    return '1-TASK BUILD';
  }

  function clampField(text, maxLen) {
    if (!text || text.length <= maxLen) return text || '';
    return text.slice(0, Math.max(0, maxLen - 1)).trimEnd() + '…';
  }

  function buildSummaryText() {
    const isPaused = state.triageStatus === 'offtopic' || state.triageStatus === 'boundary';
    if (isPaused) {
      return 'Workflow Setup Brief\nStatus: Needs Quick Call (Nothing Pre-Filled)\nReason: ' +
        (state.triageStatus === 'boundary' ? 'Outside standard build scope (' + state.boundaryType + ')' : 'Waiting on workflow details');
    }
    const p = PRESETS[state.preset] || PRESETS.custom;
    const listNames = (group, set) => Array.from(set).map(id => BRICK_LABELS[group][id] || id);
    const cleanBottleneck = scrubPII(state.bottleneckText);
    const cleanCustom = state.customBricks.map(scrubPII);
    const cloudTerms = Array.from(state.selectedCloudTerms).map(scrubPII);
    const toolsText = state.detectedTools.length ? state.detectedTools.join(', ') : p.defaultTool;

    const lines = [
      'Workflow Setup Brief (' + (state.mode === 'expert' ? 'DETAILED' : 'SIMPLE') + ' view)',
      'Industry: ' + p.label
    ];
    if (cloudTerms.length) {
      lines.push('Selected Focus: ' + cloudTerms.join(', '));
    }
    lines.push(cleanBottleneck ? ('Weekly Bottleneck: ' + cleanBottleneck) : ('Weekly Bottleneck: ' + p.defaultDoc + ' into ' + toolsText));
    lines.push('01 What Comes In: ' + (listNames('ingest', state.ingest).join(', ') || 'None'));
    lines.push('02 Your Rules: ' + (listNames('rulebook', state.rulebook).join(', ') || 'None'));
    lines.push('03 What It Checks: ' + (listNames('checks', state.checks).concat(cleanCustom).join(', ') || 'None'));
    lines.push('04 Ready To Send: ' + (listNames('outputs', state.outputs).join(', ') || 'None'));
    lines.push('05 Sign-Off: Required Before Anything Sends (Locked ON)');
    lines.push('Add-Ons: Off Switch (Included)' + (state.addons.size ? ', ' + listNames('addons', state.addons).join(', ') : ''));
    lines.push('Estimated Scope: ' + getScopeShape());
    if (state.flaggedGap) {
      lines.push('Owner Note: Flagged a rule to fix');
    }
    return lines.join('\n');
  }

  function buildCalBookingData() {
    const p = PRESETS[state.preset] || PRESETS.custom;
    const cleanBottleneck = scrubPII(state.bottleneckText);
    const cloudTerms = Array.from(state.selectedCloudTerms).map(scrubPII);
    const toolsText = state.detectedTools.length ? state.detectedTools.join(', ') : p.defaultTool;
    const shape = getScopeShape();

    const company = state.preset !== 'custom' ? p.label : '';
    const goalSource = cleanBottleneck
      ? cleanBottleneck
      : cloudTerms.length
        ? (p.label + ' workflows: ' + cloudTerms.join(', '))
        : ('Automate ' + p.defaultDoc + ' inside ' + toolsText);
    const motivation = clampField(goalSource + ' (' + shape + ', human sign-off required)', 950);
    const currentTools = clampField(toolsText, 200);
    let notes = clampField(buildSummaryText(), 960);

    function makeHref(notesVal) {
      const params = new URLSearchParams();
      if (company) params.set('company', company);
      params.set('motivation', motivation);
      params.set('current-tools', currentTools);
      params.set('notes', notesVal);
      return CAL_BASE + '?' + params.toString();
    }

    let href = makeHref(notes);
    if (href.length > 2200) {
      notes = clampField(buildSummaryText(), 700);
      href = makeHref(notes);
    }

    const previewLines = [];
    if (company) previewLines.push('What does your company do?: ' + company);
    previewLines.push('What motivated you to book?: ' + motivation);
    previewLines.push('Current tools or software: ' + currentTools);
    previewLines.push('');
    previewLines.push('Additional Notes:');
    previewLines.push(notes);

    return {
      company,
      motivation,
      currentTools,
      notes,
      previewText: previewLines.join('\n'),
      href
    };
  }

  function renderTriageBanner() {
    const banner = $('triage-banner');
    const titleEl = $('triage-title');
    const badgeEl = $('triage-badge');
    const subEl = $('triage-sub');
    const chipsEl = $('causal-chips');
    const actionsEl = $('triage-actions');

    banner.className = 'triage-banner';
    subEl.classList.remove('is-hidden');
    chipsEl.innerHTML = '';
    actionsEl.innerHTML = '';
    actionsEl.classList.add('is-hidden');

    const showReset = Boolean(state.bottleneckText) || state.triageStatus !== 'preset';
    $('reset-prompt-btn').classList.toggle('is-hidden', !showReset);

    if (state.mode === 'simple' && state.triageStatus === 'preset' && !state.hasInteracted) {
      banner.classList.add('is-hidden');
      return;
    }

    if (state.triageStatus === 'offtopic') {
      banner.classList.add('tone-offtopic');
      titleEl.textContent = 'Didn\'t spot paperwork, emails, or a job list in "' + truncate(state.bottleneckText, 48) + '".';
      badgeEl.className = 'badge badge-warn';
      badgeEl.textContent = 'WHAT\'S PILING UP';
      subEl.textContent = 'No guesswork — pick an example below or type what paperwork piles up.';

      actionsEl.classList.remove('is-hidden');
      [
        { label: 'Load Home Trades example', fn: () => { $('bottleneck-input').value = 'Techs text job photos and the office retypes them into Jobber'; parseBottleneck($('bottleneck-input').value); } },
        { label: 'Load Payments & Lending example', fn: () => { $('bottleneck-input').value = 'Merchant sign-up packets with missing owner IDs and bank letter mismatches'; parseBottleneck($('bottleneck-input').value); } },
        { label: 'Clear & type your own', fn: () => { loadPreset(state.preset || 'trades'); $('bottleneck-input').focus(); } }
      ].forEach(act => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip-btn';
        b.textContent = act.label;
        b.addEventListener('click', act.fn);
        actionsEl.appendChild(b);
      });
      return;
    }

    if (state.triageStatus === 'boundary') {
      banner.classList.add('tone-boundary');
      badgeEl.className = 'badge badge-flag';
      badgeEl.textContent = 'OUTSIDE SCOPE';
      if (state.boundaryType === 'hipaa') {
        titleEl.textContent = 'Patient or medical records need special HIPAA paperwork.';
        subEl.textContent = 'Setup paused — standard builds don\'t cover regulated medical files. Pick an industry example below for scheduling or billing help.';
      } else {
        titleEl.textContent = 'Out of scope: no trading bots or auto-run setups that cut staff.';
        subEl.textContent = 'Your Sign-Off stays locked ON. These checks take away tedious typing so your office approves work faster.';
      }
      actionsEl.classList.remove('is-hidden');
      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'chip-btn';
      resetBtn.textContent = 'Load Home Trades example instead';
      resetBtn.addEventListener('click', () => loadPreset('trades'));
      actionsEl.appendChild(resetBtn);
      return;
    }

    if (state.triageStatus === 'vague') {
      banner.classList.add('tone-vague');
      titleEl.textContent = 'Got it ("' + truncate(state.bottleneckText, 40) + '") — pick which paperwork piles up:';
      badgeEl.className = 'badge badge-warn';
      badgeEl.textContent = 'PICK ONE';
      subEl.classList.add('is-hidden');

      actionsEl.classList.remove('is-hidden');
      [
        { label: 'PDFs / invoices', text: 'Monthly invoices and PDFs checked by hand before billing' },
        { label: 'Job photos / quotes', text: 'Techs text job photos and the office retypes quotes into Jobber' },
        { label: 'Emails & customer packets', text: 'Inbound onboarding emails and missing docs tracked in CRM' }
      ].forEach(opt => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip-btn';
        b.textContent = opt.label;
        b.addEventListener('click', () => {
          $('bottleneck-input').value = opt.text;
          parseBottleneck(opt.text);
        });
        actionsEl.appendChild(b);
      });
      return;
    }

    // Preset or Strong Match or Manual Change
    banner.classList.add('tone-match');
    const p = PRESETS[state.preset] || PRESETS.custom;
    if (state.triageStatus === 'match') {
      titleEl.textContent = 'Matched "' + p.label + '" setup.';
      badgeEl.className = 'badge badge-pass';
      badgeEl.textContent = 'MATCHED';
      subEl.textContent = 'Based on what you typed, here is what turned on automatically:';
    } else {
      titleEl.textContent = 'Active setup: ' + p.label;
      badgeEl.className = 'badge badge-pass';
      badgeEl.textContent = state.mode === 'simple' ? 'UPDATED' : 'ACTIVE';
      subEl.textContent = 'With these options turned on, here is what gets checked before your office approves anything:';
    }
    if (state.mode === 'simple') {
      subEl.classList.add('is-hidden');
    }

    const visibleReasons = state.mode === 'simple' ? state.causalReasons.slice(0, 2) : state.causalReasons;
    visibleReasons.forEach(item => {
      const chip = document.createElement('div');
      chip.className = 'causal-chip';
      const b = document.createElement('span');
      b.textContent = item.because;
      const arr = document.createElement('span');
      arr.className = 'causal-arrow';
      arr.textContent = '➔';
      const t = document.createElement('strong');
      t.textContent = item.therefore;
      chip.appendChild(b);
      chip.appendChild(arr);
      chip.appendChild(t);
      chipsEl.appendChild(chip);
    });
  }

  function renderSimpleFlow() {
    const fillChips = (containerId, group, ids) => {
      const el = $(containerId);
      el.innerHTML = '';
      ids.forEach(id => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const isOn = state[group].has(id);
        btn.className = 'brick-pill' + (isOn ? ' on' : '') + (state.lastChangedKeys.has(group + ':' + id) ? ' flash-brick' : '');
        btn.textContent = (SIMPLE_LABELS[group] && SIMPLE_LABELS[group][id]) || BRICK_LABELS[group][id];
        if (SIMPLE_TIPS[group] && SIMPLE_TIPS[group][id]) {
          btn.dataset.tip = SIMPLE_TIPS[group][id];
        }
        btn.addEventListener('click', () => toggleBrick(group, id));
        el.appendChild(btn);
      });
    };

    fillChips('simple-ingest-chips', 'ingest', ['pdf', 'email', 'photos', 'forms']);
    fillChips('simple-check-chips', 'checks', ['missing', 'mismatch', 'citations', 'duplicates']);
    fillChips('simple-output-chips', 'outputs', ['followup', 'system', 'sheet']);

    const simpleCustom = $('simple-custom-wrap');
    simpleCustom.innerHTML = '';
    state.customBricks.forEach((label, idx) => {
      const chip = document.createElement('span');
      chip.className = 'custom-chip';
      const txt = document.createElement('span');
      txt.textContent = '+ ' + label;
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.setAttribute('aria-label', 'Remove ' + label);
      rm.textContent = '×';
      rm.addEventListener('click', () => removeCustomBrick(idx));
      chip.appendChild(txt);
      chip.appendChild(rm);
      simpleCustom.appendChild(chip);
    });

    // Mobile 4-step compact tab state
    document.querySelectorAll('.mobile-step-tab').forEach(btn => {
      btn.classList.toggle('active', Number(btn.dataset.step) === state.mobileStep);
    });
    document.querySelectorAll('.simple-flow .causal-card').forEach(card => {
      card.classList.toggle('mobile-active', Number(card.dataset.step) === state.mobileStep);
    });
    $('mobile-delta-bar').textContent = state.lastDeltaText || 'Tap any step above — the preview updates right below.';
  }

  function renderExpertBricks() {
    ['ingest', 'rulebook', 'checks', 'outputs'].forEach(group => {
      document.querySelectorAll('.workflow-brick[data-group="' + group + '"]').forEach(btn => {
        const isOn = state[group].has(btn.dataset.id);
        btn.classList.toggle('on', isOn);
        btn.classList.toggle('flash-brick', state.lastChangedKeys.has(group + ':' + btn.dataset.id));
      });
    });
    document.querySelectorAll('.addon-btn[data-addon]').forEach(btn => {
      btn.classList.toggle('on', state.addons.has(btn.dataset.addon));
    });

    const wrap = $('custom-bricks-wrap');
    wrap.innerHTML = '';
    state.customBricks.forEach((label, idx) => {
      const chip = document.createElement('span');
      chip.className = 'custom-chip';
      const txt = document.createElement('span');
      txt.textContent = '+ ' + label;
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.setAttribute('aria-label', 'Remove ' + label);
      rm.textContent = '×';
      rm.addEventListener('click', () => removeCustomBrick(idx));
      chip.appendChild(txt);
      chip.appendChild(rm);
      wrap.appendChild(chip);
    });

    const total = state.ingest.size + state.rulebook.size + state.checks.size + state.outputs.size + state.customBricks.length + 1;
    $('active-brick-count').textContent = total + ' STEPS ACTIVE (INCL. SIGN-OFF)';
  }

  function getRulebookPrefix(cid) {
    if (cid === 'mismatch' && state.rulebook.has('pricing')) return 'Pricing';
    if (cid === 'escalate' && state.rulebook.has('exceptions')) return 'Special Cases';
    if (state.rulebook.has('checklist')) return 'Checklist';
    if (state.rulebook.has('pricing')) return 'Pricing';
    return 'Special Cases';
  }

  function renderConsole() {
    const isSimple = state.mode === 'simple';
    const splitEl = $('console-split');
    const isPaused = state.triageStatus === 'offtopic' || state.triageStatus === 'boundary';
    splitEl.classList.toggle('dimmed', isPaused);

    const approveBtn = $('preview-approve-btn');
    const flagBtn = $('preview-flag-btn');
    approveBtn.disabled = isPaused;
    flagBtn.disabled = isPaused;
    approveBtn.textContent = isSimple ? 'Approve' : 'Approve & Stage';
    flagBtn.textContent = isSimple ? 'Flag Issue' : 'Flag Rule Issue';

    const tagsEl = $('raw-tags');
    const defectsEl = $('raw-defects');
    const checksEl = $('out-checks');
    tagsEl.innerHTML = '';
    defectsEl.innerHTML = '';
    checksEl.innerHTML = '';

    $('raw-pane-heading').textContent = isSimple ? 'WHAT CAME IN' : 'INCOMING PAPERWORK';
    $('out-pane-heading').textContent = isSimple ? 'WHAT\'S READY' : 'CHECKED & READY FOR YOU';
    $('raw-meta').classList.remove('is-hidden');

    if (state.triageStatus === 'offtopic') {
      $('raw-source-label').textContent = 'WAITING';
      $('raw-meta').textContent = 'NOTHING MATCHED IN "' + truncate(state.bottleneckText, 36).toUpperCase() + '"';
      $('raw-body').textContent = 'Type a real paperwork or inbox headache above, or pick one of the industry examples.';
      setBridgeState('paused', 'PAUSED');
      $('output-mode-badge').className = 'badge badge-warn';
      $('output-mode-badge').textContent = 'PICK A TASK';
      const row = document.createElement('div');
      row.className = 'out-row';
      row.dataset.tip = 'Didn\'t spot a file, tool, or paperwork task in that note.';
      row.innerHTML = '<span class="badge badge-warn">PAUSED</span><div><strong>Setup paused — won\'t guess</strong><span class="detail">Didn\'t spot a file, tool, or paperwork task in that note.</span></div><span class="out-rule">—</span>' +
        (isSimple ? '<button type="button" class="info-dot" aria-label="Details" data-tip="Didn\'t spot a file, tool, or paperwork task in that note.">i</button>' : '');
      checksEl.appendChild(row);
      $('draft-action-title').textContent = 'WAITING FOR DETAILS';
      $('draft-target-tool').textContent = '';
      $('draft-action-body').textContent = 'Pick an industry or click one of the examples above.';
      $('approve-status').textContent = 'Paused';
      $('approve-status').style.color = '';
      return;
    }

    if (state.triageStatus === 'boundary') {
      $('raw-source-label').textContent = 'OUTSIDE SCOPE';
      $('raw-meta').textContent = 'NEEDS A QUICK CALL';
      $('raw-body').textContent = state.bottleneckText;
      setBridgeState('hold', 'HOLD');
      $('output-mode-badge').className = 'badge badge-flag';
      $('output-mode-badge').textContent = 'PAUSED';
      const row = document.createElement('div');
      row.className = 'out-row';
      row.dataset.tip = 'Your Sign-Off stays locked ON; nothing drafted yet.';
      row.innerHTML = '<span class="badge badge-flag">HOLD</span><div><strong>Setup paused</strong><span class="detail">Your Sign-Off stays locked ON; nothing drafted yet.</span></div><span class="out-rule">Rule B-01</span>' +
        (isSimple ? '<button type="button" class="info-dot" aria-label="Details" data-tip="Your Sign-Off stays locked ON; nothing drafted yet.">i</button>' : '');
      checksEl.appendChild(row);
      $('draft-action-title').textContent = 'LET\'S TALK IT THROUGH ON A CALL';
      $('draft-target-tool').textContent = 'OWNER REVIEW';
      $('draft-action-body').textContent = 'Grab 30 minutes to walk through how your office handles this today.';
      $('approve-status').textContent = 'Sign-Off locked ON';
      $('approve-status').style.color = '';
      return;
    }

    const p = PRESETS[state.preset] || PRESETS.custom;
    const toolsText = state.detectedTools.length ? state.detectedTools.join(' + ') : p.defaultTool;
    const nounText = state.detectedNouns.length ? state.detectedNouns.join(', ') : p.defaultDoc;
    const showCitations = state.checks.has('citations');

    $('raw-source-label').textContent = isSimple ? p.label.toUpperCase() : (p.label.toUpperCase() + ' · INCOMING');
    $('raw-meta').textContent = p.rawMeta;
    $('raw-meta').classList.toggle('is-hidden', isSimple);

    const channelSuffix = [];
    if (state.ingest.has('photos')) channelSuffix.push('Field photos / text notes attached');
    if (state.ingest.has('pdf')) channelSuffix.push('PDF packets read locally');
    if (state.ingest.has('email')) channelSuffix.push('Inbox thread pulled in');
    if (state.ingest.has('forms')) channelSuffix.push('Spreadsheet / form fields read');

    $('raw-body').textContent = isSimple
      ? ((state.bottleneckText ? ('"' + state.bottleneckText + '"\n\n') : '') + p.rawBody)
      : ((state.bottleneckText ? ('Your note: "' + state.bottleneckText + '"\n\n') : '') +
         p.rawBody +
         (channelSuffix.length ? ('\n\nWhere it pulls from: ' + channelSuffix.join(' · ') + '.') : ''));

    p.defects.forEach(d => {
      const row = document.createElement('div');
      row.className = 'defect-item';
      const num = document.createElement('span');
      num.className = 'defect-num';
      num.textContent = d.num;
      const txt = document.createElement('span');
      txt.textContent = d.text;
      row.appendChild(num);
      row.appendChild(txt);
      defectsEl.appendChild(row);
    });

    const activeInputs = Array.from(state.ingest).map(id => BRICK_LABELS.ingest[id]);
    const tagList = [...new Set([...activeInputs, ...state.detectedTools, ...state.detectedNouns])].slice(0, 6);
    (tagList.length ? tagList : p.rawTags).forEach(tag => {
      const s = document.createElement('span');
      s.className = 'badge badge-neutral';
      s.textContent = tag;
      tagsEl.appendChild(s);
    });

    const activeChecks = Array.from(state.checks);
    const hasAnyChecks = activeChecks.length > 0 || state.customBricks.length > 0;
    setBridgeState(hasAnyChecks ? 'active' : 'unchecked', hasAnyChecks ? 'CHECKS' : 'UNCHECKED');

    let hasComplianceHold = false;
    const promptMentionsDuplicate = /\b(duplicate|duplicates|twice|double)\b/i.test(state.bottleneckText || '');

    if (!hasAnyChecks) {
      $('output-mode-badge').className = 'badge badge-warn';
      $('output-mode-badge').textContent = 'UNCHECKED';
      approveBtn.disabled = true;
      const emptyRow = document.createElement('div');
      emptyRow.className = 'out-row';
      emptyRow.dataset.tip = 'Turn on at least one check to see the results.';
      emptyRow.innerHTML = '<span class="badge badge-warn">OFF</span><div><strong>No checks turned on</strong><span class="detail">Turn on at least one check to see the results.</span></div><span class="out-rule">—</span>' +
        (isSimple ? '<button type="button" class="info-dot" aria-label="Details" data-tip="Turn on at least one check to see the results.">i</button>' : '');
      checksEl.appendChild(emptyRow);

      $('draft-action-title').textContent = 'DRAFT HELD';
      $('draft-target-tool').textContent = toolsText;
      $('draft-action-body').textContent = 'Turn on at least one check above to prepare this step.';
      $('approve-status').textContent = 'Turn on a check above to unlock';
      $('approve-status').style.color = 'var(--warn-fg)';
      return;
    }

    $('output-mode-badge').className = 'badge badge-pass';
    $('output-mode-badge').textContent = isSimple ? 'HELD FOR YOU' : 'CHECKED';

    activeChecks.forEach(cid => {
      const baseInfo = p.checksCopy[cid];
      if (!baseInfo) return;
      let info = baseInfo;
      if (cid === 'duplicates' && promptMentionsDuplicate) {
        info = {
          status: 'FLAG',
          title: 'Caught: Possible duplicate in ' + toolsText,
          simpleTitle: 'Possible duplicate in ' + toolsText,
          detail: 'Matched a possible repeat entry — held for your office to check in ' + toolsText + '.',
          simpleDetail: 'Held to check before saving.',
          rule: baseInfo.rule
        };
      }

      const row = document.createElement('div');
      row.className = 'out-row' + (state.lastEffectPulse === 'checks:' + cid || state.lastEffectPulse === 'all' ? ' flash-brick' : '');
      const tipText = (isSimple && info.simpleDetail) ? info.simpleDetail : info.detail;
      if (isSimple) row.dataset.tip = tipText;

      const bClass = info.status === 'PASS' ? 'badge-pass' : (info.status === 'FLAG' ? 'badge-flag' : 'badge-warn');
      const badge = document.createElement('span');
      badge.className = 'badge ' + bClass;
      badge.textContent = info.status;
      const mid = document.createElement('div');
      const st = document.createElement('strong');
      st.textContent = (isSimple && info.simpleTitle) ? info.simpleTitle : info.title;
      const det = document.createElement('span');
      det.className = 'detail';
      det.textContent = tipText;
      mid.appendChild(st);
      mid.appendChild(det);

      row.appendChild(badge);
      row.appendChild(mid);

      if (isSimple) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'info-dot';
        dot.setAttribute('aria-label', 'Details for ' + st.textContent);
        dot.dataset.tip = tipText;
        dot.textContent = 'i';
        row.appendChild(dot);
      } else {
        const rule = document.createElement('span');
        rule.className = 'out-rule';
        rule.textContent = showCitations ? (getRulebookPrefix(cid) + ' · ' + info.rule) : getRulebookPrefix(cid);
        row.appendChild(rule);
      }
      checksEl.appendChild(row);
    });

    state.customBricks.forEach((customLabel, i) => {
      const isRiskHold = /\b(ofac|sanction|sanctions|watchlist|pep|aml|fraud|compliance hold)\b/i.test(customLabel);
      if (isRiskHold) hasComplianceHold = true;

      const row = document.createElement('div');
      row.className = 'out-row' + (state.lastEffectPulse === 'custom' ? ' flash-brick' : '');
      const detailStr = isSimple
        ? (isRiskHold ? 'Watchlist flag tripped — outbound drafts held.' : ('Checked on all ' + nounText + ' before you approve.'))
        : (isRiskHold
            ? ('"' + customLabel + '" tripped a hold — outbound drafts stopped until your office clears it.')
            : ('Added your rule "' + customLabel + '" — every ' + nounText + ' is checked against it before sign-off.'));
      if (isSimple) row.dataset.tip = detailStr;

      const badge = document.createElement('span');
      badge.className = 'badge ' + (isRiskHold ? 'badge-flag' : 'badge-warn');
      badge.textContent = isRiskHold ? 'HOLD' : 'YOUR RULE';
      const mid = document.createElement('div');
      const st = document.createElement('strong');
      st.textContent = customLabel;
      const det = document.createElement('span');
      det.className = 'detail';
      det.textContent = detailStr;
      mid.appendChild(st);
      mid.appendChild(det);

      row.appendChild(badge);
      row.appendChild(mid);

      if (isSimple) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'info-dot';
        dot.setAttribute('aria-label', 'Details for ' + customLabel);
        dot.dataset.tip = detailStr;
        dot.textContent = 'i';
        row.appendChild(dot);
      } else {
        const rule = document.createElement('span');
        rule.className = 'out-rule';
        const uNum = 'Rule U-' + String(i + 1).padStart(2, '0');
        rule.textContent = showCitations ? uNum : 'Custom';
        row.appendChild(rule);
      }
      checksEl.appendChild(row);
    });

    // Conditional Draft Output based on active state.outputs
    const outBlocks = [];
    if (hasComplianceHold) {
      outBlocks.push('ON HOLD — Outbound emails and tool updates stopped until someone in your office clears this item.');
    } else if (isSimple) {
      if (state.outputs.has('followup')) {
        outBlocks.push(p.draftBody);
      } else if (state.outputs.has('system')) {
        outBlocks.push('[' + toolsText + ' Draft] Fields pre-filled with missing items highlighted for you.');
      } else if (state.outputs.has('sheet')) {
        outBlocks.push('[Clean Summary Sheet] Spreadsheet summary ready with every flag highlighted.');
      } else {
        outBlocks.push('[Task for Your Team] Follow-up task queued for your office.');
      }
    } else {
      if (state.outputs.has('system')) {
        outBlocks.push('[' + toolsText + ' Draft] Fields pre-filled with missing and mismatched items highlighted.');
      }
      if (state.outputs.has('followup')) {
        outBlocks.push(p.draftBody);
      }
      if (state.outputs.has('sheet')) {
        outBlocks.push('[Clean Summary Sheet] Spreadsheet summary built with rule numbers and differences highlighted.');
      }
      if (state.outputs.has('ticket')) {
        outBlocks.push('[Task for Your Team] Follow-up to-do queued with the source file attached.');
      }
    }

    const activeOutNames = Array.from(state.outputs).map(id => BRICK_LABELS.outputs[id]);
    $('draft-action-title').textContent = hasComplianceHold
      ? (isSimple ? 'ON HOLD' : 'HELD FOR YOUR CLEARANCE')
      : (isSimple ? 'READY TO APPROVE' : ('READY TO APPROVE: ' + (activeOutNames.join(' + ') || 'SUMMARY').toUpperCase()));
    $('draft-target-tool').textContent = toolsText;
    $('draft-action-body').textContent = outBlocks.join('\n\n');
    $('draft-action-box').classList.toggle('flash-brick', state.lastEffectPulse.startsWith('outputs:'));
    $('approve-status').textContent = state.previewStatus;
    $('approve-status').style.color = '';
  }

  function renderBookingBar() {
    const isSimple = state.mode === 'simple';
    const isPaused = state.triageStatus === 'offtopic' || state.triageStatus === 'boundary';
    const wbLink = $('workbench-cal-link');
    const toggleBtn = $('toggle-payload-btn');
    const tipBtn = $('scope-info-tip');
    $('copy-setup-btn').textContent = isSimple ? 'Copy Setup' : 'Copy Call Notes';

    if (isPaused) {
      $('scope-shape-badge').textContent = 'ON HOLD';
      $('scope-tools-label').textContent = isSimple ? 'PICK AN INDUSTRY ABOVE' : 'PICK AN INDUSTRY OR TYPE A PAPERWORK TASK';
      const pauseTip = 'Setup is paused. Pick an example above or book a quick 30-min call.';
      $('scope-summary-text').textContent = isSimple
        ? 'Pick an example above or book a 30-min call.'
        : 'Setup is paused — pick an industry example above or grab 30 minutes to talk through it.';
      if (tipBtn) tipBtn.dataset.tip = pauseTip;
      $('cal-payload-preview').textContent = buildSummaryText();
      if (toggleBtn) toggleBtn.classList.add('is-hidden');
      $('payload-drawer').classList.remove('open');
      wbLink.textContent = isSimple ? 'Book a Quick Call →' : 'Book a 30-Min Call →';
      wbLink.href = CAL_BASE;
      ['nav-cal-link', 'hero-cal-link', 'footer-cal-link'].forEach(id => {
        const el = $(id);
        if (el) el.href = CAL_BASE;
      });
      return;
    }

    if (toggleBtn) {
      toggleBtn.classList.remove('is-hidden');
      toggleBtn.textContent = $('payload-drawer').classList.contains('open')
        ? 'Hide Pre-Filled Call Notes'
        : 'Preview Pre-Filled Call Notes';
    }

    const shape = getScopeShape();
    const p = PRESETS[state.preset] || PRESETS.custom;
    $('scope-shape-badge').textContent = shape;
    const toolsText = state.detectedTools.length ? state.detectedTools.join(', ') : p.defaultTool;
    $('scope-tools-label').textContent = isSimple ? toolsText.toUpperCase() : ('RUNS IN: ' + toolsText.toUpperCase());

    const expertSummary =
      state.ingest.size + ' input' + (state.ingest.size === 1 ? '' : 's') +
      ' + ' + (state.checks.size + state.customBricks.length) + ' check' + ((state.checks.size + state.customBricks.length) === 1 ? '' : 's') +
      ' + ' + state.outputs.size + ' output' + (state.outputs.size === 1 ? '' : 's') +
      ' inside ' + toolsText + ' — fits ' + shape + ' with Your Sign-Off locked ON.';
    $('scope-summary-text').textContent = isSimple
      ? ('Runs inside ' + toolsText + ' · Your sign-off stays locked ON.')
      : expertSummary;
    if (tipBtn) {
      tipBtn.dataset.tip = state.ingest.size + ' inputs + ' + (state.checks.size + state.customBricks.length) +
        ' checks + ' + state.outputs.size + ' outputs inside ' + toolsText + '. Nothing sends without your click.';
    }

    const calData = buildCalBookingData();
    $('cal-payload-preview').textContent = calData.previewText;

    wbLink.textContent = isSimple ? 'Book a Call With This Setup →' : 'Book a 30-Min Call With This Setup →';
    wbLink.href = calData.href;

    ['nav-cal-link', 'hero-cal-link'].forEach(id => {
      const el = $(id);
      if (el) el.href = CAL_BASE;
    });
    const footerLink = $('footer-cal-link');
    if (footerLink) {
      footerLink.href = state.step === 'builder' ? calData.href : CAL_BASE;
    }
  }

  function renderAll() {
    renderTriageBanner();
    renderSimpleFlow();
    renderExpertBricks();
    renderConsole();
    renderBookingBar();
  }

  function clearStaleHoldText() {
    if (state.triageStatus === 'offtopic' || state.triageStatus === 'boundary') {
      state.triageStatus = 'preset';
      state.bottleneckText = '';
      state.boundaryType = '';
      $('bottleneck-input').value = '';
    }
  }

  function toggleBrick(group, id) {
    clearStaleHoldText();
    state.hasInteracted = true;
    const label = BRICK_LABELS[group][id] || id;
    let actionVerb = 'Turned ON';
    if (state[group].has(id)) {
      if ((group === 'ingest' || group === 'rulebook' || group === 'outputs') && state[group].size <= 1) {
        const groupWord = group === 'ingest' ? 'input' : (group === 'rulebook' ? 'rule' : 'output');
        state.causalReasons = [{ because: 'Need at least one ' + groupWord, therefore: 'Kept "' + label + '" ON' }];
        state.lastDeltaText = 'Kept "' + label + '" ON — need at least 1 item here.';
        renderAll();
        return;
      }
      state[group].delete(id);
      actionVerb = 'Turned OFF';
    } else {
      state[group].add(id);
      state.lastChangedKeys.add(group + ':' + id);
    }

    const effectMap = {
      ingest: actionVerb === 'Turned ON' ? ('Now pulls from ' + label) : ('Stopped pulling from ' + label),
      rulebook: actionVerb === 'Turned ON' ? ('Checks now use ' + label) : ('Removed ' + label),
      checks: actionVerb === 'Turned ON' ? ('Now checks for ' + label) : ('Skips ' + label + ' checks'),
      outputs: actionVerb === 'Turned ON' ? ('Ready box now prepares ' + label) : ('Removed ' + label + ' from ready box')
    };

    state.causalReasons = [{ because: actionVerb + ' "' + label + '"', therefore: effectMap[group] }];
    state.lastDeltaText = actionVerb + ' "' + label + '" — ' + effectMap[group] + '.';
    state.lastEffectPulse = group + ':' + id;
    state.previewStatus = 'Updated — waiting for your click';
    renderAll();
    triggerFlowSurge();
    clearFlashLater();
  }

  function removeCustomBrick(idx) {
    clearStaleHoldText();
    state.hasInteracted = true;
    const removed = state.customBricks.splice(idx, 1)[0];
    state.causalReasons = [
      { because: 'Removed rule "' + removed + '"', therefore: 'Took it off the check list' }
    ];
    state.lastDeltaText = 'Removed "' + removed + '" — check list updated.';
    if ($('custom-brick-hint')) $('custom-brick-hint').textContent = '';
    renderAll();
  }

  function addCustomBrick() {
    const inp = $('custom-brick-input');
    const hint = $('custom-brick-hint');
    const val = (inp.value || '').trim();
    if (!val) return;
    clearStaleHoldText();
    state.hasInteracted = true;

    if (state.customBricks.some(b => b.toLowerCase() === val.toLowerCase())) {
      if (hint) hint.textContent = 'Already added.';
      return;
    }
    if (state.customBricks.length >= 6) {
      if (hint) hint.textContent = 'Max 6 custom rules.';
      return;
    }

    state.customBricks.push(val);
    inp.value = '';
    if (hint) hint.textContent = state.customBricks.length + '/6 custom rules';
    const uNum = 'Rule U-' + String(state.customBricks.length).padStart(2, '0');
    state.causalReasons = [
      { because: 'Added your rule "' + val + '"', therefore: 'Added ' + uNum + ' to the check list and call notes' }
    ];
    state.lastDeltaText = 'Added "' + val + '" — now checked automatically.';
    state.lastEffectPulse = 'custom';
    state.previewStatus = 'Custom rule added — waiting for your click';
    renderAll();
    triggerFlowSurge();
    clearFlashLater();
  }

  // Step 1: Industry Selector + Interactive Word Cloud
  function updateAcceptButton() {
    const key = state.pendingIndustry || 'trades';
    const label = key === 'custom' ? 'Your Business' : (PRESETS[key] ? PRESETS[key].label : 'Selected Industry');
    const count = state.selectedCloudTerms.size;
    $('accept-industry-btn').textContent = count > 0
      ? ('Continue With ' + label + ' (' + count + ' picked) →')
      : ('Continue With ' + label + ' →');
    $('clear-cloud-btn').classList.toggle('is-hidden', count === 0);
  }

  function renderWordCloud(key) {
    const cloudEl = $('word-cloud');
    const panelEl = $('cloud-panel');
    const words = WORD_CLOUDS[key] || WORD_CLOUDS.custom;
    const label = key === 'custom' ? 'Other Businesses' : (PRESETS[key] ? PRESETS[key].label : 'Selected Industry');

    $('cloud-title').textContent = 'Common in ' + label;
    cloudEl.innerHTML = '';

    words.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isSelected = state.selectedCloudTerms.has(item.text);
      btn.className = 'cloud-word wc-' + item.size + (isSelected ? ' selected' : '');
      btn.style.setProperty('--i', idx);
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.textContent = item.text;
      btn.addEventListener('click', () => {
        if (state.selectedCloudTerms.has(item.text)) {
          state.selectedCloudTerms.delete(item.text);
          btn.classList.remove('selected');
          btn.setAttribute('aria-pressed', 'false');
        } else {
          state.selectedCloudTerms.add(item.text);
          btn.classList.add('selected');
          btn.setAttribute('aria-pressed', 'true');
        }
        updateAcceptButton();
      });
      cloudEl.appendChild(btn);
    });

    panelEl.classList.remove('is-hidden', 'is-animating');
    void panelEl.offsetWidth;
    panelEl.classList.add('is-animating');
    updateAcceptButton();
  }

  function selectIndustryTile(key) {
    if (state.pendingIndustry !== key) {
      state.selectedCloudTerms.clear();
    }
    state.pendingIndustry = key;
    document.querySelectorAll('.industry-tile').forEach(tile => {
      const isMatch = tile.dataset.industry === key;
      tile.classList.toggle('active', isMatch);
      tile.setAttribute('aria-pressed', String(isMatch));
    });
    renderWordCloud(key);
  }

  function acceptIndustry() {
    const key = state.pendingIndustry || state.preset || 'trades';
    const p = PRESETS[key] || PRESETS.custom;
    state.step = 'builder';

    $('industry-stage').classList.add('is-hidden');
    const builderEl = $('builder-stage');
    builderEl.classList.remove('is-hidden', 'stage-enter');
    void builderEl.offsetWidth;
    builderEl.classList.add('stage-enter');

    $('mode-controls').classList.remove('is-hidden');
    $('change-industry-btn').classList.remove('is-hidden');
    $('chassis-engine-label').textContent = p.label.toUpperCase();

    if (state.selectedCloudTerms.size > 0) {
      const pickedText = p.label + ': ' + Array.from(state.selectedCloudTerms).join(', ');
      $('bottleneck-input').value = pickedText;
      parseBottleneck(pickedText, { forcedPreset: key });
    } else {
      loadPreset(key);
      triggerFlowSurge();
    }

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    $('workbench').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function reopenIndustryPicker() {
    state.step = 'pick';
    $('builder-stage').classList.add('is-hidden');
    $('mode-controls').classList.add('is-hidden');
    $('change-industry-btn').classList.add('is-hidden');
    $('industry-stage').classList.remove('is-hidden');
    $('chassis-engine-label').textContent = 'PICK YOUR INDUSTRY';
    if (state.pendingIndustry) {
      renderWordCloud(state.pendingIndustry);
    }
  }

  // Event bindings
  document.querySelectorAll('.industry-tile').forEach(tile => {
    tile.addEventListener('click', () => selectIndustryTile(tile.dataset.industry));
  });
  $('clear-cloud-btn').addEventListener('click', () => {
    state.selectedCloudTerms.clear();
    document.querySelectorAll('.cloud-word').forEach(btn => {
      btn.classList.remove('selected');
      btn.setAttribute('aria-pressed', 'false');
    });
    updateAcceptButton();
  });
  $('accept-industry-btn').addEventListener('click', acceptIndustry);
  $('change-industry-btn').addEventListener('click', reopenIndustryPicker);

  $('mode-simple-btn').addEventListener('click', () => setMode('simple'));
  $('mode-expert-btn').addEventListener('click', () => setMode('expert'));

  document.querySelectorAll('.mobile-step-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      state.mobileStep = Number(btn.dataset.step);
      renderSimpleFlow();
    });
  });

  $('bottleneck-form').addEventListener('submit', e => {
    e.preventDefault();
    parseBottleneck($('bottleneck-input').value);
  });

  $('reset-prompt-btn').addEventListener('click', () => {
    loadPreset(state.preset || 'trades');
  });

  document.querySelectorAll('.chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $('bottleneck-input').value = btn.dataset.example;
      parseBottleneck(btn.dataset.example);
    });
  });

  document.querySelectorAll('.workflow-brick').forEach(btn => {
    btn.addEventListener('click', () => toggleBrick(btn.dataset.group, btn.dataset.id));
  });

  document.querySelectorAll('.addon-btn[data-addon]').forEach(btn => {
    btn.addEventListener('click', () => {
      clearStaleHoldText();
      state.hasInteracted = true;
      const id = btn.dataset.addon;
      const turnedOn = !state.addons.has(id);
      if (turnedOn) state.addons.add(id);
      else state.addons.delete(id);
      state.causalReasons = [
        { because: (turnedOn ? 'Added "' : 'Removed "') + BRICK_LABELS.addons[id] + '"', therefore: 'Updated options in your call notes' }
      ];
      renderAll();
    });
  });

  $('add-brick-btn').addEventListener('click', addCustomBrick);
  $('custom-brick-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addCustomBrick();
    }
  });

  $('signoff-lock-btn').addEventListener('click', () => {
    const box = $('lock-callout');
    const open = box.classList.toggle('open');
    $('signoff-lock-btn').setAttribute('aria-expanded', String(open));
  });

  $('simple-lock-btn').addEventListener('click', () => {
    state.hasInteracted = true;
    state.causalReasons = [
      { because: 'Your Sign-Off stays locked ON', therefore: 'Nothing sends or saves until someone in your office clicks Approve' }
    ];
    state.lastDeltaText = 'Your Sign-Off is locked ON — nothing sends automatically.';
    renderTriageBanner();
    renderSimpleFlow();
  });

  $('toggle-payload-btn').addEventListener('click', () => {
    const drawer = $('payload-drawer');
    const open = drawer.classList.toggle('open');
    $('toggle-payload-btn').textContent = open ? 'Hide Pre-Filled Call Notes' : 'Preview Pre-Filled Call Notes';
  });

  $('preview-approve-btn').addEventListener('click', () => {
    if (state.triageStatus === 'offtopic' || state.triageStatus === 'boundary') return;
    if (state.checks.size === 0 && state.customBricks.length === 0) return;
    state.flaggedGap = false;
    state.previewStatus = '✓ Approved — ready to send';
    $('approve-status').textContent = state.previewStatus;
    $('approve-status').style.color = 'var(--pass-fg)';
    renderBookingBar();
  });

  $('preview-flag-btn').addEventListener('click', () => {
    if (state.triageStatus === 'offtopic' || state.triageStatus === 'boundary') return;
    state.flaggedGap = true;
    state.previewStatus = '⚑ Flagged for weekly checklist review';
    $('approve-status').textContent = state.previewStatus;
    $('approve-status').style.color = 'var(--warn-fg)';
    renderBookingBar();
  });

  $('copy-setup-btn').addEventListener('click', () => {
    const isPaused = state.triageStatus === 'offtopic' || state.triageStatus === 'boundary';
    const text = isPaused ? buildSummaryText() : buildCalBookingData().previewText;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        $('copy-setup-btn').textContent = 'Copied ✓';
        setTimeout(() => {
          $('copy-setup-btn').textContent = state.mode === 'simple' ? 'Copy Setup' : 'Copy Call Notes';
        }, 1800);
      });
    }
  });

  // Animated Hero Live Check Preview controller
  (function initHeroPreview() {
    const card = $('hero-preview');
    if (!card) return;
    const tagEl = $('hp-scenario-tag');
    const fileEl = $('hp-file-name');
    const scanBar = $('hp-scan-bar');
    const statusPill = $('hp-status-pill');
    const statusText = $('hp-status-text');
    const footerNote = $('hp-footer-note');
    const approveBtn = $('hp-approve-btn');
    const flagBtn = $('hp-flag-btn');
    const toggleBtn = $('hp-toggle-btn');
    const prevBtn = $('hp-prev-btn');
    const nextBtn = $('hp-next-btn');
    const stepLabel = $('hp-step-label');
    const progressFill = $('hp-progress-fill');
    const rows = Array.from(card.querySelectorAll('.mini-row'));

    const scenarios = [
      {
        tag: 'BACK-OFFICE · HVAC QUOTE',
        fileLabel: 'Job Sheet · 3 steps',
        rows: [
          { label: 'Job address & work order matched', badgeText: 'OK', badgeClass: 'badge-pass' },
          { label: 'Condenser serial # missing from note', badgeText: 'MISSING', badgeClass: 'badge-flag' },
          { label: 'Diagnostic credit missing on quote', badgeText: 'CHECK PRICE', badgeClass: 'badge-warn' }
        ]
      },
      {
        tag: 'CONCIERGE · LEAD TRIAGE',
        fileLabel: 'Web & Call Leads · 3 steps',
        rows: [
          { label: 'New inquiry matched to service area', badgeText: 'QUALIFIED', badgeClass: 'badge-pass' },
          { label: 'CRM contact & deal card created', badgeText: 'SYNCED', badgeClass: 'badge-pass' },
          { label: 'Personalized reply & times drafted', badgeText: 'DRAFTED', badgeClass: 'badge-pass' }
        ]
      },
      {
        tag: 'CONCIERGE · ONBOARDING',
        fileLabel: 'New Client · 3 steps',
        rows: [
          { label: 'Signed SOW parsed into project tasks', badgeText: 'READY', badgeClass: 'badge-pass' },
          { label: 'Shared folder & kickoff link staged', badgeText: 'STAGED', badgeClass: 'badge-pass' },
          { label: 'Welcome email waiting on sign-off', badgeText: 'DRAFTED', badgeClass: 'badge-warn' }
        ]
      },
      {
        tag: 'BACK-OFFICE · AP INVOICE',
        fileLabel: 'Vendor Bill #8841 · 3 steps',
        rows: [
          { label: 'PO #8841 & vendor rate matched', badgeText: 'OK', badgeClass: 'badge-pass' },
          { label: 'Duplicate line item flagged ($420)', badgeText: 'DUPLICATE', badgeClass: 'badge-warn' },
          { label: 'Tax rate matches state exemption', badgeText: 'OK', badgeClass: 'badge-pass' }
        ]
      },
      {
        tag: 'DATA & CRM · LEAD SHEET',
        fileLabel: '42 Rows Cleaned · 3 steps',
        rows: [
          { label: '4 duplicate phone numbers merged', badgeText: 'MERGED', badgeClass: 'badge-pass' },
          { label: '2 leads missing territory rep', badgeText: 'MISSING', badgeClass: 'badge-flag' },
          { label: 'Weekly owner KPI brief drafted', badgeText: 'READY', badgeClass: 'badge-pass' }
        ]
      },
      {
        tag: 'BACK-OFFICE · FREIGHT',
        fileLabel: 'BOL & Rate Con · 3 steps',
        rows: [
          { label: 'Rate con & BOL weight matched', badgeText: 'OK', badgeClass: 'badge-pass' },
          { label: 'Lumper receipt missing signature', badgeText: 'MISSING', badgeClass: 'badge-flag' },
          { label: 'Detention claim eligible (2.5 hrs)', badgeText: 'CHECK FEE', badgeClass: 'badge-warn' }
        ]
      },
      {
        tag: 'CHECKS · ROOF SUPPLEMENT',
        fileLabel: 'Carrier Scope #219 · 3 steps',
        rows: [
          { label: 'Ridge vent & starter strip matched', badgeText: 'OK', badgeClass: 'badge-pass' },
          { label: 'Drip edge omitted from carrier scope', badgeText: 'MISSING', badgeClass: 'badge-flag' },
          { label: 'Overhead & profit under threshold', badgeText: 'CHECK MARGIN', badgeClass: 'badge-warn' }
        ]
      },
      {
        tag: 'CONCIERGE · STAFFING',
        fileLabel: 'Candidate Packet · 3 steps',
        rows: [
          { label: 'I-9 & W-4 forms signed and dated', badgeText: 'OK', badgeClass: 'badge-pass' },
          { label: 'Background check consent expired', badgeText: 'EXPIRED', badgeClass: 'badge-flag' },
          { label: 'Shift start note drafted for rep', badgeText: 'DRAFTED', badgeClass: 'badge-pass' }
        ]
      },
      {
        tag: 'CHECKS · LEASE RENEWAL',
        fileLabel: 'Unit #304B · 3 steps',
        rows: [
          { label: 'Rent step & lease dates verified', badgeText: 'OK', badgeClass: 'badge-pass' },
          { label: 'Renter insurance expired last month', badgeText: 'EXPIRED', badgeClass: 'badge-flag' },
          { label: 'Pet addendum missing tenant initials', badgeText: 'MISSING', badgeClass: 'badge-warn' }
        ]
      },
      {
        tag: 'CONCIERGE · FOLLOW-UPS',
        fileLabel: '9 Jobs Closed · 3 steps',
        rows: [
          { label: 'Before/after photos attached to jobs', badgeText: 'OK', badgeClass: 'badge-pass' },
          { label: 'Permit fee left off Job #409 invoice', badgeText: 'CHECK PRICE', badgeClass: 'badge-warn' },
          { label: '7 customer review texts drafted', badgeText: 'DRAFTED', badgeClass: 'badge-pass' }
        ]
      },
      {
        tag: 'BACK-OFFICE · PAYROLL',
        fileLabel: '14 Timesheets · 3 steps',
        rows: [
          { label: 'Job codes matched to active projects', badgeText: 'OK', badgeClass: 'badge-pass' },
          { label: 'Crew B missing Friday lunch punch', badgeText: 'MISSING', badgeClass: 'badge-flag' },
          { label: 'Overtime threshold flagged (3 techs)', badgeText: 'CHECK OT', badgeClass: 'badge-warn' }
        ]
      },
      {
        tag: 'CHECKS · POLICY RENEWAL',
        fileLabel: 'Client File #772 · 3 steps',
        rows: [
          { label: 'Loss runs & dec page matched', badgeText: 'OK', badgeClass: 'badge-pass' },
          { label: 'COI holder address differs from app', badgeText: 'MISMATCH', badgeClass: 'badge-flag' },
          { label: 'Renewal summary email ready to send', badgeText: 'DRAFTED', badgeClass: 'badge-pass' }
        ]
      }
    ];

    let idx = 0;
    let paused = false;
    let timers = [];
    let settled = false;

    function clearTimers() {
      timers.forEach(t => clearTimeout(t));
      timers = [];
    }

    function isReduced() {
      return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function setRowState(rowEl, rowData, stateName) {
      const labelEl = rowEl.querySelector('.hp-row-label');
      const badgeEl = rowEl.querySelector('.hp-row-badge');
      labelEl.textContent = rowData.label;
      rowEl.classList.remove('is-pending', 'is-scanning', 'is-done');
      rowEl.classList.add(stateName);
      if (stateName === 'is-done') {
        badgeEl.className = 'badge ' + rowData.badgeClass + ' hp-row-badge';
        badgeEl.textContent = rowData.badgeText;
      } else if (stateName === 'is-scanning') {
        badgeEl.className = 'badge badge-warn hp-row-badge';
        badgeEl.textContent = 'CHECKING…';
      } else {
        badgeEl.className = 'badge badge-neutral hp-row-badge';
        badgeEl.textContent = 'QUEUED';
      }
    }

    function finishScenario(sc) {
      settled = true;
      scanBar.className = 'hp-scan-bar is-held';
      statusPill.className = 'hp-status is-held';
      statusText.textContent = 'HELD FOR APPROVAL';
      footerNote.textContent = 'Ready for your one-click sign-off.';
      approveBtn.disabled = false;
      flagBtn.disabled = false;
      approveBtn.classList.remove('is-chosen');
      flagBtn.classList.remove('is-chosen');
      rows.forEach((rowEl, rIdx) => setRowState(rowEl, sc.rows[rIdx], 'is-done'));
    }

    function scheduleAutoAdvance(delayMs) {
      clearTimers();
      if (paused) return;
      const wait = typeof delayMs === 'number' ? delayMs : (isReduced() ? 4000 : 2600);
      timers.push(setTimeout(() => {
        if (!paused) runScenario((idx + 1) % scenarios.length);
      }, wait));
    }

    function runScenario(targetIdx) {
      clearTimers();
      idx = targetIdx;
      settled = false;
      const sc = scenarios[idx];
      tagEl.textContent = sc.tag;
      fileEl.textContent = sc.fileLabel;
      stepLabel.textContent = (idx + 1) + ' of ' + scenarios.length;
      if (progressFill) {
        progressFill.style.width = (((idx + 1) / scenarios.length) * 100).toFixed(2) + '%';
      }
      approveBtn.classList.remove('is-chosen');
      flagBtn.classList.remove('is-chosen');

      if (isReduced()) {
        finishScenario(sc);
        scheduleAutoAdvance(4000);
        return;
      }

      approveBtn.disabled = true;
      flagBtn.disabled = true;
      scanBar.className = 'hp-scan-bar is-scanning';
      statusPill.className = 'hp-status is-scanning';
      statusText.textContent = 'RUNNING WORKFLOW…';
      footerNote.textContent = 'Running workflow against your rules…';

      rows.forEach((rowEl, rIdx) => setRowState(rowEl, sc.rows[rIdx], rIdx === 0 ? 'is-scanning' : 'is-pending'));

      timers.push(setTimeout(() => {
        setRowState(rows[0], sc.rows[0], 'is-done');
        setRowState(rows[1], sc.rows[1], 'is-scanning');
      }, 280));

      timers.push(setTimeout(() => {
        setRowState(rows[1], sc.rows[1], 'is-done');
        setRowState(rows[2], sc.rows[2], 'is-scanning');
      }, 740));

      timers.push(setTimeout(() => {
        setRowState(rows[2], sc.rows[2], 'is-done');
      }, 1200));

      timers.push(setTimeout(() => {
        finishScenario(sc);
        scheduleAutoAdvance(2600);
      }, 1450));
    }

    approveBtn.addEventListener('click', () => {
      if (!settled) return;
      scanBar.className = 'hp-scan-bar is-held';
      statusPill.className = 'hp-status is-approved';
      statusText.textContent = 'APPROVED · READY TO SEND';
      footerNote.textContent = 'Approved — logged and queued for delivery.';
      approveBtn.classList.add('is-chosen');
      flagBtn.classList.remove('is-chosen');
      scheduleAutoAdvance(2600);
    });

    flagBtn.addEventListener('click', () => {
      if (!settled) return;
      scanBar.className = 'hp-scan-bar is-flagged';
      statusPill.className = 'hp-status is-flagged';
      statusText.textContent = 'FLAGGED · HELD FOR FIX';
      footerNote.textContent = 'Flagged — held back until someone reviews.';
      flagBtn.classList.add('is-chosen');
      approveBtn.classList.remove('is-chosen');
      scheduleAutoAdvance(2600);
    });

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        paused = !paused;
        toggleBtn.textContent = paused ? '▶' : '⏸';
        toggleBtn.setAttribute('aria-pressed', String(paused));
        toggleBtn.setAttribute('aria-label', paused ? 'Resume auto-play' : 'Pause auto-play');
        toggleBtn.title = paused ? 'Resume auto-play' : 'Pause auto-play';
        if (paused) {
          clearTimers();
          if (!settled) finishScenario(scenarios[idx]);
        } else {
          if (settled) scheduleAutoAdvance(1200);
          else runScenario(idx);
        }
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        runScenario((idx - 1 + scenarios.length) % scenarios.length);
      });
    }

    nextBtn.addEventListener('click', () => {
      runScenario((idx + 1) % scenarios.length);
    });

    runScenario(0);
  })();

  // Viewport-clamped satin-glass tooltip controller
  const tipEl = $('ui-tooltip');
  let activeTipTarget = null;
  let pinnedTipTarget = null;

  function hideTip() {
    activeTipTarget = null;
    pinnedTipTarget = null;
    tipEl.classList.remove('open');
    tipEl.setAttribute('aria-hidden', 'true');
  }

  function showTip(target) {
    const text = target && target.dataset && target.dataset.tip;
    if (!text) return;
    activeTipTarget = target;
    tipEl.textContent = text;
    tipEl.classList.add('open');
    tipEl.setAttribute('aria-hidden', 'false');

    const rect = target.getBoundingClientRect();
    const tipRect = tipEl.getBoundingClientRect();
    const pad = 12;
    let left = rect.left + (rect.width - tipRect.width) / 2;
    left = Math.max(pad, Math.min(left, window.innerWidth - tipRect.width - pad));
    let top = rect.top - tipRect.height - 8;
    if (top < pad) {
      top = Math.min(rect.bottom + 8, window.innerHeight - tipRect.height - pad);
    }
    tipEl.style.left = Math.round(left) + 'px';
    tipEl.style.top = Math.round(top) + 'px';
  }

  document.addEventListener('mouseover', e => {
    const target = e.target.closest('[data-tip]');
    if (target) showTip(target);
  });
  document.addEventListener('mouseout', e => {
    const target = e.target.closest('[data-tip]');
    if (target && pinnedTipTarget !== target && (!e.relatedTarget || !target.contains(e.relatedTarget))) {
      hideTip();
    }
  });
  document.addEventListener('focusin', e => {
    const target = e.target.closest('[data-tip]');
    if (target) showTip(target);
  });
  document.addEventListener('focusout', e => {
    if (activeTipTarget && pinnedTipTarget !== activeTipTarget && !activeTipTarget.contains(e.relatedTarget)) hideTip();
  });
  document.addEventListener('click', e => {
    const dot = e.target.closest('.info-dot');
    if (dot) {
      e.stopPropagation();
      if (pinnedTipTarget === dot && tipEl.classList.contains('open')) {
        hideTip();
      } else {
        pinnedTipTarget = dot;
        showTip(dot);
      }
      return;
    }
    if (!e.target.closest('[data-tip]')) hideTip();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') hideTip();
  });
  window.addEventListener('scroll', hideTip, { passive: true });
  window.addEventListener('resize', hideTip, { passive: true });

  // Hero kinetic rolodex controller
  (function initHeroRolodex() {
    const slot = $('hero-rolodex');
    if (!slot) return;
    const items = [
      'quotes & bids', 'client onboarding', 'invoices', 'lead follow-ups',
      'job sheets', 'inbox triage', 'CRM cleanup', 'weekly reports',
      'dispatch notes', 'patient intake', 'timesheets', 'freight packets',
      'lease renewals', 'purchase orders', 'customer emails', 'paperwork'
    ];
    let idx = 0;
    let paused = false;
    let loopTimer = null;
    let firstTimer = null;

    const measurer = document.createElement('span');
    measurer.setAttribute('aria-hidden', 'true');
    measurer.style.cssText = 'position:fixed;left:-9999px;top:0;visibility:hidden;white-space:nowrap;pointer-events:none;';
    document.body.appendChild(measurer);

    function measureWidth(text) {
      const h1 = slot.closest('h1') || slot;
      const h1Cs = window.getComputedStyle(h1);
      const slotCs = window.getComputedStyle(slot);
      measurer.style.fontFamily = h1Cs.fontFamily;
      measurer.style.fontSize = h1Cs.fontSize;
      measurer.style.fontWeight = h1Cs.fontWeight;
      measurer.style.letterSpacing = h1Cs.letterSpacing;
      measurer.textContent = text;
      const padX = (parseFloat(slotCs.paddingLeft) || 0) + (parseFloat(slotCs.paddingRight) || 0) +
                   (parseFloat(slotCs.borderLeftWidth) || 0) + (parseFloat(slotCs.borderRightWidth) || 0);
      return Math.ceil(measurer.getBoundingClientRect().width + padX + 2);
    }

    function syncWidth(targetIdx) {
      slot.style.width = measureWidth(items[typeof targetIdx === 'number' ? targetIdx : idx]) + 'px';
    }

    function isReducedMotion() {
      return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function advanceRolodex() {
      const nextIdx = (idx + 1) % items.length;
      const current = slot.querySelector('.rolodex-item.is-active');
      slot.querySelectorAll('.rolodex-item.is-exit, .rolodex-item.is-enter').forEach(el => el.remove());

      if (isReducedMotion()) {
        idx = nextIdx;
        if (current) current.textContent = items[idx];
        syncWidth(idx);
        return;
      }

      const incoming = document.createElement('span');
      incoming.className = 'rolodex-item is-enter';
      incoming.setAttribute('aria-hidden', 'true');
      incoming.textContent = items[nextIdx];
      slot.appendChild(incoming);
      void incoming.offsetWidth;

      idx = nextIdx;
      syncWidth(idx);
      if (current) current.className = 'rolodex-item is-exit';
      incoming.className = 'rolodex-item is-active';

      setTimeout(() => {
        if (current && current.parentNode) current.remove();
      }, 560);
    }

    function resetTimers() {
      clearTimeout(firstTimer);
      clearInterval(loopTimer);
      if (isReducedMotion()) return;
      loopTimer = setInterval(() => {
        if (!paused) advanceRolodex();
      }, 2000);
    }

    syncWidth(0);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => syncWidth(idx));
    }
    window.addEventListener('resize', () => syncWidth(idx), { passive: true });

    if (!isReducedMotion()) {
      firstTimer = setTimeout(() => {
        if (!paused) advanceRolodex();
        resetTimers();
      }, 1400);
    }

    slot.addEventListener('mouseenter', () => { paused = true; });
    slot.addEventListener('mouseleave', () => { paused = false; });
    slot.addEventListener('focusin', () => { paused = true; });
    slot.addEventListener('focusout', () => { paused = false; });
    slot.addEventListener('click', () => {
      advanceRolodex();
      resetTimers();
    });
    slot.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        advanceRolodex();
        resetTimers();
      }
    });
  })();

  loadPreset('trades');
})();
