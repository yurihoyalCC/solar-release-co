module.exports = ({ T, UL, PIC, BTN, ROW, V, C, TEL }) => {
  const CONTACT = { type: 'AnchorLink', pageId: 'c1dmp', anchorDataId: 'anchors-contact', anchorName: 'Contact' };
  const HOME = { target: '_self', href: '/' };
  const ZOHO_FORM = 'https://forms.zohopublic.com/solarreleaseco/form/AdditionalCaseDocumentCollection/formperma/zWlziwIrIc2gUN_KB4hJ_Fh5ullHysO0tx2hGvbTgFs';
  const legal = require('./legal.json');
  const legalPage = (key, slug, name, id, prefix) => ({ slug, name, id, title: legal[key].title, prefix, animate: false, sections: [V('navy', [T('h1', legal[key].title.toUpperCase(), { w: 80 })], { center: true, py: 80 }), V('white', legal[key].blocks.map((b) => T(b.st, b.text, { w: 80, color: b.st === 'h5' ? 'navy' : undefined })))] });
  const DISCLAIMER = 'Solar Release Co. is a consumer advocacy organization and not a law firm. Legal services are provided separately by independent, licensed attorneys through direct engagement if your case qualifies.';
  const card = (title, body, o = {}) => ({ card: o.card || 'white', els: [T('h6', title), T('p2', body)], ...o });

  const home = {
    slug: '(home)', name: 'Home', id: 'c1dmp', title: 'Home', prefix: 'hs',
    sections: [
      C('cloud', 2, [
        { row: 1, col: [1, 1], els: [
          T('h1', 'THINK YOU WERE MISLED INTO SOLAR?'),
          T('p1', 'We investigate deceptive solar sales practices and build a legal-grade fraud report reviewed by our legal partners — designed to help you pursue a resolution, including cancellation when supported by your case.'),
          T('p2', "For homeowners dealing with misleading promises, hidden fees, or systems that aren't performing as expected."),
          ROW([BTN('Start My Free Investigation', 'primary', CONTACT), BTN('Call Now (Fastest)', 'secondary', TEL)], { mb: 28 }),
          T('eyebrow', 'Free fraud investigation • Legal-grade report included • Reviewed by legal partners', { color: 'navy' }),
          T('p3', 'Structured for dispute, resolution, and potential cancellation'),
        ] },
        { row: 1, col: [2, 2], els: [PIC('hero')] },
      ]),
      C('cloud', 2, [
        { row: 1, col: [1, 1], els: [PIC('problem')] },
        { row: 1, col: [2, 2], els: [
          T('h2', "MOST HOMEOWNERS DON'T REALIZE THIS UNTIL IT'S TOO LATE"),
          UL(['You were promised savings that never actually showed up', 'The loan terms were explained one way, but written another', 'Dealer fees or costs were added without being clearly disclosed', "Your system isn't performing like you were told — and no one has a real solution"], { color: 'navy' }),
          T('p3', 'These are some of the most common signs of misleading or deceptive solar sales practices.'),
          BTN('See if your situation qualifies for a fraud investigation', 'primary', CONTACT),
          T('p3', 'If any of these sound familiar, your situation may qualify for a structured fraud investigation.', { color: 'navy' }),
        ] },
      ]),
      C('cloud', 2, [
        { row: 1, col: [1, 1], els: [
          T('h2', "WE DON'T GUESS. WE BUILD THE CASE."),
          T('h6', 'FRAUD INTERVIEW', { mb: 6 }),
          T('p2', 'Recorded, detailed, and structured to document exactly what happened during your solar sale.'),
          T('h6', 'DOCUMENT REVIEW', { mb: 6 }),
          T('p2', 'We analyze your contracts, financing, and system claims to identify inconsistencies and potential violations.'),
          T('h6', 'LEGAL-GRADE FRAUD REPORT', { mb: 6 }),
          T('p2', 'A structured report reviewed by our legal partners, designed to support disputes, resolution, and potential cancellation when justified.'),
          T('p3', 'Every step is designed to strengthen your position and create a path toward resolution.'),
          BTN('Start My Free Investigation', 'primary', CONTACT),
        ] },
        { row: 1, col: [2, 2], els: [PIC('process')] },
      ]),
      C('white', 2, [
        { row: 1, col: [1, 2], els: [T('h2', 'WHY HOMEOWNERS TURN TO SOLAR RELEASE CO. AFTER THINGS GO WRONG', { w: 80 })] },
        { row: 2, col: [1, 1], els: [T('eyebrow', 'Others', { color: 'navy' }), UL(['Push you to sign or pay before fully understanding your situation', 'Little to no real investigation into what actually happened', 'No structured documentation to support your case', 'No clear path toward resolution or escalation'], { st: 'p2' })] },
        { row: 2, col: [2, 2], els: [T('eyebrow', 'Solar Release Co.'), UL(['We build your case before recommending next steps', 'Full fraud investigation based on your actual situation', 'Structured documentation designed for disputes and escalation', 'Reviewed by legal partners to support resolution, including cancellation when justified'], { st: 'p2', color: 'navy' })] },
        { row: 3, col: [1, 2], els: [T('p3', "Most clients come to us after realizing something wasn't right — we focus on building the case that can help fix it.", { mb: 8 }), T('p2', "The difference isn't advice — it's how your case is built.", { color: 'navy' })] },
      ]),
      C('cloud', 2, [
        { row: 1, col: [1, 1], els: [
          T('h2', 'WHAT YOUR FRAUD REPORT REVEALS'),
          UL(['A clear breakdown of your contract with key clauses flagged and explained', 'Identification of potential legal violations and misleading representations', 'A financial impact analysis showing how your deal actually compares to what was promised', 'Organized supporting evidence to strengthen your case', 'Structured documentation designed for disputes, complaints, and potential resolution', 'Built to support resolution, including cancellation when justified by the findings'], { st: 'p2', color: 'navy' }),
          T('p3', 'Your report is built after a full investigation of your specific situation.'),
          BTN('Start My Free Fraud Investigation', 'primary', CONTACT),
        ] },
        { row: 1, col: [2, 2], els: [PIC('report')] },
      ]),
      C('cloud', 2, [
        { row: 1, col: [1, 1], els: [PIC('legal')] },
        { row: 1, col: [2, 2], els: [
          T('h2', 'BUILT FOR LEGAL REVIEW AND ESCALATION WHEN NEEDED'),
          T('p1', 'We are not a law firm — but we work closely with experienced independent legal partners who review fraud reports and handle escalated cases when appropriate.'),
          T('p2', 'Every report is structured to meet legal standards and support formal disputes, complaints, and potential resolution strategies. If your case qualifies, it may be escalated for further action, including options that can lead to contract cancellation when supported by the findings.'),
          UL(['Independent legal partners review qualified cases', 'Fraud reports structured for legal use and dispute support', 'Escalation available when appropriate', 'Designed to strengthen your position before legal action'], { st: 'p2', color: 'navy' }),
          BTN('Learn more about our legal partners and review process', 'secondary', { type: 'ExternalLink', url: 'https://www.whm-law.com/', target: '_blank' }),
          T('p3', 'Legal services are provided separately through independent licensed attorneys if your case qualifies.', { mb: 10 }),
          T('p3', DISCLAIMER),
        ] },
      ]),
      C('cloud', 3, [
        { row: 1, col: [1, 3], els: [
          T('h2', 'BUILT AROUND CONSUMER PROTECTION', { w: 70 }),
          T('p1', 'We follow FTC, CFPB, and Attorney General complaint standards to ensure your case meets the requirements for formal dispute and escalation.', { w: 70 }),
          T('p2', 'From the first interview to the final report, your case is structured, documented, and prepared to support resolution — including cancellation when the facts justify it.', { w: 70 }),
        ] },
        { row: 2, col: [1, 1], ...card('NATIONWIDE CASE SUPPORT', 'Helping homeowners in all 50 states build structured cases against misleading solar practices.') },
        { row: 2, col: [2, 2], ...card('BUILT FOR ESCALATION', 'Your case is documented and structured from day one to support disputes, complaints, and potential resolution.') },
        { row: 2, col: [3, 3], ...card('CLEAR PATH FORWARD', 'Know exactly where your case stands and what steps come next — no guesswork, no confusion.') },
      ], { gap: 24 }),
      V('white', [
        T('h2', 'EVERY MONTH YOU WAIT, IT GETS HARDER TO FIX', { w: 60 }),
        UL(['Your payments continue every month — whether the system is working as promised or not', 'Waiting too long can weaken your ability to dispute or challenge the agreement', 'Taking action early gives you more leverage and more options'], { w: 60, color: 'navy' }),
        T('p3', "Most homeowners don't realize their options until months later — when it's harder to fix.", { w: 60 }),
        BTN('Call Now Before Your Next Payment Hits', 'primary', TEL),
      ]),
      V('navy', [
        T('h2', 'START YOUR FREE FRAUD INVESTIGATION TODAY', { w: 70 }),
        T('p1', "Tell us what happened. We'll review your situation and outline next steps—no cost, no obligation.", { w: 60 }),
        T('eyebrow', 'Prefer to call?'),
        T('h3', '(855) 396-5090', { mb: 6 }),
        T('p3', 'Mon–Fri 9am–6pm'),
        ROW([BTN('Call Now', 'primary', TEL), BTN('Free Case Review Form', 'secondary', { type: 'ExternalLink', url: ZOHO_FORM, target: '_blank' })]),
      ], { anchor: 'Contact' }),
    ],
  };

  const hero = (photo, eyebrow, title, body, extra) => {
    const els = [T('eyebrow', eyebrow), T('h1', title, { w: 80 })];
    if (body) els.push(T('p1', body, { w: 60 }));
    if (extra) els.push(T('p3', extra));
    return V('navy', els, { photo, center: true, py: 120 });
  };
  const cta = (bg, title, body, btns) => V(bg, [T('h2', title, { w: 70 }), T('p1', body, { w: 60 }), ROW(btns)], { center: true });

  const about = {
    slug: 'about', name: 'About', id: 'pgabout', title: 'About', prefix: 'as',
    sections: [
      hero('about', 'About us', 'ABOUT SOLAR RELEASE CO.'),
      V('cloud', [T('h2', 'WHO WE ARE'), T('p1', 'We are a consumer advocacy company focused on helping homeowners identify and resolve deceptive or fraudulent solar agreements.', { w: 60 })], { center: true }),
      V('white', [T('eyebrow', 'Our purpose'), T('h2', 'OUR MISSION'), T('p1', 'To provide clarity, structure, and a real path forward for homeowners who feel misled or trapped in solar contracts.', { w: 60 }), T('p1', '"Every homeowner deserves to understand exactly what they signed—and what options they have."', { w: 60, color: 'navy' })], { center: true }),
      C('cloud', 2, [
        { row: 1, col: [1, 2], els: [T('h2', 'WHAT MAKES US DIFFERENT')] },
        { row: 2, col: [1, 1], ...card('WE INVESTIGATE BEFORE RECOMMENDING ACTION', 'No rushed decisions. We take the time to understand your situation fully.') },
        { row: 2, col: [2, 2], ...card('WE BUILD STRUCTURED, LEGAL-GRADE FRAUD REPORTS', 'Documentation that meets professional standards for review and escalation.') },
        { row: 3, col: [1, 1], ...card('WE FOCUS ON DOCUMENTATION, NOT GUESSWORK', 'Every claim is backed by evidence and thorough analysis.') },
        { row: 3, col: [2, 2], ...card('WE PREPARE CASES PROPERLY BEFORE ESCALATION', 'Structured preparation that strengthens your position from day one.') },
      ], { gap: 24 }),
      C('navy', 2, [
        { row: 1, col: [1, 2], els: [T('h2', 'OUR APPROACH'), T('p1', 'Clear boundaries. Professional standards.')] },
        { row: 2, col: [1, 1], els: [T('h6', 'WE ARE NOT A LAW FIRM', { mb: 6 }), T('p2', 'We do not practice law or provide legal representation.')] },
        { row: 2, col: [2, 2], els: [T('h6', 'WE DO NOT PROVIDE LEGAL ADVICE', { mb: 6 }), T('p2', 'Our role is investigation and documentation, not legal counsel.')] },
        { row: 3, col: [1, 1], els: [T('h6', 'WE FOCUS ON INVESTIGATION FIRST', { mb: 6 }), T('p2', 'Building a complete picture before any recommendations.')] },
        { row: 3, col: [2, 2], els: [T('h6', 'WE BUILD CASES FOR POTENTIAL ESCALATION', { mb: 6 }), T('p2', 'Structured documentation designed for legal review when appropriate.')] },
      ]),
      V('cloud', [
        T('eyebrow', 'Partnership'),
        T('h2', 'LEGAL ALIGNMENT'),
        T('p1', 'We work closely with independent legal partners who review fraud reports and handle escalated cases when appropriate.', { w: 60 }),
        UL(['Independent legal partners review qualified cases', 'Fraud reports structured for legal use', 'Escalation available when appropriate'], { w: 60, color: 'navy' }),
        T('p3', DISCLAIMER, { w: 60 }),
      ]),
      cta('white', 'OUR COMMITMENT TO YOU', 'Our goal is simple: to give homeowners clarity, structure, and a stronger position when dealing with solar contract issues.', [BTN('Start Your Free Fraud Investigation', 'primary', HOME), BTN('Call Now', 'secondary', TEL)]),
    ],
  };

  const items = (pairs, o = {}) => ({ ...o, els: pairs.flatMap(([t, b], i) => [T('h6', t, { mb: 6 }), T('p2', b, i === pairs.length - 1 ? {} : { mb: 22 })]) });
  const services = {
    slug: 'services', name: 'Services', id: 'pgservices', title: 'Services', prefix: 'vs',
    sections: [
      hero('services', 'What we do', 'OUR SERVICES', 'A structured, professional process for investigating and documenting solar contract issues.'),
      C('cloud', 2, [
        { row: 1, col: [1, 1], els: [T('eyebrow', 'Step 01'), T('h2', 'FRAUD INVESTIGATION'), T('p1', 'We begin with a comprehensive investigation to understand exactly what happened during your solar sales process.')] },
        { row: 1, col: [2, 2], ...items([['RECORDED FRAUD INTERVIEW', 'Detailed conversation to capture your complete experience.'], ['FULL CASE INTAKE', 'Systematic collection of all relevant information.'], ['TIMELINE RECONSTRUCTION', 'Building a clear chronology of events and communications.'], ['IDENTIFICATION OF MISLEADING PRACTICES', 'Documenting specific claims and representations made.']], { card: 'white' }) },
      ]),
      C('white', 2, [
        { row: 1, col: [1, 1], ...items([['CONTRACT REVIEW', 'Line-by-line analysis of your solar agreement.'], ['LOAN AND FINANCING BREAKDOWN', 'Clear explanation of terms, rates, and total costs.'], ['SYSTEM PERFORMANCE VS. PROMISES', 'Comparing actual output to sales representations.'], ['IDENTIFICATION OF INCONSISTENCIES', 'Spotting discrepancies between what was promised and delivered.']], { card: 'cloud' }) },
        { row: 1, col: [2, 2], els: [T('eyebrow', 'Step 02'), T('h2', 'DOCUMENT ANALYSIS'), T('p1', 'We thoroughly review all documentation to identify discrepancies, hidden terms, and potential violations.')] },
      ]),
      C('cloud', 2, [
        { row: 1, col: [1, 2], els: [T('eyebrow', 'Step 03'), T('h2', 'LEGAL-GRADE FRAUD REPORT'), T('p1', 'A comprehensive, professionally structured report designed for review and potential escalation.', { w: 70 })] },
        { row: 2, col: [1, 1], ...card('STRUCTURED, PROFESSIONAL REPORT', 'Clear organization and formatting for easy review.') },
        { row: 2, col: [2, 2], ...card('LEGAL VIOLATIONS IDENTIFIED', 'Specific regulations and standards that may have been breached.') },
        { row: 3, col: [1, 1], ...card('FINANCIAL IMPACT OUTLINED', 'Detailed analysis of costs, overpayments, and losses.') },
        { row: 3, col: [2, 2], ...card('SUPPORTING EVIDENCE COMPILED', 'All documentation organized and referenced.') },
        { row: 4, col: [1, 1], ...card('DESIGNED FOR DISPUTES', 'Formatted for FTC, CFPB, and Attorney General complaints.') },
        { row: 4, col: [2, 2], ...card('READY FOR LEGAL REVIEW', 'Structured to meet professional legal standards.') },
      ], { gap: 24 }),
      C('navy', 2, [
        { row: 1, col: [1, 1], els: [T('eyebrow', 'Step 04'), T('h2', 'CASE PREPARATION'), T('p1', 'Your case is organized and prepared for potential escalation, with all documentation structured for maximum effectiveness.')] },
        { row: 1, col: [2, 2], ...items([['ORGANIZED DOCUMENTATION', 'All files, contracts, and evidence properly catalogued.'], ['COMPLAINT-READY FORMATTING', 'Structured for submission to regulatory bodies.'], ['BUILT FOR ESCALATION', 'Prepared for legal partner review if needed.'], ['CLEAR CASE STRUCTURE', 'Logical presentation of facts and findings.']]) },
      ]),
      C('cloud', 3, [
        { row: 1, col: [1, 3], els: [T('eyebrow', 'When appropriate'), T('h2', 'LEGAL PARTNER ESCALATION'), T('p1', 'In some cases, your fraud report may be escalated to independent legal partners for review and potential legal action.', { w: 70 })] },
        { row: 2, col: [1, 1], ...card('CASE REVIEW', 'Independent legal partners review qualified cases.') },
        { row: 2, col: [2, 2], ...card('SEPARATE SERVICES', 'Legal services are provided independently.') },
        { row: 2, col: [3, 3], ...card('QUALIFICATION REQUIRED', 'Escalation only applies if your case qualifies.') },
        { row: 3, col: [1, 3], ...card('IMPORTANT NOTICE', 'Solar Release Co. is a consumer advocacy organization and not a law firm. We do not provide legal advice or representation. Legal services are provided separately by independent, licensed attorneys through direct engagement if your case qualifies.') },
      ], { gap: 24 }),
      cta('white', 'READY TO GET STARTED?', 'Start your free fraud investigation today. No cost. No obligation. Just clarity.', [BTN('Start Your Free Fraud Investigation', 'primary', HOME), BTN('Call Now', 'secondary', TEL)]),
    ],
  };

  const payment = {
    slug: 'payment', name: 'Payment', id: 'pgpayment', title: 'Payment', prefix: 'ps',
    sections: [
      hero('payment', 'Secure checkout', 'SECURE PAYMENT PORTAL', 'Fast, secure online payment for your Solar Release Co. case services.', 'Secure checkout • Simple payment process • Support available'),
      V('cloud', [T('h2', 'PAYMENT DETAILS'), T('p1', 'Complete your payment securely', { w: 60 }), T('p2', 'Your payment amount is based on your case tier and service level as discussed with your Case Manager.', { w: 60 }), BTN('Apply for Financing', 'primary', { type: 'ExternalLink', url: 'https://flexxbuy.com/solar-release-co/', target: '_blank' })], { center: true }),
      C('white', 3, [
        { row: 1, col: [1, 3], els: [T('h2', 'WHAT YOUR PAYMENT COVERS')] },
        { row: 2, col: [1, 1], ...card('CONSUMER ADVOCACY SERVICES', 'Dedicated support throughout your case.', { card: 'cloud' }) },
        { row: 2, col: [2, 2], ...card('FRAUD INVESTIGATION SUPPORT', 'Thorough review of your solar agreement.', { card: 'cloud' }) },
        { row: 2, col: [3, 3], ...card('DOCUMENT REVIEW AND PREPARATION', 'Professional analysis and organization.', { card: 'cloud' }) },
        { row: 3, col: [1, 1], ...card('CASE MANAGEMENT AND COORDINATION', 'Ongoing oversight of your matter.', { card: 'cloud' }) },
        { row: 3, col: [2, 2], ...card('FRAUD REPORT DEVELOPMENT', 'Structured documentation for your case.', { card: 'cloud' }) },
        { row: 3, col: [3, 3], ...card('ADMINISTRATIVE SUPPORT', 'Handling of paperwork and filings.', { card: 'cloud' }) },
      ], { gap: 24 }),
      C('cloud', 3, [
        { row: 1, col: [1, 3], els: [T('h2', 'WHAT HAPPENS AFTER PAYMENT')] },
        { row: 2, col: [1, 1], card: 'white', els: [T('eyebrow', '01'), T('h6', 'PAYMENT SUBMITTED'), T('p2', 'Your secure payment is processed and confirmed.')] },
        { row: 2, col: [2, 2], card: 'white', els: [T('eyebrow', '02'), T('h6', 'CASE FILE UPDATED'), T('p2', 'Your case file is updated and prepared for next steps.')] },
        { row: 2, col: [3, 3], card: 'white', els: [T('eyebrow', '03'), T('h6', 'CONTINUED MANAGEMENT'), T('p2', 'Our team continues your case review and coordination.')] },
        { row: 3, col: [1, 3], els: [T('p2', 'If additional documentation or next steps are needed, your Case Manager will contact you.')] },
      ], { gap: 24 }),
      V('navy', [
        T('h2', 'IMPORTANT SERVICE INFORMATION', { w: 70 }),
        T('p1', 'Please review the following important information about our services.', { w: 60 }),
        UL(['Solar Release Co. is not a law firm', 'We do not provide legal advice', 'Independent legal partners may review escalated matters', 'Fees are for administrative and investigative services', 'No guarantee of specific outcomes', 'Legal services require separate engagement'], { st: 'p2', w: 60 }),
      ]),
      C('white', 2, [
        { row: 1, col: [1, 2], els: [T('h2', 'NEED PAYMENT ASSISTANCE?'), T('p1', 'If you have questions about your payment amount, alternate payment methods, or your case status, our team is here to help.', { w: 70 })] },
        { row: 2, col: [1, 1], card: 'cloud', els: [T('h6', 'CALL SUPPORT'), BTN('(855) 396-5090', 'secondary', TEL)] },
        { row: 2, col: [2, 2], card: 'cloud', els: [T('h6', 'EMAIL CLIENT CARE'), BTN('clientcare@solarreleaseco.com', 'secondary', { type: 'EmailLink', recipient: 'clientcare@solarreleaseco.com', subject: '' })] },
        { row: 3, col: [1, 2], els: [T('p3', 'Business Hours: Monday–Friday, 9am–6pm EST')] },
      ], { gap: 24 }),
      V('cloud', [T('h2', 'COMPLETE YOUR PAYMENT SECURELY', { w: 70 }), T('p1', 'Your case matters. Make your payment quickly and securely online, or contact our team if you need assistance.', { w: 60 }), BTN('Call Support', 'primary', TEL)], { center: true }),
    ],
  };

  const portal = {
    slug: 'portal', name: 'Portal', id: 'pgportal', title: 'Portal', prefix: 'os',
    sections: [
      hero('portal', 'Secure access', 'SECURE CLIENT PORTAL', 'Access your case updates, upload documents, review next steps, and stay connected with your Solar Release Co. team.'),
      C('cloud', 2, [
        { row: 1, col: [1, 1], card: 'white', els: [T('h5', 'CLIENT LOGIN'), T('p2', 'Enter your credentials to access your case'), BTN('Client Portal', 'primary', { type: 'ExternalLink', url: 'https://solarreleaseco.zcrmportals.com/portal/SolarReleaseCo/crm/login.sas', target: '_blank' }), T('p3', "Don't have portal access yet?")] },
        { row: 1, col: [2, 2], card: 'white', els: [T('h6', 'WHAT YOU CAN DO INSIDE THE PORTAL'), UL(['View your case status', 'Upload requested documents', 'Review your fraud report progress', 'See next steps', 'Contact your team'], { st: 'p2', color: 'navy' }), T('h6', 'Secure & Encrypted', { mb: 6 }), T('p2', 'Your information is protected with industry-standard encryption.')] },
      ], { gap: 24 }),
      V('white', [T('eyebrow', 'Secure access • Encrypted portal • Case updates in one place • Easy document submission', { color: 'navy' }), T('p3', 'Important: Solar Release Co. is a consumer advocacy organization and not a law firm. Legal services, when applicable, are provided separately by independent licensed attorneys under a direct engagement agreement.', { w: 70 })], { center: true }),
    ],
  };
  return [home, about, services, payment, portal, legalPage('terms', 'terms-of-service', 'TermsOfService', 'pgterms', 'ts'), legalPage('privacy', 'privacy-policy', 'PrivacyPolicy', 'pgprivacy', 'pv'), legalPage('refund', 'refund-policy', 'RefundPolicy', 'pgrefund', 'rf'), legalPage('accessibility', 'accessibility-statement', 'AccessibilityStatement', 'pgaccess', 'ac')];
};
