// Legal copy for the two pages the enquiry form links to: /privacy-policy and /terms.
//
// Written to be jurisdiction-neutral ("generic / international", the client's choice on 10 Dec 2026):
// it states what is collected, why, how long it is kept and what rights a visitor has, without naming a
// statute or a regulator. If SHINHO GLOBAL later confirms its registered entity and country, the two
// placeholders to fill are the governing-law clause in TERMS and the controller identity in PRIVACY —
// both are marked below.
//
// CONTACT ROUTE: the enquiry form, not an address. The client asked that the real site shows no email
// or postal address (see EnquirySection.jsx and request-samples/page.jsx), so every "contact us" here
// points at /request-samples. Do not paste enquiries@shinhoglobal.com into these pages.
//
// Copy lives here, not in the components — same rule as lib/brief.js and lib/products.js.

export const LEGAL_UPDATED = "10 December 2026";

export const LEGAL_LINKS = [
  ["Privacy Policy", "/privacy-policy"],
  ["Terms & Conditions", "/terms"],
];

export const PRIVACY = {
  title: "Privacy Policy",
  lines: ["How we handle", "your information."],
  intro:
    "This policy explains what SHINHO GLOBAL collects when you use this website or send us an enquiry, why we collect it, how long we keep it and what you can ask us to do with it. We ask for as little as possible: enough to answer your enquiry and nothing more.",
  sections: [
    {
      k: "01",
      t: "Who we are",
      // Placeholder: replace with the registered entity, company number and country once confirmed.
      b: [
        "SHINHO GLOBAL supplies decorative films, furniture foils, cast films and specialist surface materials, manufactured at partner facilities in the Republic of Korea. We are responsible for the personal information collected through this website.",
        "If you want to reach us about anything in this policy, use the enquiry form and say that your message is about privacy. It reaches the same team.",
      ],
    },
    {
      k: "02",
      t: "What we collect",
      b: [
        "When you send an enquiry or request samples we collect the details you type into the form: your name, your company, your business email address, your request, and — if you choose to give them — design codes, quantities and a specification file you attach.",
        "We also record which page the enquiry was sent from and, where a sample button carried one, the product category it was about. That is so we can answer you in context.",
        "We do not ask for payment details, and we do not collect special categories of personal information. Do not send us anything confidential or sensitive through the form.",
      ],
    },
    {
      k: "03",
      t: "Why we use it",
      b: [
        "To answer your enquiry: to reply, to send samples, to prepare a specification or a quotation, and to carry on that conversation until it is finished or you tell us to stop.",
        "To run and protect the site: to keep the form working and to prevent abuse of it, such as automated spam.",
        "We do not sell your information, we do not share it for advertising, and we do not add you to a marketing list on the strength of an enquiry.",
      ],
    },
    {
      k: "04",
      t: "Who else sees it",
      b: [
        "Enquiries are delivered to us by Web3Forms, a form-delivery service. Your submission passes through their systems and into our inbox; they process it on our behalf and do not use it for their own purposes.",
        "To answer a technical enquiry or to produce samples we may need to share the relevant details with our manufacturing partner in the Republic of Korea. That means your information can be handled outside your own country. We share only what is needed to answer you, and we expect the same standard of care from anyone who handles it.",
        "We may also disclose information where the law requires it.",
      ],
    },
    {
      k: "05",
      t: "How long we keep it",
      b: [
        "Enquiries that do not lead to a business relationship are kept for up to two years, so that we can pick up a conversation if you come back to us, and are then deleted.",
        "Where an enquiry becomes an order or an ongoing supply relationship, the correspondence is kept for as long as that relationship lasts and for the period afterwards that our records and tax obligations require.",
      ],
    },
    {
      k: "06",
      t: "Your choices",
      b: [
        "You can ask us for a copy of the information we hold about you, ask us to correct it, ask us to delete it, or ask us to stop using it. You can also withdraw your agreement to our contacting you at any time — it will not affect anything we did before you did so.",
        "To make any of these requests, send us a message through the enquiry form. We will respond within a reasonable time, and we may need to confirm who you are before acting.",
        "If you are not satisfied with how we have handled a request, you are entitled to complain to the data protection authority for the country you live in.",
      ],
    },
    {
      k: "07",
      t: "Cookies and measurement",
      b: [
        "This site does not use advertising cookies and does not track you across other websites.",
        "Your browser may store small amounts of data needed for the site itself to work. If we add analytics or any other non-essential cookie in future, we will say so here before it is switched on.",
      ],
    },
    {
      k: "08",
      t: "Security",
      b: [
        "Enquiries are sent over an encrypted connection and are held in business systems protected by access controls. No method of transmission is completely secure, so please do not use this form to send anything you would not want handled by email.",
      ],
    },
    {
      k: "09",
      t: "Changes to this policy",
      b: [
        "We update this policy when what we do with information changes. The date at the top of the page tells you when it was last revised.",
      ],
    },
  ],
};

