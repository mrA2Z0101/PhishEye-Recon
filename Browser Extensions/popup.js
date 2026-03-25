const scanBtn = document.getElementById("scanBtn");
const useTabBtn = document.getElementById("useTabBtn");
const clearBtn = document.getElementById("clearBtn");
const toggleIntelBtn = document.getElementById("toggleIntelBtn");
const intelPanel = document.getElementById("intelPanel");

const settingsBtn = document.getElementById("settingsBtn");
const settingsPanel = document.getElementById("settingsPanel");
const socModeToggle = document.getElementById("socModeToggle");
const vtApiKeyInput = document.getElementById("vtApiKey");
const urlscanApiKeyInput = document.getElementById("urlscanApiKey");
const urlscanVisibilitySelect = document.getElementById("urlscanVisibility");
const saveSettingsBtn = document.getElementById("saveSettingsBtn");
const closeSettingsBtn = document.getElementById("closeSettingsBtn");
const appShell = document.getElementById("appShell");

const socPanel = document.getElementById("socPanel");
const socSummary = document.getElementById("socSummary");
const socContext = document.getElementById("socContext");
const vtStatus = document.getElementById("vtStatus");
const urlscanStatus = document.getElementById("urlscanStatus");
const urlscanScreenshotImage = document.getElementById("urlscanScreenshotImage");
const urlscanScreenshotPlaceholder = document.getElementById("urlscanScreenshotPlaceholder");

const domainInput = document.getElementById("domainInput");
const emptyState = document.getElementById("emptyState");
const resultWrap = document.getElementById("resultWrap");

const riskBadge = document.getElementById("riskBadge");
const riskScore = document.getElementById("riskScore");
const spacedView = document.getElementById("spacedView");
const primaryFindings = document.getElementById("primaryFindings");

const intelDomain = document.getElementById("intelDomain");
const intelAscii = document.getElementById("intelAscii");
const intelPunycode = document.getElementById("intelPunycode");
const intelPatterns = document.getElementById("intelPatterns");
const intelKeywords = document.getElementById("intelKeywords");
const intelBrands = document.getElementById("intelBrands");
const intelInputType = document.getElementById("intelInputType");
const intelOriginal = document.getElementById("intelOriginal");

const securityTipText = document.getElementById("securityTipText");
const newTipBtn = document.getElementById("newTipBtn");

let socModeEnabled = false;
let vtApiKey = "";
let urlscanApiKey = "";
let urlscanVisibility = "unlisted";

const SECURITY_TIPS = [
  "Slow down before clicking links. Scammers often try to create panic.",
  "Check the sender’s full email address, not just the name you see.",
  "Hover over links before clicking to see where they really go.",
  "If an email asks for your password, do not trust it.",
  "Be careful with unexpected attachments, even if they look important.",
  "If something feels urgent or threatening, stop and double-check first.",
  "Go to the official website yourself instead of using email links.",
  "Watch for misspelled website names like amaz0n or paypa1.",
  "Do not trust messages offering prizes, refunds, or free money out of nowhere.",
  "If a message feels off, trust your gut and verify it another way.",
  "Scammers often pretend to be banks, delivery companies, or tech support.",
  "Never share one-time passcodes or login codes from an email or text.",
  "Do not trust a message just because it uses a company logo or looks professional.",
  "If someone asks for money, gift cards, or payment fast, verify it another way first.",
  "Be extra careful with messages about missed deliveries, refunds, or account problems.",
  "A real company will not pressure you to act in the next few minutes.",
  "Check website names closely. One small letter change can mean it is fake.",
  "Text messages can be phishing too, not just emails.",
  "If you did not ask for a reset code, treat the message like a warning sign.",
  "Before downloading anything, make sure you know exactly who sent it and why.",
  "Scammers often pretend to help fix a problem they created in the message.",
  "When unsure, contact the company using the phone number or website you already know is real.",
  "Do not click links in messages that say your account was locked unless you verify it first.",
  "A message can look official and still be fake.",
  "If a stranger sends a link, do not open it just because they sound friendly.",
  "Be cautious when a message asks you to keep something secret or private.",
  "Scammers often copy the style of real companies to trick people.",
  "If a message says you were charged for something you did not buy, do not panic click.",
  "Do not trust pop-ups that say your device is infected and tell you to call a number.",
  "Always pause before entering personal information on a website you reached from a message.",
  "If a message creates fear, urgency, or excitement, that is often part of the trick.",
  "When something feels rushed, slow down and verify before taking action.",
  "Do not trust links that use URL shorteners unless you know where they lead.",
  "If an email greeting is very generic like 'Dear user', be cautious.",
  "Unexpected messages from coworkers or friends can be fake if their account was compromised.",
  "Be careful with QR codes from unknown sources. They can lead to malicious sites.",
  "If a website asks for more information than usual, stop and question it.",
  "Scammers often reuse old email threads to make messages look real.",
  "Just because a message comes at a normal time of day does not mean it is safe.",
  "Always double-check the domain before entering login or payment details.",
  "If a link looks slightly different from what you expect, do not trust it.",
  "When in doubt, do nothing until you can confirm it is safe.",
  "Do not trust messages that say you must update your account immediately.",
  "If an email address has extra letters or numbers, it could be fake.",
  "Be cautious of messages that include links to 'secure' or 'verify' your account.",
  "A real company will not ask you to confirm personal info through a random message.",
  "If you receive a message about a purchase you didn’t make, verify it outside the message.",
  "Scammers often copy real email templates, so looks can be misleading.",
  "If a message asks you to bypass normal steps or rules, that is a red flag.",
  "Be careful when clicking links in messages from unknown phone numbers.",
  "If a website loads but looks slightly off, leave immediately.",
  "Always take a moment to think before reacting to any unexpected message."
];

