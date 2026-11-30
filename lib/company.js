// THE FOUNDER INTRODUCTION AND THE COMPANY / CONTACT DETAILS.
//
// 29 Nov mail: "We'll also add a short introduction to me and clear company/contact details. I'll send
// you the wording and a photo."
//
// ╔═══════════════════════════════════════════════════════════════════════════════════════════════════╗
// ║ EVERYTHING BELOW IS PLACEHOLDER TEXT. The client has not sent the wording, the photograph or the   ║
// ║ company details yet. It is laid out so they can see the shape of the section and react to it.      ║
// ║                                                                                                    ║
// ║ The page marks it as a placeholder on screen, driven by the `PLACEHOLDER` flag below. When the     ║
// ║ real wording arrives: replace the strings, drop the photo in public/assets/, set PLACEHOLDER to    ║
// ║ false — and the notice disappears. Nothing else changes.                                           ║
// ║                                                                                                    ║
// ║ DO NOT PUBLISH THIS AS IT STANDS. The name, title, email, phone and address are invented. Client   ║
// ║ rule 1 and 2: nothing identifying goes public until they have supplied and approved it.            ║
// ╚═══════════════════════════════════════════════════════════════════════════════════════════════════╝
export const PLACEHOLDER = true;

export const FOUNDER = {
  eyebrow: "Who you are dealing with",
  name: "[ Founder's name ]",
  role: "[ Role ] · SHINHO GLOBAL",
  // Two short paragraphs is the shape the client asked for ("a short introduction to me").
  paragraphs: [
    "[ A short introduction goes here: who you are, how long you have worked with these materials, and what brought you to set up SHINHO GLOBAL. Two or three sentences is enough — this sits next to your photograph. ]",
    "[ Then one sentence on how you work with customers: that you handle enquiries yourself, visit the partner facilities in Korea, and see a product through from the first samples to production. ]",
  ],
  // The client's photograph. Until it arrives the page draws an empty frame rather than a stock portrait
  // of somebody else — a stand-in face on an About page is a lie about a real person.
  photo: null,
  photoCaption: "[ Photograph to follow ]",
};

// "Clear company/contact details." Earlier briefs kept personal contact details off the public pages and
// made the form the only route; the 29 Nov mail supersedes that for the company's own details. Only put
// here what the client tells us to publish — and nothing that identifies a supplier or a customer.
export const CONTACT = {
  eyebrow: "Company and contact",
  company: "[ Registered company name ]",
  // THREE ROWS, AND KEEP IT THAT WAY. The first version listed registered office, company number, VAT
  // number, email, telephone and opening hours — a filing-cabinet page. A visitor here wants to know how
  // to reach a person; the registration details belong in a footer or a terms page if they are ever
  // needed at all. "Clear contact details" means easy to find, not exhaustive.
  rows: [
    ["Email", "[ The address to publish — the enquiry form delivers separately ]"],
    ["Telephone", "[ The number to publish, with country code ]"],
    ["Office", "[ Town and country ]"],
  ],
  note: "Manufacturing is carried out at partner facilities in the Republic of Korea.",
};
