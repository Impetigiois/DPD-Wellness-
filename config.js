/* =====================================================================
   AGENCY CONFIGURATION: edit this file only. No other code changes needed.
   After editing, commit to GitHub. Officers get the update the next time
   they open the app while online.
   NOTE: everything in this file is visible to anyone who can open the site.
   Do not put personal phone numbers or names here. Peer support contacts are
   kept in the encrypted roster.enc.json instead.
   ===================================================================== */
window.APP_CONFIG = {
  agencyName: "Denver Police Department",
  /* Still a placeholder: until you change it, "Send to Wellness Email" is
     switched off so no entry goes to an address nobody owns. */
  wellnessEmail: "wellness@agencydomain.org",

  /* Buttons on the Home tab. icon: calendar, camera, heart or people.
     Both open the sign-in page for those systems in the phone's browser. */
  quickLinks: [
    { name: "TeleStaff", detail: "Schedules and shift information", url: "https://dpdtelestaff.denvergov.org/login", icon: "calendar" },
    { name: "Axon", detail: "Evidence search", url: "https://evidence.usa.axon.com/axon/evidence-search", icon: "camera" },
    { name: "Wellness site", detail: "DPDWeb resources (city login)", url: "https://denvercity.sharepoint.com/sites/dpd/Pages/Wellness.aspx", icon: "heart" },
    { name: "Peer support site", detail: "Brochure and roster (city login)", url: "https://denvercity.sharepoint.com/sites/dpd/SitePages/Peer%20Support.aspx", icon: "people" }
  ],

  /* Peer support numbers, department services and the in-memoriam note are NOT
     stored here. They live in roster.enc.json, encrypted with the agency
     passcode. Use lock-tool.html (kept on your computer) to update it. */

  /* Numbers and websites checked against public listings, December 2026.
     CONFIRM the badges against your agency's contract before launch. */
  counseling: [
    { name: "Nicoletti-Flater Associates", detail: "Police and public safety psychologists. Call and choose option 1 for counseling. Denver Police materials describe counseling here as free and confidential for officers and family.",
      phone: "303-989-1617", website: "https://nicolettiflater.com/",
      badges: ["100% Confidential", "Free for Officers & Immediate Family"] },
    { name: "Code-4 Counseling", detail: "Counseling for emergency responders and families.",
      phone: "303-351-2445", website: "https://www.code4counseling.com/",
      badges: ["100% Confidential", "Free for Officers & Immediate Family"] }
  ],
  confidentialityNote: "Confidentiality has legal limits, such as an imminent risk of harm or mandatory reporting. Ask your clinician to explain them at the first visit.",

  crisisLines: [
    { name: "988 Suicide & Crisis Lifeline", detail: "24/7 call or text", phone: "988", sms: "988" },
    { name: "COPLINE", detail: "24/7, answered by trained retired officers. For officers and families.", phone: "1-800-267-5463" }
  ],

  /* SAMPLE EVENTS. date = YYYY-MM-DD, start/end = 24h HH:MM (local time). */
  events: [
    { id: "peer-coffee-2026-12", title: "Monthly Peer Coffee", date: "2026-12-10", start: "07:00", end: "08:30", location: "TBD Coffee Shop", description: "Drop in before or after shift. No agenda." },
    { id: "family-night-2026-12", title: "Family Holiday Gathering", date: "2026-12-19", start: "16:00", end: "19:00", location: "Community Room", description: "Officers and families welcome." },
    { id: "challenge-2027-01", title: "January Fitness Challenge Kickoff", date: "2027-01-04", start: "06:00", end: "07:00", location: "Department Gym", description: "Baseline test and team sign-ups." },
    { id: "5k-2027-04", title: "5K Charity Run", date: "2027-04-17", start: "09:00", end: "11:00", location: "City Park", description: "Run or walk. Counts toward wellness credit." },
    { id: "bbq-2027-06", title: "Family BBQ", date: "2027-06-12", start: "12:00", end: "15:00", location: "Park Pavilion", description: "Food provided. Bring lawn games." }
  ]
};