const LOOKALIKE_PATTERNS = [
  { value: "rn", reason: "rn can visually mimic m", weight: 22, highRisk: true },
  { value: "vv", reason: "vv can visually mimic w", weight: 22, highRisk: true },
  { value: "cl", reason: "cl can visually mimic d", weight: 18, highRisk: true },
  { value: "ci", reason: "ci can visually mimic a", weight: 14, highRisk: false },
  { value: "li", reason: "li can visually mimic h", weight: 14, highRisk: false },
  { value: "0", reason: "0 can visually mimic o", weight: 8, highRisk: false },
  { value: "1", reason: "1 can visually mimic l or i", weight: 8, highRisk: false },
  { value: "3", reason: "3 can visually mimic e", weight: 6, highRisk: false },
  { value: "5", reason: "5 can visually mimic s", weight: 6, highRisk: false },
  { value: "7", reason: "7 can visually mimic t", weight: 6, highRisk: false }
];

const SUSPICIOUS_WORDS = [
  "security",
  "secure",
  "login",
  "verify",
  "account",
  "support",
  "update",
  "password",
  "billing",
  "auth",
  "signin",
  "confirm",
  "recover",
  "reset",
  "helpdesk",
  "unlock",
  "invoice",
  "payment",
  "alert",
  "portal"
];

const SUSPICIOUS_TLDS = [
  "xyz",
  "top",
  "ru",
  "tk",
  "ml",
  "ga",
  "cf",
  "gq",
  "zip",
  "click",
  "country",
  "work",
  "support"
];

