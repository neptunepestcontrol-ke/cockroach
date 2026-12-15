// EDIT HERE: phone, WhatsApp and pricing. Used by both pages.
window.NEPTUNE = {
  phone: "+254716505064", phoneDisplay: "0716 505 064", whatsapp: "254716505064",
  adsId: "AW-18401233087",
callLabel: "3yx3CLvh8MwdEL-RssZE",
quoteLabel: "aOFcCL2J98wdEL-RssZE",
ga4Id: "G-3WPHWHP41P",
  thanksPage: "thanks.html",       // page opened after the form is sent. Set to "" to turn it off
  otherPage: "https://neptunepestcontrol-ke.github.io/bedbugs/",                   // optional: paste the live address of the other service page to show a link to it
  discount: 0.10,                  // 10% offer. Set to 0 to remove it.
  maxBedrooms: 6,                  // above this, we ask the visitor to message for a quote
  pricing: {
    cockroach: { base: 3000, extra: 1500 },  // KSh for 1 bedroom, then KSh per extra bedroom
    bedbug:    { base: 3000, extra: 1500 }
  }
};
