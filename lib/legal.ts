/**
 * Legal pages for MHE Gardens (mhegardens.xyz), shown at /legal/[slug].
 * Plain-English drafts written for this site. They are not legal advice and
 * should be reviewed by a New York attorney before being relied on.
 */

export type LegalBlock = { p: string } | { list: string[] }
export type LegalSection = { heading: string; blocks: LegalBlock[] }
export type LegalPage = {
  slug: "terms" | "privacy" | "disclaimer" | "affiliate"
  title: string
  summary: string
  effective: string
  sections: LegalSection[]
}

export const LEGAL_ENTITY = "Mildhigh Gardens LLC"

const EFFECTIVE = "Effective December 4, 2026"
const EMAIL = "mhegardens518@gmail.com"
const AGENT = "Ruth Dorval of Open Doors LLC"

export const FOOTER_DISCLAIMER =
  "MHE Gardens is run by " +
  LEGAL_ENTITY +
  " and shares general education only. It is not legal, tax, financial or credit advice, and we are not a real estate broker, lender, law firm or credit repair company. Real estate services are provided by our partner agent, " +
  AGENT +
  ", a separate licensed business, and some links on this site are affiliate links that may earn us a commission at no extra cost to you."

export const LEGAL_PAGES: LegalPage[] = [
  // ---------------------------------------------------------------- TERMS
  {
    slug: "terms",
    title: "Terms of Use",
    summary:
      "These are the rules for using MHE Gardens. By using the site, making an account, filling out a form or using the AI chat, you agree to them. Please read them, especially the parts about calls and texts, our partner agent, and the limits on what we are responsible for.",
    effective: EFFECTIVE,
    sections: [
      {
        heading: "1. Who we are",
        blocks: [
          {
            p:
              "MHE Gardens (mhegardens.xyz) is owned and run by " +
              LEGAL_ENTITY +
              ", a New York limited liability company based in Albany, New York. In these terms, \"we,\" \"us\" and \"our\" mean " +
              LEGAL_ENTITY +
              ". \"You\" means anyone who visits or uses the site.",
          },
          { p: "You can reach us at " + EMAIL + "." },
        ],
      },
      {
        heading: "2. Agreeing to these terms",
        blocks: [
          {
            p: "By using the site you agree to these Terms of Use, our Privacy Policy, our Disclaimers and our Affiliate & Referral Disclosure. Those pages are part of this agreement. If you do not agree, please do not use the site.",
          },
          {
            p: "You must be at least 18 years old and able to enter a binding agreement to make an account, fill out a form or buy anything through our links.",
          },
        ],
      },
      {
        heading: "3. What we do, and what we don't",
        blocks: [
          {
            p: "We teach people about buying land and homes in Upstate New York: mortgages, first-time buyer and down payment programs, county tax foreclosure auctions, tax liens and tax deeds, the Albany County Land Bank, fixing and flipping, and building credit. We also connect people who ask with a licensed real estate agent, and we offer credit education and self-help tools.",
          },
          { p: "We are not:" },
          {
            list: [
              "a real estate broker or salesperson, and we do not represent you in any purchase or sale;",
              "a mortgage lender, mortgage broker or loan servicer;",
              "a law firm, an accountant, a tax preparer or a registered financial or investment adviser;",
              "a credit repair organization or credit services business offering to fix your credit for a fee (see our Disclaimers for what our credit help is and is not);",
              "an auctioneer, a county, a land bank or any other government office.",
            ],
          },
          {
            p: "Nothing on the site creates a lawyer-client, broker-client, adviser-client or other professional relationship between you and us.",
          },
        ],
      },
      {
        heading: "4. Your account",
        blocks: [
          {
            p: "A free account unlocks member content such as auction packets, promo codes and land bank details. Sign-in is handled by Google Firebase. Please give us accurate information, keep your password private and tell us right away if you think someone else has used your account. You are responsible for what happens under your account.",
          },
          {
            p: "Member content is for your own personal use. Please don't share your login, resell member content or post it somewhere else. Promo codes and offers from other companies can change or end at any time.",
          },
          {
            p: "We may suspend or close an account that breaks these terms, is used for fraud or abuse, or has been inactive for a long time. You can delete your account at any time by emailing " +
              EMAIL +
              ".",
          },
        ],
      },
      {
        heading: "5. Forms, calls, texts and emails",
        blocks: [
          {
            p: "When you fill out our qualifier or a contact form, you give us your name, email, phone number and some details about your money and credit situation. Please only enter information about yourself, and make sure the phone number is yours.",
          },
          {
            p: "If you check the consent box on a form, you agree that " +
              LEGAL_ENTITY +
              " and our partner agent, " +
              AGENT +
              ", may contact you by phone call, text or email at the number and address you gave, about the request you made. We do not use prerecorded or artificial voice calls.",
          },
          {
            list: [
              "Giving this consent is never a condition of buying anything or using the free education.",
              "Message frequency varies. Message and data rates may apply.",
              "Reply STOP to any text to stop texts, or HELP for help. You can also tell us on a call, or email us, that you want calls to stop.",
              "We do not sell your phone number or share your text consent with other companies for their own marketing.",
            ],
          },
          {
            p: "We may also email you about your request and, if you agree, send updates and offers. Every marketing email has an unsubscribe link.",
          },
        ],
      },
      {
        heading: "6. Referrals to our partner agent",
        blocks: [
          {
            p: "If you ask us to, we will pass your contact details and the answers you gave on our form to " +
              AGENT +
              ", a licensed real estate agent. She runs her own business. She is not our employee, and we do not control her advice, fees or services.",
          },
          {
            p: "We do not receive a referral fee, commission or anything else of value from her for sending you to her or for any deal you make. Any agreement about real estate services is between you and her, and she will give you the disclosures New York requires.",
          },
          {
            p: "You never have to use our partner agent. You are free to work with any agent, lender or attorney you choose.",
          },
        ],
      },
      {
        heading: "7. Credit help",
        blocks: [
          {
            p: "Our credit help is education and do-it-yourself tools: free lessons, a free credit chat, and guides and dispute letter templates that you buy and use yourself. You decide what to send, you send it yourself, and you are responsible for making sure every statement in a letter is true.",
          },
          {
            p: "Please read the credit section of our Disclaimers before you use any of it. It explains your free rights under federal law.",
          },
        ],
      },
      {
        heading: "8. The AI chat",
        blocks: [
          {
            p: "The \"Ask a question\" chat is answered by AI models run by other companies (currently Mistral AI and NVIDIA). Answers are created by a computer, can be wrong or out of date, and are general information only. Always check important facts with the county, the program, a lender, an agent or an attorney before you act.",
          },
          {
            p: "We save the questions you ask so we can improve the site and answer follow-ups. Do not type Social Security numbers, account numbers, passwords or other sensitive details into the chat.",
          },
        ],
      },
      {
        heading: "9. Courses, ebooks and other purchases",
        blocks: [
          {
            p: "Our paid courses and communities are sold on Whop, and our ebooks, guides and templates are sold on Buy Me a Coffee and Gumroad. Those platforms take your payment, and their own terms and privacy policies apply to your purchase. We never see your full card number.",
          },
          {
            p: "Prices, what is included and the refund policy are shown on each product's page. Memberships renew automatically until you cancel through the platform. Canceling stops future charges; it does not refund past ones unless the product page or the law says otherwise.",
          },
          {
            p: "Digital products are licensed for your own personal use. You may not resell, share or republish them.",
          },
        ],
      },
      {
        heading: "10. Auction and public information",
        blocks: [
          {
            p: "Our auction calendar, land bank notes and program summaries are gathered from public county, city, land bank, agency and auctioneer websites. We are not the seller or the auctioneer, and we cannot register you, take your bids or change any sale. Dates, lists and rules change often. The official notice and terms of sale from the county or auctioneer always control. See our Disclaimers for the risks of buying at auction.",
          },
        ],
      },
      {
        heading: "11. Using the site the right way",
        blocks: [
          { p: "When you use the site, you agree not to:" },
          {
            list: [
              "break any law, or use the site to discriminate against anyone in housing;",
              "give false information, pretend to be someone else, or submit someone else's contact details;",
              "scrape, copy or download content in bulk, or use bots to access the site, except normal search engine indexing;",
              "try to break into accounts, get around paywalls or member areas, or disrupt the site;",
              "upload viruses or harmful code, or use the AI chat to create spam, abuse or illegal content;",
              "use our content or tools to mislead credit bureaus, lenders, counties or anyone else.",
            ],
          },
        ],
      },
      {
        heading: "12. Our content",
        blocks: [
          {
            p: "The text, guides, videos, graphics, templates, logos and design of the site belong to " +
              LEGAL_ENTITY +
              " or the people who licensed them to us, and are protected by copyright and trademark law. You may read and print pages for your own personal, non-commercial use. Anything else needs our written permission. Public records and government material we link to belong to their owners.",
          },
          {
            p: "If you believe something on the site infringes your copyright, email " +
              EMAIL +
              " with the work, where it appears on our site, your contact details, and a statement that you believe in good faith the use is not authorized.",
          },
        ],
      },
      {
        heading: "13. What you send us",
        blocks: [
          {
            p: "If you send us questions, comments, ideas or reviews, you let us use them to run and improve the site and our products, without paying you. We will not publish your name or personal details with them without your permission.",
          },
        ],
      },
      {
        heading: "14. Other websites and services",
        blocks: [
          {
            p: "We link to many outside sites: counties, land banks, auctioneers, government programs, lenders, AnnualCreditReport.com, credit monitoring services, payment platforms and others. We do not control them and are not responsible for their content, products, prices, privacy practices or mistakes. Using them is at your own risk and under their own terms.",
          },
        ],
      },
      {
        heading: "15. No promises about the site",
        blocks: [
          {
            p: "We work hard to keep things accurate, but the site and everything on it are provided \"as is\" and \"as available.\" To the fullest extent the law allows, we make no promises or warranties of any kind, whether stated or implied, including that the information is complete, current or correct, that the site will always work or be free of errors, or that it is fit for any particular purpose.",
          },
        ],
      },
      {
        heading: "16. Limits on our responsibility",
        blocks: [
          {
            p: "To the fullest extent the law allows, " +
              LEGAL_ENTITY +
              " and its members, employees and partners are not responsible for any indirect, incidental, special or consequential losses, or for lost profits, lost deposits, lost property, credit damage or lost data, that come from using or relying on the site, the AI chat, our products, outside websites or any auction, purchase, loan or credit decision you make.",
          },
          {
            p: "If we are found responsible for something anyway, the most we will owe you in total is the greater of what you paid us in the 12 months before the claim, or $100.",
          },
          {
            p: "Some laws do not allow these limits, so some of them may not apply to you. Nothing here limits rights you have that cannot be waived by law.",
          },
        ],
      },
      {
        heading: "17. If you cause a claim",
        blocks: [
          {
            p: "If someone brings a claim against us because you broke these terms or the law, or misused the site, you agree to cover our reasonable losses and costs, including reasonable attorney's fees, to the extent the law allows.",
          },
        ],
      },
      {
        heading: "18. Governing law and where disputes are heard",
        blocks: [
          {
            p: "These terms are governed by the laws of the State of New York, without regard to its conflict of law rules, and by applicable federal law. Any lawsuit about the site or these terms must be brought in the state or federal courts located in Albany County, New York, and you and we agree to those courts' jurisdiction. Either of us may still bring an individual claim in small claims court if it qualifies.",
          },
          {
            p: "Before filing anything, please email us at " +
              EMAIL +
              " and give us 30 days to try to fix the problem.",
          },
        ],
      },
      {
        heading: "19. Changes and ending use",
        blocks: [
          {
            p: "We may update these terms. When we do, we will change the effective date at the top of this page, and for big changes we may also post a notice or email account holders. If you keep using the site after a change, you accept the new terms.",
          },
          {
            p: "We may change, pause or stop any part of the site at any time. Sections that by their nature should continue, such as ownership, disclaimers, limits on responsibility and governing law, still apply after you stop using the site.",
          },
        ],
      },
      {
        heading: "20. Other legal terms",
        blocks: [
          {
            p: "If any part of these terms is found unenforceable, the rest still applies. If we don't enforce a term right away, we have not given up the right to enforce it later. You may not transfer your rights under these terms; we may transfer ours as part of a sale or reorganization of our business. These terms, together with the pages they mention, are the whole agreement between you and us about the site.",
          },
        ],
      },
      {
        heading: "21. Contact us",
        blocks: [
          { p: LEGAL_ENTITY + ", Albany, New York. Email: " + EMAIL + "." },
        ],
      },
    ],
  },

  // -------------------------------------------------------------- PRIVACY
  {
    slug: "privacy",
    title: "Privacy Policy",
    summary:
      "This page explains what information MHE Gardens collects, why we collect it, who we share it with, how we protect it, and how you can see, change or delete it. Short version: we use your information to answer you and run the site, we share it only with the services that help us do that (and with our partner agent if you ask), and we do not sell it.",
    effective: EFFECTIVE,
    sections: [
      {
        heading: "Who this policy covers",
        blocks: [
          {
            p: "This policy covers mhegardens.xyz and the forms, accounts, emails, calls, texts and AI chat connected to it, all run by " +
              LEGAL_ENTITY +
              " in Albany, New York. It does not cover outside sites we link to, such as Whop, Buy Me a Coffee, Gumroad, IdentityIQ, counties or auctioneers. They have their own policies.",
          },
        ],
      },
      {
        heading: "What you give us",
        blocks: [
          {
            list: [
              "Qualifier and contact forms: your name, email, phone number, the area you're interested in, whether you want to buy or sell, your timeline, and general answers about your money and credit (for example a rough credit score range, savings range, or whether you have collections). We ask for ranges, not account numbers.",
              "Your text and call consent choices, and the date and page where you gave them.",
              "Account sign-up: your email, your name if you give it, and sign-in details. Passwords are handled by Google Firebase; we never see them.",
              "AI chat: the questions you type and the answers you receive.",
              "Emails, texts and calls with us, and anything you choose to share during a free credit chat or consultation.",
              "Purchases: when you buy on Whop, Buy Me a Coffee or Gumroad, the platform may share your name, email and what you bought with us. Card details stay with the platform.",
            ],
          },
          {
            p: "Please do not put Social Security numbers, full account numbers, passwords or full credit reports into our forms or the AI chat. If you work with us on credit dispute letters and something sensitive is truly needed, we will tell you exactly what and how to send it more safely.",
          },
        ],
      },
      {
        heading: "What we collect automatically",
        blocks: [
          {
            list: [
              "Analytics: we use Vercel Web Analytics to count page views and see which pages are useful. It records things like the page, the site you came from, your browser and device type, and your general country or region.",
              "Server logs: our hosting provider keeps basic technical logs, such as IP address, time and the page requested, to keep the site running and secure.",
              "Sign-in storage: when you log in, Firebase keeps a sign-in token in your browser so you stay logged in.",
            ],
          },
        ],
      },
      {
        heading: "Why we use it",
        blocks: [
          {
            list: [
              "to answer your questions and send you the guides, results or next steps you asked for;",
              "to call, text or email you about your request, if you agreed;",
              "to connect you with our partner agent, only when you ask us to;",
              "to set up and run your account and unlock member content;",
              "to answer AI chat questions and improve the answers over time;",
              "to send updates and offers, if you agreed (you can unsubscribe any time);",
              "to understand how the site is used and make it better;",
              "to keep the site safe, stop fraud and spam, and follow the law.",
            ],
          },
          { p: "We do not use your information to make automated decisions that have legal or similarly significant effects on you." },
        ],
      },
      {
        heading: "Who we share it with",
        blocks: [
          {
            p: "We share personal information only with these kinds of recipients, and only as much as they need:",
          },
          {
            list: [
              "Website hosting and analytics: Vercel, which runs the site and provides page view analytics.",
              "Sign-in: Google Firebase Authentication, which manages accounts and passwords.",
              "Database: Supabase, which stores form answers, account details and saved chat questions.",
              "Email: Resend, which delivers our emails to you and to us.",
              "Scheduling: Cal.com, if you book a call or consultation.",
              "AI providers: Mistral AI and NVIDIA receive the text of your chat questions so their models can answer. Don't include personal details in your questions.",
              "Sales platforms: Whop, Buy Me a Coffee and Gumroad, when you buy from us there.",
              "Our partner agent: " + AGENT + " receives your name, contact details and form answers, only when you ask to be connected with her. After that, her own privacy practices apply.",
              "Legal and safety: government agencies, courts or others when the law requires it, or when needed to protect rights, safety or property, or to investigate fraud.",
              "Business changes: a buyer or successor if our business is sold, merged or reorganized, under this policy.",
            ],
          },
          {
            p: "We do not sell your personal information, and we do not share it with data brokers or with other companies for their own advertising.",
          },
        ],
      },
      {
        heading: "Cookies and similar tools",
        blocks: [
          {
            p: "We use only the browser storage we need to run the site: to keep you signed in and remember simple settings. Our analytics are designed to count visits without cross-site tracking cookies. Outside sites we link to, and embedded content such as videos or booking widgets, may set their own cookies under their own policies.",
          },
          {
            p: "You can block or clear cookies and site data in your browser settings. If you do, you may need to sign in again and some features may not work.",
          },
        ],
      },
      {
        heading: "How long we keep it",
        blocks: [
          {
            p: "We keep form answers and contact history for as long as we are helping you and for up to three years after our last contact, unless you ask us to delete them sooner. We keep account information until you delete your account. We keep saved AI chat questions for up to two years. We may keep some records longer when the law requires it, for example records of consent to calls and texts, purchase records, or records needed to resolve a dispute.",
          },
        ],
      },
      {
        heading: "How we protect it",
        blocks: [
          {
            p: "New York's SHIELD Act requires businesses to use reasonable safeguards for private information. We use administrative, technical and physical safeguards that fit a business our size, including encrypted connections (HTTPS), well-known providers with their own security programs, access limited to people who need it, strong passwords and two-factor sign-in on our own accounts, and deleting data we no longer need.",
          },
          {
            p: "No system is perfectly secure. If a breach affects your private information, we will notify you, and the New York authorities the law names, as required by New York law, without unreasonable delay.",
          },
        ],
      },
      {
        heading: "Your choices and rights",
        blocks: [
          {
            list: [
              "Emails: click unsubscribe in any marketing email.",
              "Texts: reply STOP to any text. Calls: tell us on the call or email us.",
              "See, fix or delete your information: email " + EMAIL + " and tell us what you want. We may need to confirm it's you. We aim to respond within 30 days.",
              "Delete your account: email us from the address on the account and we will delete it and the member data tied to it.",
              "Information we already sent to our partner agent at your request: we will tell her about your request, but you may also need to contact her directly.",
            ],
          },
          {
            p: "Depending on where you live, you may have more privacy rights under your state's law. Email us and we will honor them as the law requires. We will not treat you differently for using your privacy rights.",
          },
        ],
      },
      {
        heading: "Children",
        blocks: [
          {
            p: "MHE Gardens is meant for adults. It is not directed to children under 13, and we do not knowingly collect personal information from children under 13. Accounts, forms and purchases are for people 18 and older. If you believe a child has given us information, email " +
              EMAIL +
              " and we will delete it.",
          },
        ],
      },
      {
        heading: "Where your information is kept",
        blocks: [
          {
            p: "We are based in the United States, and our service providers mainly store and process information in the United States. Some providers may process data in other countries under their own safeguards.",
          },
        ],
      },
      {
        heading: "Changes to this policy",
        blocks: [
          {
            p: "If we change this policy, we will update the effective date at the top. If a change is significant, such as sharing your information in a new way, we will post a notice on the site or email account holders before it takes effect.",
          },
        ],
      },
      {
        heading: "Contact us",
        blocks: [
          {
            p: "Questions or requests about your privacy: " + EMAIL + ". " + LEGAL_ENTITY + ", Albany, New York.",
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------------- DISCLAIMER
  {
    slug: "disclaimer",
    title: "Disclaimers",
    summary:
      "MHE Gardens teaches. It does not give legal, tax, financial, investment or credit advice, and it does not act as your agent, lender, lawyer or credit repair company. Buying land, homes and auction property carries real risk, results are never guaranteed, and you should check every important fact with the official source or a licensed professional before you act.",
    effective: EFFECTIVE,
    sections: [
      {
        heading: "Education only",
        blocks: [
          {
            p: "Everything on MHE Gardens, including articles, videos, courses, ebooks, templates, emails, calls, community posts and AI chat answers, is general education. It is not legal, tax, accounting, financial, investment, lending or credit advice, and it is not advice about your particular situation.",
          },
          {
            p: "Laws, program rules, interest rates, county procedures and auction terms change, and they differ from county to county. Before you make a decision, talk with a licensed professional who knows your situation, such as a New York real estate attorney, a licensed lender, an accountant or a licensed real estate agent.",
          },
        ],
      },
      {
        heading: "What we are not",
        blocks: [
          {
            list: [
              "We are not a licensed real estate broker or salesperson. Real estate services are provided only by our partner agent, " + AGENT + ", or by any agent you choose.",
              "We are not a lender or mortgage broker. We can explain how mortgages and down payment programs work, but only a lender or the program can tell you whether you qualify.",
              "We are not attorneys and do not do title work. We cannot tell you whether a title is clear or a deed is valid.",
              "We are not an auctioneer, a county or a land bank, and we are not connected to any government office unless we clearly say so.",
              "We are not a credit repair organization. See the credit section below.",
            ],
          },
        ],
      },
      {
        heading: "Home buying programs and mortgages",
        blocks: [
          {
            p: "We summarize first-time buyer, down payment assistance and loan programs from public sources. Funding runs out, income limits change, and each program decides who qualifies. Always confirm the current rules with the program or a participating lender. Nothing we say is a loan offer, a pre-approval or a promise that you will qualify.",
          },
        ],
      },
      {
        heading: "Credit help: what it is and your rights",
        blocks: [
          {
            p: "Our credit help is education and do-it-yourself tools: free lessons, a free credit chat, and guides and dispute letter templates that you buy and then use yourself. We may use AI tools to help draft a letter from information you give us, but you review it, you decide whether to send it, and you send it yourself.",
          },
          { p: "Please know your rights before you pay anyone for credit help:" },
          {
            list: [
              "You have the right to dispute inaccurate or incomplete information in your credit report yourself, for free, by contacting the credit bureau directly, and also the company that reported it.",
              "No one, not you, not us and not any credit repair company, can legally have accurate, current and verifiable negative information removed from your credit report. In general, accurate negative information can be reported for up to 7 years, and some bankruptcies for up to 10 years.",
              "You can get your free credit reports from all three national bureaus at AnnualCreditReport.com, the only official site for free reports under federal law.",
              "You have rights under the federal Fair Credit Reporting Act and the Credit Repair Organizations Act, and under New York law, including the right to sue a company that violates them.",
            ],
          },
          {
            p: "We do not promise that your score will go up, that any item will be removed, or that you will be approved for a loan. Every letter you send must be truthful. Never dispute information you know is accurate, and never use a new identity or a different Social Security or taxpayer ID number to hide your credit history; that can be a crime.",
          },
          {
            p: "If we ever offer a paid service where we work on your credit for you, we will follow the federal Credit Repair Organizations Act and New York General Business Law Article 28-BB. That means a written contract, the disclosures those laws require, your right to cancel within the time the law allows, and no payment until the promised services are fully performed.",
          },
          {
            p: "Credit monitoring services we mention, such as IdentityIQ, are run by other companies. Some of those links are affiliate links (see our Affiliate & Referral Disclosure). You do not need to buy monitoring to see your reports or to dispute errors.",
          },
        ],
      },
      {
        heading: "Tax foreclosure auctions, tax liens and tax deeds",
        blocks: [
          {
            p: "Buying property at a county tax foreclosure auction, from a land bank, or through any tax lien or tax deed sale is risky. Before you register or bid, read the official notice and terms of sale from the county or auctioneer. Those terms control, not our summaries. Common risks include:",
          },
          {
            list: [
              "Property is usually sold \"as is, where is,\" with no warranties about its condition, size, boundaries, zoning, access or use.",
              "You may not be able to go inside or inspect the property before you bid.",
              "Title may not be insurable right away. Liens, back water and sewer charges, code violations, environmental problems or other claims may survive the sale, and a court action may be needed to clear title.",
              "Occupants may still be living there, and removing them may take time and legal costs.",
              "Deposits, buyer's premiums and fees are often non-refundable, and you can lose your deposit if you cannot close on time.",
              "Sales can be canceled, postponed or reversed, and former owners may have rights to redeem or challenge a sale under the rules that apply.",
              "In New York, most counties sell foreclosed property at auction rather than selling tax lien certificates. What you learn about other states may not apply here.",
            ],
          },
          {
            p: "Our auction calendar and property notes are copied from public county, land bank and auctioneer websites. They can be outdated, incomplete or wrong. Always confirm dates, lists, deposit rules and deadlines with the official source.",
          },
        ],
      },
      {
        heading: "Fix and flip and other investing",
        blocks: [
          {
            p: "Real estate investing can lose money. Repair costs run over budget, markets fall, loans cost more than expected, permits take time, and property can sit unsold. Only invest money you can afford to lose, and get your own inspections, estimates and legal and tax advice.",
          },
        ],
      },
      {
        heading: "No earnings or results guarantees",
        blocks: [
          {
            p: "We do not promise that you will make money, save money, buy property at a certain price, or get a certain credit score. Any examples of deals, savings, profits or credit results, including our own and our students', are examples only. They are not typical, and most people who buy a course or try a strategy will earn less or nothing at all. Your results depend on your money, credit, time, skills, market and luck.",
          },
          {
            p: "Testimonials are real people's own experiences and do not mean you will get the same results. If someone who gives a testimonial got something from us, like a free course, we will say so.",
          },
        ],
      },
      {
        heading: "The AI chat can be wrong",
        blocks: [
          {
            p: "The AI chat uses models from outside companies. It can misunderstand a question, mix up counties or programs, use old information or state something false with confidence. Treat every answer as a starting point, check it against the official source, and do not rely on it for legal, tax, financial or credit decisions.",
          },
        ],
      },
      {
        heading: "Other websites and products",
        blocks: [
          {
            p: "We link to counties, land banks, auctioneers, programs, lenders, credit services, course platforms and other outside sites. We do not control them and are not responsible for their information, products, services or privacy practices.",
          },
        ],
      },
      {
        heading: "Fair housing",
        blocks: [
          {
            p: "We support equal housing opportunity. We do not discriminate, and we will not help anyone discriminate, based on race, color, religion, sex, disability, familial status, national origin, or any other class protected by federal, New York State or local law, including sexual orientation, gender identity or expression, age, marital status, military status, citizenship or immigration status, and lawful source of income. Fair housing complaints can be made to HUD or the New York State Division of Human Rights.",
          },
        ],
      },
      {
        heading: "Accuracy and updates",
        blocks: [
          {
            p: "We try to keep the site accurate and current, but we cannot promise it is complete or free of mistakes, and we may change or remove content without notice. If you find an error, please email " +
              EMAIL +
              ". These disclaimers work together with our Terms of Use, including its limits on our responsibility.",
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------ AFFILIATE
  {
    slug: "affiliate",
    title: "Affiliate & Referral Disclosure",
    summary:
      "Some links on MHE Gardens are affiliate links, which means we may earn a commission if you buy through them, at no extra cost to you. We also sell our own courses and guides. We do not get paid for referring you to our partner real estate agent.",
    effective: EFFECTIVE,
    sections: [
      {
        heading: "The short version",
        blocks: [
          {
            list: [
              "Some links pay us a commission. You pay the same price either way.",
              "Some products we mention are our own, and we earn money when you buy them.",
              "We do not receive referral fees or any other payment for sending you to our partner agent.",
              "We only recommend things we believe can help, but you should always compare options.",
            ],
          },
        ],
      },
      {
        heading: "Affiliate links",
        blocks: [
          {
            p: "We take part in affiliate and referral programs. When you click certain links and sign up or buy, the company may pay " +
              LEGAL_ENTITY +
              " a commission or other reward. This includes the IdentityIQ credit monitoring link, and may include links to tools, books, services and promo codes we mention on the site, in emails, in courses or on social media.",
          },
          {
            p: "Using an affiliate link never costs you more. Sometimes it gets you a discount or trial that the company offers through our link.",
          },
          {
            p: "Where practical, we label affiliate links near the link itself, for example with \"(affiliate link)\" or \"we may earn a commission.\" This page explains our affiliate relationships in general.",
          },
        ],
      },
      {
        heading: "Our own products",
        blocks: [
          {
            p: "We sell our own products, including the Elite Tax Deed & Land Society and our AI agents course on Whop, and ebooks, credit guides and letter templates on Buy Me a Coffee and Gumroad. When we recommend these, we earn the money from the sale. Free lessons on the site may mention or link to them.",
          },
        ],
      },
      {
        heading: "Our partner real estate agent",
        blocks: [
          {
            p: "When you ask to be connected with a real estate agent, we refer you to " +
              AGENT +
              ", a licensed real estate agent who runs her own business. " +
              LEGAL_ENTITY +
              " is not a licensed real estate broker. New York law does not allow licensed agents or brokers to pay unlicensed people for real estate referrals, so we do not ask for, receive or accept referral fees, commissions, gifts or anything else of value from her for referrals or for any real estate deal.",
          },
          {
            p: "She does not pay to be featured on our site. You are free to choose any agent. If our relationship with her ever changes in a way that matters to you, we will update this page.",
          },
        ],
      },
      {
        heading: "Credit help referrals",
        blocks: [
          {
            p: "When our qualifier shows that credit is holding you back, we point you to our own free credit education and chat, and may suggest our paid guides and templates or an affiliate credit monitoring service. We earn money on the paid guides and on some of those links. You can always get your free credit reports at AnnualCreditReport.com and dispute errors yourself for free.",
          },
        ],
      },
      {
        heading: "Reviews, testimonials and sponsored content",
        blocks: [
          {
            p: "Our opinions are our own. If a company ever pays us or gives us something free to feature it, we will say so clearly in that content. If a person giving a testimonial received anything from us, such as a free product or a discount, we will disclose it.",
          },
          {
            p: "We follow the Federal Trade Commission's guides on endorsements and testimonials, which ask that money or other connections that could affect a recommendation be disclosed clearly.",
          },
        ],
      },
      {
        heading: "Questions",
        blocks: [
          {
            p: "If you want to know whether a specific link pays us, email " + EMAIL + " and we will tell you.",
          },
        ],
      },
    ],
  },
]

export function getLegalPage(slug: string) {
  return LEGAL_PAGES.find((p) => p.slug === slug)
}