const BRAND_RULES = [
  { brand: "microsoft", legitDomains: ["microsoft.com", "live.com", "outlook.com", "office.com", "office365.com"] },
  { brand: "google", legitDomains: ["google.com", "gmail.com", "youtube.com", "googlemail.com"] },
  { brand: "apple", legitDomains: ["apple.com", "icloud.com", "me.com"] },
  { brand: "amazon", legitDomains: ["amazon.com", "amazonaws.com", "aws.amazon.com"] },
  { brand: "aws", legitDomains: ["amazonaws.com", "aws.amazon.com"] },
  { brand: "azure", legitDomains: ["azure.com", "microsoft.com"] },
  { brand: "gmail", legitDomains: ["gmail.com", "google.com", "googlemail.com"] },
  { brand: "outlook", legitDomains: ["outlook.com", "live.com", "microsoft.com"] },
  { brand: "office365", legitDomains: ["office365.com", "office.com", "microsoft.com"] },
  { brand: "onedrive", legitDomains: ["onedrive.com", "microsoft.com"] },
  { brand: "icloud", legitDomains: ["icloud.com", "apple.com", "me.com"] },
  { brand: "dropbox", legitDomains: ["dropbox.com"] },
  { brand: "slack", legitDomains: ["slack.com"] },
  { brand: "zoom", legitDomains: ["zoom.us", "zoom.com"] },
  { brand: "notion", legitDomains: ["notion.so", "notion.site"] },
  { brand: "airtable", legitDomains: ["airtable.com"] },
  { brand: "figma", legitDomains: ["figma.com"] },
  { brand: "adobe", legitDomains: ["adobe.com"] },
  { brand: "canva", legitDomains: ["canva.com"] },
  { brand: "github", legitDomains: ["github.com"] },
  { brand: "gitlab", legitDomains: ["gitlab.com"] },
  { brand: "bitbucket", legitDomains: ["bitbucket.org"] },
  { brand: "atlassian", legitDomains: ["atlassian.com"] },
  { brand: "trello", legitDomains: ["trello.com"] },
  { brand: "asana", legitDomains: ["asana.com"] },
  { brand: "clickup", legitDomains: ["clickup.com"] },
  { brand: "salesforce", legitDomains: ["salesforce.com"] },
  { brand: "hubspot", legitDomains: ["hubspot.com"] },
  { brand: "shopify", legitDomains: ["shopify.com", "myshopify.com"] },
  { brand: "stripe", legitDomains: ["stripe.com"] },
  { brand: "square", legitDomains: ["squareup.com", "square.com"] },
  { brand: "paypal", legitDomains: ["paypal.com", "paypalobjects.com"] },
  { brand: "venmo", legitDomains: ["venmo.com"] },
  { brand: "cashapp", legitDomains: ["cash.app"] },
  { brand: "wise", legitDomains: ["wise.com"] },
  { brand: "revolut", legitDomains: ["revolut.com"] },
  { brand: "chime", legitDomains: ["chime.com"] },
  { brand: "zoho", legitDomains: ["zoho.com"] },
  { brand: "sap", legitDomains: ["sap.com"] },
  { brand: "oracle", legitDomains: ["oracle.com"] },
  { brand: "ibm", legitDomains: ["ibm.com"] },
  { brand: "dell", legitDomains: ["dell.com"] },
  { brand: "hp", legitDomains: ["hp.com"] },
  { brand: "lenovo", legitDomains: ["lenovo.com"] },
  { brand: "intel", legitDomains: ["intel.com"] },
  { brand: "amd", legitDomains: ["amd.com"] },
  { brand: "nvidia", legitDomains: ["nvidia.com"] },
  { brand: "cisco", legitDomains: ["cisco.com"] },
  { brand: "vmware", legitDomains: ["vmware.com"] },
  { brand: "cloudflare", legitDomains: ["cloudflare.com"] },
  { brand: "digitalocean", legitDomains: ["digitalocean.com"] },
  { brand: "heroku", legitDomains: ["heroku.com"] },
  { brand: "vercel", legitDomains: ["vercel.com"] },

  { brand: "bankofamerica", legitDomains: ["bankofamerica.com"] },
  { brand: "chase", legitDomains: ["chase.com"] },
  { brand: "wellsfargo", legitDomains: ["wellsfargo.com"] },
  { brand: "citibank", legitDomains: ["citibank.com", "citi.com"] },
  { brand: "capitalone", legitDomains: ["capitalone.com"] },
  { brand: "usbank", legitDomains: ["usbank.com"] },
  { brand: "pnc", legitDomains: ["pnc.com"] },
  { brand: "tdbank", legitDomains: ["td.com", "tdbank.com"] },
  { brand: "hsbc", legitDomains: ["hsbc.com"] },
  { brand: "barclays", legitDomains: ["barclays.com"] },
  { brand: "santander", legitDomains: ["santander.com"] },
  { brand: "ally", legitDomains: ["ally.com"] },
  { brand: "sofi", legitDomains: ["sofi.com"] },
  { brand: "americanexpress", legitDomains: ["americanexpress.com", "amex.com"] },
  { brand: "amex", legitDomains: ["amex.com", "americanexpress.com"] },
  { brand: "visa", legitDomains: ["visa.com"] },
  { brand: "mastercard", legitDomains: ["mastercard.com"] },
  { brand: "discover", legitDomains: ["discover.com"] },
  { brand: "coinbase", legitDomains: ["coinbase.com"] },
  { brand: "binance", legitDomains: ["binance.com"] },
  { brand: "kraken", legitDomains: ["kraken.com"] },
  { brand: "robinhood", legitDomains: ["robinhood.com"] },
  { brand: "fidelity", legitDomains: ["fidelity.com"] },
  { brand: "vanguard", legitDomains: ["vanguard.com"] },
  { brand: "etrade", legitDomains: ["etrade.com"] },
  { brand: "schwab", legitDomains: ["schwab.com"] },
  { brand: "zelle", legitDomains: ["zellepay.com", "zelle.com"] },

  { brand: "facebook", legitDomains: ["facebook.com", "fb.com"] },
  { brand: "instagram", legitDomains: ["instagram.com"] },
  { brand: "whatsapp", legitDomains: ["whatsapp.com"] },
  { brand: "messenger", legitDomains: ["messenger.com", "facebook.com"] },
  { brand: "snapchat", legitDomains: ["snapchat.com"] },
  { brand: "tiktok", legitDomains: ["tiktok.com"] },
  { brand: "twitter", legitDomains: ["twitter.com", "x.com"] },
  { brand: "linkedin", legitDomains: ["linkedin.com"] },
  { brand: "reddit", legitDomains: ["reddit.com"] },
  { brand: "discord", legitDomains: ["discord.com", "discord.gg"] },
  { brand: "telegram", legitDomains: ["telegram.org", "t.me"] },
  { brand: "signal", legitDomains: ["signal.org"] },
  { brand: "skype", legitDomains: ["skype.com"] },
  { brand: "teams", legitDomains: ["teams.microsoft.com", "microsoft.com"] },

  { brand: "ebay", legitDomains: ["ebay.com"] },
  { brand: "walmart", legitDomains: ["walmart.com"] },
  { brand: "target", legitDomains: ["target.com"] },
  { brand: "bestbuy", legitDomains: ["bestbuy.com"] },
  { brand: "costco", legitDomains: ["costco.com"] },
  { brand: "alibaba", legitDomains: ["alibaba.com"] },
  { brand: "aliexpress", legitDomains: ["aliexpress.com"] },
  { brand: "etsy", legitDomains: ["etsy.com"] },
  { brand: "newegg", legitDomains: ["newegg.com"] },
  { brand: "wayfair", legitDomains: ["wayfair.com"] },
  { brand: "overstock", legitDomains: ["overstock.com"] },
  { brand: "nike", legitDomains: ["nike.com"] },
  { brand: "adidas", legitDomains: ["adidas.com"] },
  { brand: "puma", legitDomains: ["puma.com"] },
  { brand: "zara", legitDomains: ["zara.com"] },
  { brand: "hm", legitDomains: ["hm.com"] },
  { brand: "shein", legitDomains: ["shein.com"] },
  { brand: "gap", legitDomains: ["gap.com"] },
  { brand: "uniqlo", legitDomains: ["uniqlo.com"] },

  { brand: "steam", legitDomains: ["steampowered.com", "steamcommunity.com"] },
  { brand: "epicgames", legitDomains: ["epicgames.com"] },
  { brand: "riotgames", legitDomains: ["riotgames.com"] },
  { brand: "blizzard", legitDomains: ["blizzard.com"] },
  { brand: "activision", legitDomains: ["activision.com"] },
  { brand: "ubisoft", legitDomains: ["ubisoft.com"] },
  { brand: "ea", legitDomains: ["ea.com"] },
  { brand: "playstation", legitDomains: ["playstation.com"] },
  { brand: "xbox", legitDomains: ["xbox.com"] },
  { brand: "nintendo", legitDomains: ["nintendo.com"] },
  { brand: "rockstar", legitDomains: ["rockstargames.com"] },
  { brand: "bethesda", legitDomains: ["bethesda.net", "bethesda.com"] },
  { brand: "roblox", legitDomains: ["roblox.com"] },
  { brand: "minecraft", legitDomains: ["minecraft.net"] },

  { brand: "netflix", legitDomains: ["netflix.com"] },
  { brand: "hulu", legitDomains: ["hulu.com"] },
  { brand: "disney", legitDomains: ["disney.com", "disneyplus.com"] },
  { brand: "disneyplus", legitDomains: ["disneyplus.com"] },
  { brand: "hbomax", legitDomains: ["max.com", "hbomax.com"] },
  { brand: "primevideo", legitDomains: ["primevideo.com", "amazon.com"] },
  { brand: "spotify", legitDomains: ["spotify.com"] },
  { brand: "soundcloud", legitDomains: ["soundcloud.com"] },
  { brand: "applemusic", legitDomains: ["music.apple.com", "apple.com"] },
  { brand: "youtube", legitDomains: ["youtube.com", "youtu.be"] },
  { brand: "youtubetv", legitDomains: ["tv.youtube.com", "youtube.com"] },
  { brand: "peacock", legitDomains: ["peacocktv.com"] },
  { brand: "paramount", legitDomains: ["paramountplus.com", "paramount.com"] },

  { brand: "fedex", legitDomains: ["fedex.com"] },
  { brand: "ups", legitDomains: ["ups.com"] },
  { brand: "usps", legitDomains: ["usps.com"] },
  { brand: "dhl", legitDomains: ["dhl.com"] },
  { brand: "ubereats", legitDomains: ["ubereats.com", "uber.com"] },
  { brand: "doordash", legitDomains: ["doordash.com"] },
  { brand: "grubhub", legitDomains: ["grubhub.com"] },
  { brand: "instacart", legitDomains: ["instacart.com"] },

  { brand: "expedia", legitDomains: ["expedia.com"] },
  { brand: "booking", legitDomains: ["booking.com"] },
  { brand: "bookingcom", legitDomains: ["booking.com"] },
  { brand: "airbnb", legitDomains: ["airbnb.com"] },
  { brand: "kayak", legitDomains: ["kayak.com"] },
  { brand: "priceline", legitDomains: ["priceline.com"] },
  { brand: "tripadvisor", legitDomains: ["tripadvisor.com"] },
  { brand: "delta", legitDomains: ["delta.com"] },
  { brand: "united", legitDomains: ["united.com"] },
  { brand: "americanairlines", legitDomains: ["aa.com", "americanairlines.com"] },
  { brand: "southwest", legitDomains: ["southwest.com"] },

  { brand: "irs", legitDomains: ["irs.gov"] },
  { brand: "ssa", legitDomains: ["ssa.gov"] },
  { brand: "medicare", legitDomains: ["medicare.gov"] },
  { brand: "medicaid", legitDomains: ["medicaid.gov"] },
  { brand: "gov", legitDomains: [".gov"] },
  { brand: "usa", legitDomains: ["usa.gov"] },
  { brand: "hmrc", legitDomains: ["gov.uk", "hmrc.gov.uk"] },
  { brand: "govuk", legitDomains: ["gov.uk"] },

  { brand: "verizon", legitDomains: ["verizon.com"] },
  { brand: "att", legitDomains: ["att.com"] },
  { brand: "tmobile", legitDomains: ["t-mobile.com"] },
  { brand: "comcast", legitDomains: ["comcast.com", "xfinity.com"] },
  { brand: "xfinity", legitDomains: ["xfinity.com"] },
  { brand: "spectrum", legitDomains: ["spectrum.com"] },
  { brand: "vodafone", legitDomains: ["vodafone.com"] },

  { brand: "proton", legitDomains: ["proton.me", "protonmail.com", "protonvpn.com", "protonpass.com", "protondrive.com"] }
];

