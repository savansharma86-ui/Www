// Edit this file to change tournament details. Leave a value as null to show "To be announced".
window.APP_CONFIG = {
  supabaseUrl: "",      // paste from Supabase > Project Settings > API
  supabaseAnonKey: "",  // anon public key (safe for browsers; RLS protects data)
  tgNotifyUrl: "",      // Supabase Edge Function URL for tg-bot (same as webhook URL)
  tgNotifySecret: "",   // same value as WEBHOOK_SECRET (so Verify emails/codes reach Telegram)
  name: "Free Fire Community Cup",
  startISO: "2026-12-20T20:30:00+05:30",
  prizePerPlayer: "₹25,000", // per winning player (as on posters)
  prizeSquad: "₹1,00,000",   // for the winning squad
  requireTwoMonthGmail: true, // organizer's two-month Gmail rule (self-confirmation checkbox)
  teamSize: "Squad: 4 players per team",
  entryFee: "₹500",     // shown on site
  entryFeeAmount: 500,  // rupees, used in the UPI QR
  upiId: "ishitadey@fam", // UPI ID that receives the ₹500 fee (QR is generated from this)
  payeeName: "Free Fire Community Cup", // name shown in the UPI app
  slotLimit: 55,        // player registration limit (also set in supabase/schema.sql)
  prizeSplit: null,     // e.g. [{place:"1st",prize:"₹10,000"},{place:"2nd",prize:"₹6,000"}]
  rules: [
    "One entry per Free Fire UID. Duplicate UIDs are rejected.",
    "Register with your own account and your real in-game name.",
    "Match room details will be shared with registered players before the match.",
    "Organizer decisions are final."
  ],
  faq: [
    {q:"Who runs this tournament?", a:"This is a Community Tournament run by a community organizer, not an official Garena event."},
    {q:"How do I register?", a:"Tap Register Now, continue with Google, then enter your in-game name and Free Fire UID."},
    {q:"Can I change my details later?", a:"You can update your in-game name from My Registration. Your UID stays locked."},
    {q:"What are the prizes?", a:"₹25,000 for each winning player and ₹1,00,000 for the winning squad."},
    {q:"How many players can register?", a:"Registration is limited to 55 players. Once full, registration closes."},
    {q:"How do I pay the ₹500 entry fee?", a:"Tap Register Now, scan the UPI QR (or tap Pay with UPI app), pay exactly ₹500 and enter the 12-digit UTR. Then register with Google or parent + child Gmail. Your entry is confirmed only after the organizer approves the payment."}
  ]
};