export const TERMS = {
  title: "Terms & Conditions",
  lines: ["Terms for using", "this site."],
  intro:
    "These terms apply to this website and to any enquiry or sample request you send through it. By sending us an enquiry you accept them. They do not cover a supply agreement: anything we go on to sell you is governed by the separate terms quoted with that order.",
  sections: [
    {
      k: "01",
      t: "The site",
      b: [
        "This site describes the materials SHINHO GLOBAL supplies and the way they are produced. You may read it, print pages from it and share links to it. You may not copy our text, photography, logo or page designs for your own commercial use without our written permission.",
      ],
    },
    {
      k: "02",
      t: "What the site is not",
      b: [
        "Nothing on this site is an offer to sell, a quotation, or a guarantee that a material, finish, colour or lead time is available. Specifications, finishes and the contents of the catalogue change.",
        "Colours and textures shown on a screen are an indication only. Images and footage are used to illustrate processes and applications and are not photographs of your product or, unless we say so, of our own partner facilities. Always confirm a material against a physical sample before you specify it.",
        "Manufacturing is carried out at partner facilities in the Republic of Korea. SHINHO GLOBAL manages development, quality and international supply.",
      ],
    },
    {
      k: "03",
      t: "Sending an enquiry",
      b: [
        "Tell us the truth: give your own details, or details you are authorised to give on behalf of your company, and keep them accurate.",
        "Do not use the form to send unlawful, abusive or infringing material, to send bulk or automated messages, or to send anyone else's personal information without their knowledge.",
        "If you attach a specification, you confirm you are entitled to share it with us. We treat what you send as confidential to the extent that it is marked or obviously confidential, but please do not send trade secrets through a web form.",
        "An enquiry does not create a contract. A contract exists only once we have agreed a specification, a price and the terms of supply in writing.",
      ],
    },
    {
      k: "04",
      t: "Samples",
      b: [
        "Samples are provided to help you assess a material. They represent a production run at the time they were made; colour, gloss and texture can vary between batches within normal manufacturing tolerances.",
        "Testing a material for your own application, and confirming it meets the standards and regulations that apply to your product and your market, remains your responsibility.",
      ],
    },
    {
      k: "05",
      t: "Liability",
      b: [
        "We take care to keep this site accurate, but we do not promise it is free of errors or always available.",
        "To the extent the law allows, we are not liable for loss of profit, loss of business or any indirect loss arising from your use of this site or from reliance on information published here. Nothing in these terms limits liability that cannot lawfully be limited, including liability for death or personal injury caused by negligence, or for fraud.",
      ],
    },
    {
      k: "06",
      t: "Privacy",
      b: [
        "How we handle the information you send us is set out in our Privacy Policy, which forms part of these terms.",
      ],
    },
    {
      k: "07",
      t: "Changes and governing law",
      // Placeholder: name the governing law and courts once the registered entity is confirmed.
      b: [
        "We may change these terms. The version published here when you send an enquiry is the version that applies to it, and the date at the top of the page tells you when it was last revised.",
        "These terms, and any dispute arising from them, are governed by the law of the country in which SHINHO GLOBAL is registered, and the courts of that country have jurisdiction.",
      ],
    },
  ],
};