const KNOWN_BRANDS = BRAND_RULES.map(rule => rule.brand);

const CONFUSABLES = {
  "а": "a", "е": "e", "о": "o", "р": "p", "с": "c", "у": "y", "х": "x", "і": "i", "ј": "j", "ѕ": "s", "м": "m", "к": "k", "в": "b", "н": "h", "т": "t",
  "А": "a", "Е": "e", "О": "o", "Р": "p", "С": "c", "У": "y", "Х": "x", "І": "i", "Ј": "j", "Ѕ": "s", "М": "m", "К": "k", "В": "b", "Н": "h", "Т": "t",
  "ο": "o", "ρ": "p", "ν": "v", "τ": "t", "ε": "e", "ι": "i", "κ": "k", "χ": "x", "μ": "u", "α": "a", "β": "b",
  "Ο": "o", "Ρ": "p", "Ν": "v", "Τ": "t", "Ε": "e", "Ι": "i", "Κ": "k", "Χ": "x", "Μ": "u", "Α": "a", "Β": "b"
};

init();

scanBtn.addEventListener("click", runScan);
clearBtn.addEventListener("click", clearUI);
toggleIntelBtn.addEventListener("click", toggleIntel);
settingsBtn.addEventListener("click", () => settingsPanel.classList.toggle("hidden"));
closeSettingsBtn.addEventListener("click", () => settingsPanel.classList.add("hidden"));
saveSettingsBtn.addEventListener("click", saveSettings);

if (newTipBtn) {
  newTipBtn.addEventListener("click", loadRandomSecurityTip);
}

domainInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    runScan();
  }
});

useTabBtn.addEventListener("click", async () => {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab || !tab.url) return;

    try {
      const parsed = new URL(tab.url);
      if (parsed.hostname) {
        domainInput.value = parsed.hostname;
      }
    } catch {}
  } catch (error) {
    console.error("Could not read current tab:", error);
  }
});

async function init() {
  const stored = await chrome.storage.local.get([
    "socModeEnabled",
    "vtApiKey",
    "urlscanApiKey",
    "urlscanVisibility"
  ]);

  socModeEnabled = Boolean(stored.socModeEnabled);
  vtApiKey = stored.vtApiKey || "";
  urlscanApiKey = stored.urlscanApiKey || "";
  urlscanVisibility = stored.urlscanVisibility || "unlisted";

  socModeToggle.checked = socModeEnabled;
  vtApiKeyInput.value = vtApiKey;
  urlscanApiKeyInput.value = urlscanApiKey;
  urlscanVisibilitySelect.value = urlscanVisibility;

  applySocModeUI();
  loadRandomSecurityTip();
}

async function saveSettings() {
  socModeEnabled = socModeToggle.checked;
  vtApiKey = vtApiKeyInput.value.trim();
  urlscanApiKey = urlscanApiKeyInput.value.trim();
  urlscanVisibility = urlscanVisibilitySelect.value;

  await chrome.storage.local.set({
    socModeEnabled,
    vtApiKey,
    urlscanApiKey,
    urlscanVisibility
  });

  applySocModeUI();
  settingsPanel.classList.add("hidden");
}

function applySocModeUI() {
  appShell.classList.toggle("soc-mode", socModeEnabled);
  socPanel.classList.toggle("hidden", !socModeEnabled);

  if (!socModeEnabled) {
    vtStatus.textContent = "SOC Mode is off.";
    socSummary.textContent = "No scan yet.";
    socContext.textContent = "Awaiting scan.";
    urlscanStatus.textContent = "SOC Mode is off.";
    showUrlscanScreenshotMessage("No remote screenshot yet.");
  } else {
    vtStatus.textContent = vtApiKey
      ? "VirusTotal enrichment ready."
      : "Add a VirusTotal API key in Settings.";

    urlscanStatus.textContent = urlscanApiKey
      ? `urlscan ready (${urlscanVisibility}).`
      : "Add a urlscan API key in Settings.";
  }
}

function loadRandomSecurityTip() {
  if (!securityTipText) return;

  const lastIndex = Number(localStorage.getItem("lastSecurityTipIndex"));
  let randomIndex = Math.floor(Math.random() * SECURITY_TIPS.length);

  if (SECURITY_TIPS.length > 1) {
    while (randomIndex === lastIndex) {
      randomIndex = Math.floor(Math.random() * SECURITY_TIPS.length);
    }
  }

  securityTipText.textContent = SECURITY_TIPS[randomIndex];
  localStorage.setItem("lastSecurityTipIndex", String(randomIndex));
}

async function runScan() {
  try {
    const originalInput = domainInput.value.trim();
    if (!originalInput) return;

    const parsed = parseInput(originalInput);
    if (!parsed.domain) {
      showInvalid("Unable to extract a valid domain from that input.");
      return;
    }

    const result = inspectDomain(parsed.domain);

    emptyState.classList.add("hidden");
    resultWrap.classList.remove("hidden");
    toggleIntelBtn.classList.remove("hidden");

    setRisk(result.score, result.level);
    spacedView.textContent = result.spaced;
    renderFindings(result.findings);

    toggleIntelBtn.textContent = "More Intel ▼";
    intelPanel.classList.add("hidden");

    intelDomain.textContent = parsed.domain;
    intelAscii.textContent = result.asciiOnly ? "Yes" : "No";
    intelPunycode.textContent = result.punycode || "-";
    intelPatterns.textContent = result.patternHits.length ? result.patternHits.join(", ") : "-";
    intelKeywords.textContent = result.keywordHits.length ? result.keywordHits.join(", ") : "-";
    intelBrands.textContent = result.brandHits.length ? result.brandHits.join(", ") : "-";
    intelInputType.textContent = parsed.inputType;
    intelOriginal.textContent = originalInput;

    if (socModeEnabled) {
      updateSocPanels(parsed.domain, result);
      await updateVirusTotal(parsed.domain);

      const urlForUrlscan =
        parsed.inputType === "URL"
          ? originalInput
          : `https://${parsed.domain}`;

      await runUrlscan(urlForUrlscan);
    }
  } catch (error) {
    console.error("Scan failed:", error);
    showInvalid("Scan failed. Check popup.js for errors.");
  }
}

function updateSocPanels(domain, result) {
  socSummary.innerHTML = `
    Risk: <strong>${escapeHtml(result.level)}</strong><br>
    Score: <strong>${escapeHtml(String(result.score))}/100</strong><br>
    Findings: <strong>${escapeHtml(String(result.findings.length))}</strong><br>
    Brand Hits: <strong>${escapeHtml(String(result.brandHits.length || 0))}</strong>
  `;

  socContext.innerHTML = `
    Domain: <span class="mono">${escapeHtml(domain)}</span><br>
    ASCII Only: <strong>${result.asciiOnly ? "Yes" : "No"}</strong><br>
    Punycode: <strong>${escapeHtml(result.punycode || "-")}</strong><br>
    Pattern Hits: <strong>${escapeHtml(result.patternHits.join(", ") || "-")}</strong>
  `;
}

async function updateVirusTotal(domain) {
  if (!socModeEnabled) {
    vtStatus.textContent = "SOC Mode is off.";
    return;
  }

  if (!vtApiKey) {
    vtStatus.textContent = "Add a VirusTotal API key in Settings.";
    return;
  }

  vtStatus.textContent = "Querying VirusTotal...";

  try {
    const response = await fetch(`https://www.virustotal.com/api/v3/domains/${encodeURIComponent(domain)}`, {
      method: "GET",
      headers: {
        "x-apikey": vtApiKey
      }
    });

    if (!response.ok) {
      vtStatus.textContent = `VirusTotal lookup failed (${response.status}).`;
      return;
    }

    const data = await response.json();
    const attrs = data?.data?.attributes || {};
    const stats = attrs.last_analysis_stats || {};

    const harmless = stats.harmless ?? 0;
    const malicious = stats.malicious ?? 0;
    const suspicious = stats.suspicious ?? 0;
    const undetected = stats.undetected ?? 0;
    const reputation = attrs.reputation ?? "N/A";
    const registrar = attrs.registrar || "Unknown";

    vtStatus.innerHTML = `
      Malicious: <strong>${escapeHtml(String(malicious))}</strong><br>
      Suspicious: <strong>${escapeHtml(String(suspicious))}</strong><br>
      Harmless: <strong>${escapeHtml(String(harmless))}</strong><br>
      Undetected: <strong>${escapeHtml(String(undetected))}</strong><br>
      Reputation: <strong>${escapeHtml(String(reputation))}</strong><br>
      Registrar: <strong>${escapeHtml(String(registrar))}</strong>
    `;
  } catch (error) {
    console.error("VirusTotal error:", error);
    vtStatus.textContent = "VirusTotal request failed.";
  }
}

function showUrlscanScreenshotMessage(message) {
  urlscanScreenshotImage.classList.add("hidden");
  urlscanScreenshotPlaceholder.classList.remove("hidden");
  urlscanScreenshotPlaceholder.textContent = message;
}

async function submitUrlscan(url) {
  const response = await fetch("https://urlscan.io/api/v1/scan/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "API-Key": urlscanApiKey
    },
    body: JSON.stringify({
      url,
      visibility: urlscanVisibility
    })
  });

  if (!response.ok) {
    throw new Error(`urlscan submit failed (${response.status})`);
  }

  return response.json();
}

async function pollUrlscanResult(uuid, maxAttempts = 15, intervalMs = 3000) {
  await sleep(12000);

  for (let i = 0; i < maxAttempts; i++) {
    const response = await fetch(`https://urlscan.io/api/v1/result/${uuid}/`, {
      headers: {
        "API-Key": urlscanApiKey
      }
    });

    if (response.status === 200) {
      return response.json();
    }

    if (response.status !== 404) {
      throw new Error(`urlscan result failed (${response.status})`);
    }

    await sleep(intervalMs);
  }

  throw new Error("urlscan result timed out");
}

function getUrlscanScreenshotUrl(uuid) {
  return `https://urlscan.io/screenshots/${uuid}.png`;
}

async function runUrlscan(url) {
  if (!urlscanApiKey) {
    urlscanStatus.textContent = "Add a urlscan API key in Settings.";
    showUrlscanScreenshotMessage("No remote screenshot yet.");
    return;
  }

  urlscanStatus.textContent = "Submitting URL to urlscan...";
  showUrlscanScreenshotMessage("Waiting for remote screenshot...");

  try {
    const submitData = await submitUrlscan(url);
    const uuid = submitData.uuid;

    urlscanStatus.innerHTML = `
      Submitted successfully.<br>
      UUID: <span class="mono">${escapeHtml(uuid)}</span><br>
      Visibility: <strong>${escapeHtml(urlscanVisibility)}</strong>
    `;

    const result = await pollUrlscanResult(uuid);
    const screenshotUrl = getUrlscanScreenshotUrl(uuid);

    urlscanScreenshotImage.src = screenshotUrl;
    urlscanScreenshotImage.classList.remove("hidden");
    urlscanScreenshotPlaceholder.classList.add("hidden");

    const pageUrl = result?.page?.url || url;
    const domain = result?.page?.domain || "-";
    const ip = result?.page?.ip || "-";
    const country = result?.page?.country || "-";

    urlscanStatus.innerHTML = `
      Scan complete.<br>
      Final URL: <span class="mono">${escapeHtml(pageUrl)}</span><br>
      Domain: <strong>${escapeHtml(domain)}</strong><br>
      IP: <strong>${escapeHtml(ip)}</strong><br>
      Country: <strong>${escapeHtml(country)}</strong>
    `;
  } catch (error) {
    console.error("urlscan error:", error);
    urlscanStatus.textContent = `urlscan failed: ${error.message}`;
    showUrlscanScreenshotMessage("Remote screenshot failed.");
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function parseInput(input) {
  const trimmed = input.trim();
  if (!trimmed) {
    return { inputType: "Unknown", domain: "" };
  }

  if (trimmed.includes("@")) {
    const parts = trimmed.split("@");
    const domain = parts[parts.length - 1]?.trim() || "";
    return {
      inputType: "Email",
      domain: cleanDomain(domain)
    };
  }

  try {
    if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
      const parsed = new URL(trimmed);
      return {
        inputType: "URL",
        domain: cleanDomain(parsed.hostname || "")
      };
    }
  } catch {
    return {
      inputType: "Text",
      domain: cleanDomain(trimmed)
    };
  }

  return {
    inputType: "Domain / Text",
    domain: cleanDomain(trimmed)
  };
}

function cleanDomain(domain) {
  return domain.replace(/^www\./i, "").replace(/\.+$/, "").trim();
}

function domainMatchesAllowed(domain, allowed) {
  const loweredDomain = domain.toLowerCase();
  const loweredAllowed = allowed.toLowerCase();

  if (loweredAllowed.startsWith(".")) {
    return loweredDomain.endsWith(loweredAllowed);
  }

  return loweredDomain === loweredAllowed || loweredDomain.endsWith("." + loweredAllowed);
}

function isApprovedBrandDomain(domain, brand) {
  const rule = BRAND_RULES.find(r => r.brand === brand);
  if (!rule) return false;
  return rule.legitDomains.some(allowed => domainMatchesAllowed(domain, allowed));
}

function normalizeDomain(domain) {
  return domain
    .toLowerCase()
    .replace(/[\.\-]/g, "")
    .replace(/rn/g, "m")
    .replace(/vv/g, "w")
    .replace(/cl/g, "d")
    .replace(/ci/g, "a")
    .replace(/0/g, "o")
    .replace(/1/g, "l")
    .replace(/3/g, "e")
    .replace(/5/g, "s")
    .replace(/7/g, "t");
}

function normalizeVisualBrandChars(text) {
  return text
    .toLowerCase()
    .replace(/[|]/g, "l")
    .replace(/1/g, "l")
    .replace(/i/g, "l");
}

function normalizeConfusables(text) {
  return [...text].map(ch => CONFUSABLES[ch] || ch).join("");
}

function detectBrands(domain) {
  const loweredDomain = domain.toLowerCase();
  const normalized = normalizeDomain(domain);
  const hits = [];

  for (const rule of BRAND_RULES) {
    const brand = rule.brand;
    if (brand.length < 2) continue;

    if (normalized.includes(brand) && !isApprovedBrandDomain(loweredDomain, brand)) {
      hits.push(brand);
    }
  }

  return dedupe(hits);
}

function detectNearBrands(label) {
  const normalizedLabel = normalizeDomain(label);
  const visualLabel = normalizeVisualBrandChars(normalizedLabel);
  const hits = [];

  for (const brand of KNOWN_BRANDS) {
    if (brand.length < 3) continue;

    const normalizedBrand = normalizeDomain(brand);
    const visualBrand = normalizeVisualBrandChars(normalizedBrand);

    const distanceNormal = levenshtein(normalizedLabel, normalizedBrand);
    const distanceVisual = levenshtein(visualLabel, visualBrand);
    const exactVisualMatch = visualLabel === visualBrand && normalizedLabel !== normalizedBrand;

    if (
      (distanceNormal === 1 && normalizedLabel !== normalizedBrand) ||
      (distanceVisual === 1 && visualLabel !== visualBrand) ||
      exactVisualMatch
    ) {
      hits.push(brand);
    }
  }

  return dedupe(hits);
}

function detectSubdomainImpersonation(domain) {
  const labels = domain.toLowerCase().split(".").filter(Boolean);
  if (labels.length < 3) return [];

  const subLabels = labels.slice(0, -2).map(label => normalizeDomain(label));
  const hits = [];

  for (const brand of KNOWN_BRANDS) {
    if (brand.length < 2) continue;
    if (subLabels.some(label => label.includes(brand)) && !isApprovedBrandDomain(domain.toLowerCase(), brand)) {
      hits.push(brand);
    }
  }

  return dedupe(hits);
}

function detectUnicodeConfusableBrands(label, fullDomain) {
  const normalizedLabel = normalizeDomain(label);
  const confusableLabel = normalizeDomain(normalizeConfusables(label));
  const hits = [];

  for (const brand of KNOWN_BRANDS) {
    if (brand.length < 3) continue;
    const normalizedBrand = normalizeDomain(brand);

    if (
      confusableLabel === normalizedBrand &&
      normalizedLabel !== normalizedBrand &&
      !isApprovedBrandDomain(fullDomain.toLowerCase(), brand)
    ) {
      hits.push(brand);
    }
  }

  return dedupe(hits);
}

function detectBrandKeywordCombo(brandHits, keywordHits) {
  return brandHits.length > 0 && keywordHits.length > 0;
}

function inspectDomain(domain) {
  const lowered = domain.toLowerCase();
  const labels = lowered.split(".").filter(Boolean);
  const tld = labels.length ? labels[labels.length - 1] : "";
  const mainLabel = labels.length >= 2 ? labels[labels.length - 2] : (labels[0] || "");

  const chars = [...domain];
  const spaced = chars.join(" ");
  const asciiOnly = chars.every((ch) => ch.charCodeAt(0) < 128);

  let score = 0;
  let punycode = "-";

  const findings = [];
  const patternHits = [];
  const keywordHits = [];

  const signals = {
    unicode: false,
    punycode: false,
    brand: false,
    nearBrand: false,
    subdomainBrand: false,
    keywords: false,
    suspiciousTld: false,
    asciiLookalike: false,
    visualConfusableBrand: false,
    unicodeConfusableBrand: false,
    typosquatting: false,
    forceHigh: false
  };

  if (lowered.includes("xn--")) {
    punycode = "Detected";
    score += 25;
    signals.punycode = true;
    findings.push("Punycode label detected.");
  }

  if (!asciiOnly) {
    score += 45;
    signals.unicode = true;
    findings.push("Non-ASCII characters detected.");
  }

  if (hasMixedScript(domain)) {
    score += 35;
    signals.unicode = true;
    findings.push("Mixed writing scripts detected.");
  }

  for (const item of LOOKALIKE_PATTERNS) {
    if (lowered.includes(item.value)) {
      score += item.weight;
      patternHits.push(item.value);
      signals.asciiLookalike = true;
      findings.push(item.reason + ".");
      if (item.highRisk) {
        score += 12;
      }
    }
  }

  for (const word of SUSPICIOUS_WORDS) {
    if (lowered.includes(word)) {
      score += 10;
      keywordHits.push(word);
    }
  }

  if (keywordHits.length) {
    signals.keywords = true;
    findings.push(`Suspicious keyword(s): ${keywordHits.join(", ")}.`);
  }

  const directBrandHits = detectBrands(domain);
  const nearBrandHitsRaw = detectNearBrands(mainLabel).filter(
    brand => !isApprovedBrandDomain(domain.toLowerCase(), brand)
  );
  const subdomainBrandHits = detectSubdomainImpersonation(domain);
  const unicodeConfusableBrandHits = detectUnicodeConfusableBrands(mainLabel, domain);

  let brandHits = dedupe([
    ...directBrandHits,
    ...nearBrandHitsRaw,
    ...subdomainBrandHits,
    ...unicodeConfusableBrandHits
  ]);

  if (directBrandHits.length) {
    signals.brand = true;
    score += 25;
    findings.push(`Brand impersonation detected: ${directBrandHits.join(", ")}.`);
  }

  if (nearBrandHitsRaw.length) {
    signals.nearBrand = true;
    signals.typosquatting = true;
    score += 22;
    findings.push(`Possible typo or visual impersonation: ${nearBrandHitsRaw.join(", ")}.`);
  }

  const normalizedMain = normalizeDomain(mainLabel);
  const visualMain = normalizeVisualBrandChars(normalizedMain);

  for (const brand of KNOWN_BRANDS) {
    const brandNorm = normalizeDomain(brand);
    const brandVisual = normalizeVisualBrandChars(brandNorm);

    if (
      visualMain === brandVisual &&
      normalizedMain !== brandNorm &&
      !isApprovedBrandDomain(domain.toLowerCase(), brand)
    ) {
      signals.visualConfusableBrand = true;
      signals.typosquatting = true;
      score += 28;
      if (!brandHits.includes(brand)) brandHits.push(brand);
      findings.push(`Main label visually confuses with ${brand}.`);
    }
  }

  if (unicodeConfusableBrandHits.length) {
    signals.unicodeConfusableBrand = true;
    signals.typosquatting = true;
    score += 40;
    findings.push(`Unicode confusable impersonation detected: ${unicodeConfusableBrandHits.join(", ")}.`);
  }

  if (subdomainBrandHits.length) {
    signals.subdomainBrand = true;
    score += 30;
    findings.push(`Brand in subdomain: ${subdomainBrandHits.join(", ")}.`);
  }

  if (SUSPICIOUS_TLDS.includes(tld)) {
    score += 15;
    signals.suspiciousTld = true;
    findings.push(`Suspicious TLD detected: .${tld}`);
  }

  if (detectBrandKeywordCombo(brandHits, keywordHits)) {
    score += 25;
    findings.push("Brand + phishing keyword combination detected.");
  }

  if (
    (signals.brand || signals.nearBrand || signals.visualConfusableBrand || signals.unicodeConfusableBrand) &&
    (signals.unicode || signals.punycode)
  ) {
    score += 18;
    findings.push("Brand impersonation combined with Unicode or punycode signals.");
  }

  if (signals.subdomainBrand && signals.keywords) {
    score += 15;
    findings.push("Brand appears in subdomain with phishing-style wording.");
  }

  if (signals.asciiLookalike && (signals.brand || signals.nearBrand || signals.visualConfusableBrand)) {
    score += 12;
    findings.push("ASCII lookalike pattern overlaps with brand impersonation.");
  }

  if (
    signals.typosquatting &&
    (
      signals.brand ||
      signals.nearBrand ||
      signals.visualConfusableBrand ||
      signals.unicodeConfusableBrand ||
      signals.subdomainBrand
    )
  ) {
    score += 30;
    signals.forceHigh = true;
    findings.push("Typosquatting combined with brand impersonation detected.");
  }

  const hyphenCount = (domain.match(/-/g) || []).length;
  if (hyphenCount >= 2) {
    score += 6;
    findings.push("Multiple hyphens detected.");
  }
  if (hyphenCount >= 3) {
    score += 8;
    findings.push("Heavy hyphen use detected.");
  }

  if (domain.length >= 28) {
    score += 8;
    findings.push("Unusually long domain detected.");
  }

  if (!/^[\p{L}\p{N}.-]+$/u.test(domain)) {
    score += 10;
    findings.push("Unusual characters detected in domain.");
  }

  if (looksOverlyNested(labels)) {
    score += 8;
    findings.push("Many domain levels detected.");
  }

  score = Math.min(score, 100);

  let level = "LOW";
  if (signals.forceHigh) {
    level = "HIGH";
    if (score < 75) score = 75;
  } else if (score >= 75) {
    level = "HIGH";
  } else if (score >= 40) {
    level = "MEDIUM";
  }

  if (!findings.length) {
    findings.push("No strong indicators detected.");
  }

  return {
    score,
    level,
    asciiOnly,
    punycode,
    spaced,
    findings: dedupe(findings),
    patternHits: dedupe(patternHits),
    keywordHits: dedupe(keywordHits),
    brandHits: dedupe(brandHits)
  };
}

function hasMixedScript(text) {
  let hasLatin = false;
  let hasCyrillic = false;
  let hasGreek = false;

  for (const ch of text) {
    const code = ch.codePointAt(0);

    if (
      (code >= 0x0041 && code <= 0x005A) ||
      (code >= 0x0061 && code <= 0x007A)
    ) {
      hasLatin = true;
    } else if (code >= 0x0400 && code <= 0x04FF) {
      hasCyrillic = true;
    } else if (code >= 0x0370 && code <= 0x03FF) {
      hasGreek = true;
    }
  }

  return [hasLatin, hasCyrillic, hasGreek].filter(Boolean).length >= 2;
}

function looksOverlyNested(labels) {
  return labels.length >= 4;
}

function levenshtein(a, b) {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const dp = Array.from({ length: rows }, () => Array(cols).fill(0));

  for (let i = 0; i < rows; i++) dp[i][0] = i;
  for (let j = 0; j < cols; j++) dp[0][j] = j;

  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }

  return dp[a.length][b.length];
}

function dedupe(arr) {
  return [...new Set(arr)];
}

function setRisk(score, level) {
  riskScore.textContent = `${score} / 100`;
  riskBadge.textContent = level;

  riskBadge.classList.remove("risk-low", "risk-medium", "risk-high");

  if (level === "HIGH") {
    riskBadge.classList.add("risk-high");
  } else if (level === "MEDIUM") {
    riskBadge.classList.add("risk-medium");
  } else {
    riskBadge.classList.add("risk-low");
  }
}

function renderFindings(items) {
  primaryFindings.innerHTML = "";
  for (const item of items) {
    const row = document.createElement("div");
    row.className = "finding";
    row.textContent = item;
    primaryFindings.appendChild(row);
  }
}

function toggleIntel() {
  const hidden = intelPanel.classList.contains("hidden");
  if (hidden) {
    intelPanel.classList.remove("hidden");
    toggleIntelBtn.textContent = "More Intel ▲";
  } else {
    intelPanel.classList.add("hidden");
    toggleIntelBtn.textContent = "More Intel ▼";
  }
}

function clearUI() {
  domainInput.value = "";
  emptyState.classList.remove("hidden");
  resultWrap.classList.add("hidden");
  toggleIntelBtn.classList.add("hidden");
  intelPanel.classList.add("hidden");

  riskBadge.textContent = "LOW";
  riskBadge.classList.remove("risk-medium", "risk-high");
  riskBadge.classList.add("risk-low");
  riskScore.textContent = "0 / 100";
  spacedView.textContent = "-";
  primaryFindings.innerHTML = "";

  intelDomain.textContent = "-";
  intelAscii.textContent = "-";
  intelPunycode.textContent = "-";
  intelPatterns.textContent = "-";
  intelKeywords.textContent = "-";
  intelBrands.textContent = "-";
  intelInputType.textContent = "-";
  intelOriginal.textContent = "-";

  if (socModeEnabled) {
    socSummary.textContent = "No scan yet.";
    socContext.textContent = "Awaiting scan.";
    vtStatus.textContent = vtApiKey ? "VirusTotal enrichment ready." : "Add a VirusTotal API key in Settings.";
    urlscanStatus.textContent = urlscanApiKey ? `urlscan ready (${urlscanVisibility}).` : "Add a urlscan API key in Settings.";
    showUrlscanScreenshotMessage("No remote screenshot yet.");
  }
}

function showInvalid(message) {
  emptyState.classList.add("hidden");
  resultWrap.classList.remove("hidden");
  toggleIntelBtn.classList.add("hidden");
  intelPanel.classList.add("hidden");

  setRisk(0, "LOW");
  spacedView.textContent = "-";
  renderFindings([message]);

  if (socModeEnabled) {
    socSummary.textContent = "Scan failed.";
    socContext.textContent = message;
    vtStatus.textContent = "No VirusTotal lookup performed.";
    urlscanStatus.textContent = "No urlscan lookup performed.";
    showUrlscanScreenshotMessage("No remote screenshot yet.");
  }
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}