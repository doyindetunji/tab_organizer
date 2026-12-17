/**
 * Tab categorization rules for Chrome & Edge tabGroups API.
 * Valid tabGroup colors: "grey" | "blue" | "red" | "yellow" | "green" | "pink" | "purple" | "cyan" | "orange"
 */

const CATEGORIES = [
  {
    name: "Email",
    color: "red",
    urlPatterns: [
      "mail.google.com",
      "inbox.google.com",
      "outlook.live.com",
      "outlook.office.com",
      "outlook.office365.com",
      "mail.yahoo.com",
      "mail.proton.me",
      "protonmail.com",
      "mail.zoho.com",
      "fastmail.com",
      "icloud.com/mail",
      "tutanota.com",
      "app.tuta.com",
      "hey.com",
      "gmx.com",
      "aol.com/mail",
      "mail.aol.com",
      "roundcube",
      "squirrelmail",
      "webmail."
    ],
    keywords: ["inbox", "webmail", "gmail", "outlook", "proton mail", "compose email"]
  },
  {
    name: "Chat & Meetings",
    color: "cyan",
    urlPatterns: [
      "slack.com",
      "app.slack.com",
      "discord.com",
      "discordapp.com",
      "teams.microsoft.com",
      "teams.live.com",
      "meet.google.com",
      "zoom.us",
      "web.whatsapp.com",
      "web.telegram.org",
      "messenger.com",
      "signal.org",
      "webex.com",
      "gotomeeting.com",
      "whereby.com",
      "gather.town",
      "around.co",
      "loom.com",
      "calendly.com",
      "cal.com",
      "chat.google.com"
    ],
    keywords: ["zoom meeting", "google meet", "microsoft teams", "direct messages", "video call"]
  },
  {
    name: "Documents",
    color: "blue",
    urlPatterns: [
      "docs.google.com",
      "sheets.google.com",
      "slides.google.com",
      "forms.google.com",
      "notion.so",
      "notion.site",
      "coda.io",
      "confluence.",
      "atlassian.net/wiki",
      "word.office.com",
      "excel.office.com",
      "powerpoint.office.com",
      "office.com/launch",
      "onedrive.live.com",
      "sharepoint.com",
      "paper.dropbox.com",
      "evernote.com",
      "quip.com",
      "hackmd.io",
      "overleaf.com",
      "scribd.com",
      "docsend.com",
      "smallpdf.com",
      "ilovepdf.com",
      "docusign.com",
      "hellosign.com",
      "pandadoc.com",
      "craft.do",
      "slite.com",
      "gitbook.io"
    ],
    pathExtensions: [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx", ".txt", ".md", ".csv"],
    keywords: ["google docs", "google sheets", "google slides", "spreadsheet", "presentation", "document", "wiki"]
  },
  {
    name: "AI & Assistants",
    color: "cyan",
    urlPatterns: [
      "chatgpt.com",
      "chat.openai.com",
      "platform.openai.com",
      "claude.ai",
      "console.anthropic.com",
      "gemini.google.com",
      "aistudio.google.com",
      "perplexity.ai",
      "huggingface.co",
      "poe.com",
      "copilot.microsoft.com",
      "grok.com",
      "x.ai",
      "chat.deepseek.com",
      "deepseek.com",
      "chat.mistral.ai",
      "midjourney.com",
      "runwayml.com",
      "elevenlabs.io",
      "character.ai",
      "phind.com",
      "you.com",
      "notebooklm.google.com",
      "v0.dev",
      "bolt.new",
      "lovable.dev",
      "replit.com/agent"
    ],
    keywords: ["chatgpt", "claude", "gemini", "llm", "prompt", "ai assistant"]
  },
  {
    name: "Development",
    color: "purple",
    urlPatterns: [
      "github.com",
      "gist.github.com",
      "gitlab.com",
      "bitbucket.org",
      "stackoverflow.com",
      "stackexchange.com",
      "serverfault.com",
      "superuser.com",
      "developer.mozilla.org",
      "npmjs.com",
      "pypi.org",
      "crates.io",
      "pkg.go.dev",
      "packagist.org",
      "rubygems.org",
      "nuget.org",
      "hub.docker.com",
      "vercel.com",
      "netlify.com",
      "railway.app",
      "render.com",
      "heroku.com",
      "fly.io",
      "supabase.com",
      "firebase.google.com",
      "console.cloud.google.com",
      "console.aws.amazon.com",
      "portal.azure.com",
      "dash.cloudflare.com",
      "codepen.io",
      "codesandbox.io",
      "stackblitz.com",
      "jsfiddle.net",
      "replit.com",
      "leetcode.com",
      "hackerrank.com",
      "codewars.com",
      "exercism.org",
      "postman.com",
      "swagger.io",
      "dev.to",
      "hashnode.com",
      "news.ycombinator.com",
      "lobste.rs",
      "sentry.io",
      "datadoghq.com",
      "grafana.",
      "localhost",
      "127.0.0.1",
      "0.0.0.0",
      "[::1]"
    ],
    keywords: [
      "pull request",
      "commit",
      "repository",
      "stack overflow",
      "api reference",
      "developer docs",
      "swagger",
      "graphql",
      "debugger"
    ]
  },
  {
    name: "Design & Creative",
    color: "pink",
    urlPatterns: [
      "figma.com",
      "canva.com",
      "miro.com",
      "dribbble.com",
      "behance.net",
      "adobe.com",
      "color.adobe.com",
      "coolors.co",
      "unsplash.com",
      "pexels.com",
      "pixabay.com",
      "shutterstock.com",
      "fontawesome.com",
      "heroicons.com",
      "lucide.dev",
      "fonts.google.com",
      "framer.com",
      "webflow.com",
      "spline.design",
      "sketch.com",
      "invisionapp.com",
      "excalidraw.com",
      "draw.io",
      "app.diagrams.net",
      "photopea.com",
      "remove.bg"
    ],
    keywords: ["figma", "wireframe", "prototype", "color palette", "svg icon", "ui design"]
  },
  {
    name: "Work & Tasks",
    color: "blue",
    urlPatterns: [
      "atlassian.net/jira",
      "jira.",
      "linear.app",
      "asana.com",
      "trello.com",
      "monday.com",
      "clickup.com",
      "airtable.com",
      "todoist.com",
      "ticktick.com",
      "basecamp.com",
      "shortcut.com",
      "height.app",
      "calendar.google.com",
      "salesforce.com",
      "hubspot.com",
      "zendesk.com",
      "intercom.com",
      "freshdesk.com",
      "workday.com",
      "bamboohr.com",
      "gusto.com",
      "rippling.com",
      "deel.com",
      "toggl.com",
      "clockify.me"
    ],
    keywords: ["kanban", "sprint", "roadmap", "crm", "calendar", "timesheet", "ticket"]
  },
  {
    name: "Socials",
    color: "pink",
    urlPatterns: [
      "x.com",
      "twitter.com",
      "facebook.com",
      "fb.com",
      "instagram.com",
      "linkedin.com",
      "reddit.com",
      "old.reddit.com",
      "tiktok.com",
      "threads.net",
      "bsky.app",
      "mastodon.",
      "pinterest.com",
      "tumblr.com",
      "snapchat.com",
      "quora.com",
      "vk.com",
      "weibo.com",
      "nextdoor.com",
      "clubhouse.com"
    ],
    keywords: ["reddit", "linkedin", "instagram", "followers", "timeline"]
  },
  {
    name: "Music & Audio",
    color: "green",
    urlPatterns: [
      "open.spotify.com",
      "spotify.com",
      "music.youtube.com",
      "music.apple.com",
      "soundcloud.com",
      "bandcamp.com",
      "tidal.com",
      "deezer.com",
      "pandora.com",
      "music.amazon.com",
      "audible.com",
      "podcasts.apple.com",
      "pocketcasts.com",
      "overcast.fm",
      "mixcloud.com",
      "last.fm",
      "genius.com"
    ],
    keywords: ["playlist", "podcast", "album", "lyrics", "spotify", "soundcloud"]
  },
  {
    name: "Video & Streaming",
    color: "red",
    urlPatterns: [
      "youtube.com",
      "youtu.be",
      "netflix.com",
      "twitch.tv",
      "disneyplus.com",
      "hulu.com",
      "primevideo.com",
      "amazon.com/gp/video",
      "max.com",
      "hbomax.com",
      "tv.apple.com",
      "peacocktv.com",
      "paramountplus.com",
      "crunchyroll.com",
      "vimeo.com",
      "dailymotion.com",
      "nebula.tv",
      "plex.tv",
      "kick.com",
      "rumble.com",
      "ted.com"
    ],
    keywords: ["watch video", "livestream", "episode", "season", "trailer", "youtube"]
  },
  {
    name: "News & Reading",
    color: "orange",
    urlPatterns: [
      "nytimes.com",
      "bbc.com",
      "bbc.co.uk",
      "cnn.com",
      "reuters.com",
      "apnews.com",
      "theguardian.com",
      "washingtonpost.com",
      "wsj.com",
      "bloomberg.com",
      "ft.com",
      "economist.com",
      "forbes.com",
      "businessinsider.com",
      "cnbc.com",
      "techcrunch.com",
      "theverge.com",
      "arstechnica.com",
      "wired.com",
      "engadget.com",
      "9to5mac.com",
      "9to5google.com",
      "macrumors.com",
      "substack.com",
      "medium.com",
      "getpocket.com",
      "feedly.com",
      "flipboard.com",
      "npr.org",
      "aljazeera.com",
      "axios.com",
      "politico.com",
      "theatlantic.com",
      "newyorker.com",
      "goodreads.com"
    ],
    keywords: ["breaking news", "article", "newsletter", "editorial", "opinion", "journal"]
  },
  {
    name: "Shopping",
    color: "yellow",
    urlPatterns: [
      "amazon.com",
      "amazon.co.uk",
      "amazon.de",
      "amazon.ca",
      "amazon.fr",
      "amazon.es",
      "amazon.it",
      "amazon.co.jp",
      "ebay.com",
      "etsy.com",
      "walmart.com",
      "target.com",
      "bestbuy.com",
      "costco.com",
      "homedepot.com",
      "lowes.com",
      "ikea.com",
      "aliexpress.com",
      "temu.com",
      "shein.com",
      "newegg.com",
      "bhphotovideo.com",
      "microcenter.com",
      "nike.com",
      "adidas.com",
      "zara.com",
      "hm.com",
      "uniqlo.com",
      "asos.com",
      "wayfair.com",
      "chewy.com",
      "sephora.com",
      "ulta.com",
      "shopify.com",
      "mercadolibre.com",
      "allegro.pl",
      "zalando."
    ],
    keywords: ["add to cart", "checkout", "shopping cart", "wishlist", "order summary", "buy now"]
  },
  {
    name: "Finance & Banking",
    color: "green",
    urlPatterns: [
      "paypal.com",
      "stripe.com",
      "dashboard.stripe.com",
      "wise.com",
      "revolut.com",
      "chase.com",
      "bankofamerica.com",
      "wellsfargo.com",
      "citi.com",
      "capitalone.com",
      "americanexpress.com",
      "discover.com",
      "fidelity.com",
      "vanguard.com",
      "schwab.com",
      "robinhood.com",
      "etrade.com",
      "interactivebrokers.com",
      "coinbase.com",
      "binance.com",
      "kraken.com",
      "coingecko.com",
      "coinmarketcap.com",
      "tradingview.com",
      "finance.yahoo.com",
      "marketwatch.com",
      "investing.com",
      "quickbooks.intuit.com",
      "xero.com",
      "waveapps.com",
      "ynab.com",
      "monarchmoney.com",
      "creditkarma.com",
      "venmo.com",
      "cash.app"
    ],
    keywords: ["bank", "checking", "savings", "portfolio", "stock", "crypto", "invoice", "tax return"]
  },
  {
    name: "Learning & Research",
    color: "blue",
    urlPatterns: [
      "wikipedia.org",
      "wikimedia.org",
      "wiktionary.org",
      "scholar.google.com",
      "arxiv.org",
      "researchgate.net",
      "semanticscholar.org",
      "pubmed.ncbi.nlm.nih.gov",
      "jstor.org",
      "sciencedirect.com",
      "nature.com",
      "ieee.org",
      "acm.org",
      "coursera.org",
      "udemy.com",
      "edx.org",
      "khanacademy.org",
      "duolingo.com",
      "codecademy.com",
      "freecodecamp.org",
      "brilliant.org",
      "skillshare.com",
      "pluralsight.com",
      "frontendmasters.com",
      "egghead.io",
      "quizlet.com",
      "ankiweb.net",
      "wolframalpha.com",
      "archive.org"
    ],
    keywords: ["course", "tutorial", "lecture", "research paper", "syllabus", "study", "encyclopedia"]
  },
  {
    name: "Travel & Maps",
    color: "cyan",
    urlPatterns: [
      "maps.google.com",
      "google.com/maps",
      "maps.apple.com",
      "waze.com",
      "openstreetmap.org",
      "airbnb.com",
      "booking.com",
      "expedia.com",
      "hotels.com",
      "vrbo.com",
      "hostelworld.com",
      "skyscanner.",
      "kayak.com",
      "google.com/travel",
      "google.com/flights",
      "tripadvisor.com",
      "rome2rio.com",
      "flightradar24.com",
      "flightaware.com",
      "uber.com",
      "lyft.com",
      "seatguru.com",
      "lonelyplanet.com"
    ],
    keywords: ["directions", "flight", "hotel", "itinerary", "boarding pass", "car rental"]
  },
  {
    name: "Gaming",
    color: "purple",
    urlPatterns: [
      "store.steampowered.com",
      "steampowered.com",
      "steamcommunity.com",
      "epicgames.com",
      "gog.com",
      "itch.io",
      "roblox.com",
      "minecraft.net",
      "chess.com",
      "lichess.org",
      "boardgamearena.com",
      "ign.com",
      "gamespot.com",
      "kotaku.com",
      "polygon.com",
      "pcgamer.com",
      "nexusmods.com",
      "curseforge.com",
      "modrinth.com",
      "protondb.com",
      "hltb.com",
      "howlongtobeat.com",
      "speedrun.com",
      "op.gg",
      "wowhead.com",
      "fandom.com",
      "playstation.com",
      "xbox.com",
      "nintendo.com"
    ],
    keywords: ["walkthrough", "steam", "esports", "patch notes", "leaderboard", "playthrough"]
  },
  {
    name: "Health & Fitness",
    color: "green",
    urlPatterns: [
      "myfitnesspal.com",
      "strava.com",
      "garmin.com",
      "fitbit.com",
      "onepeloton.com",
      "webmd.com",
      "mayoclinic.org",
      "healthline.com",
      "medlineplus.gov",
      "nih.gov",
      "who.int",
      "cdc.gov",
      "headspace.com",
      "calm.com",
      "cronometer.com"
    ],
    keywords: ["workout", "nutrition", "calories", "symptoms", "medical", "fitness"]
  },
  {
    name: "Food & Dining",
    color: "orange",
    urlPatterns: [
      "doordash.com",
      "ubereats.com",
      "grubhub.com",
      "deliveroo.",
      "just-eat.",
      "instacart.com",
      "yelp.com",
      "opentable.com",
      "resy.com",
      "allrecipes.com",
      "seriouseats.com",
      "cooking.nytimes.com",
      "bonappetit.com",
      "foodnetwork.com",
      "epicurious.com",
      "tasty.co",
      "budgetbytes.com"
    ],
    keywords: ["recipe", "ingredients", "restaurant", "delivery", "menu", "nutrition facts"]
  },
  {
    name: "Cloud & Storage",
    color: "blue",
    urlPatterns: [
      "drive.google.com",
      "dropbox.com",
      "box.com",
      "mega.nz",
      "icloud.com/iclouddrive",
      "pcloud.com",
      "wetransfer.com",
      "photos.google.com",
      "icloud.com/photos",
      "flickr.com",
      "imgur.com"
    ],
    keywords: ["cloud storage", "shared folder", "my drive", "file transfer"]
  },
  {
    name: "Utilities",
    color: "grey",
    urlPatterns: [
      "translate.google.com",
      "deepl.com",
      "speedtest.net",
      "fast.com",
      "regex101.com",
      "regexr.com",
      "jsonlint.com",
      "jwt.io",
      "crontab.guru",
      "caniuse.com",
      "virustotal.com",
      "1password.com",
      "bitwarden.com",
      "lastpass.com",
      "timeanddate.com",
      "wolframalpha.com",
      "bitly.com",
      "tinyurl.com"
    ],
    keywords: ["translate", "converter", "calculator", "speed test", "password manager"]
  },
  {
    name: "Search & Browser",
    color: "grey",
    urlPatterns: [
      "google.com/search",
      "bing.com/search",
      "duckduckgo.com",
      "search.brave.com",
      "startpage.com",
      "ecosia.org",
      "kagi.com",
      "search.yahoo.com",
      "chrome://",
      "edge://",
      "about:",
      "chromewebstore.google.com",
      "microsoftedge.microsoft.com/addons"
    ],
    keywords: ["new tab", "extensions", "settings", "bookmarks", "history", "downloads"]
  }
];

const FALLBACK_CATEGORY = {
  name: "Other",
  color: "grey"
};

function matchesUrlPattern(rawUrl, hostname, hostAndPath, pattern) {
  if (pattern.includes("://") || pattern.endsWith(":")) {
    return rawUrl.startsWith(pattern);
  }
  if (pattern.includes("/")) {
    return (
      hostAndPath === pattern ||
      hostAndPath.startsWith(`${pattern}/`) ||
      hostAndPath.startsWith(`${pattern}?`) ||
      hostAndPath.startsWith(`${pattern}#`)
    );
  }
  if (pattern.endsWith(".")) {
    return hostname.startsWith(pattern) || hostname.includes(`.${pattern}`);
  }
  if (!pattern.includes(".")) {
    return hostname === pattern || hostname.startsWith(`${pattern}.`);
  }
  return hostname === pattern || hostname.endsWith(`.${pattern}`);
}

/**
 * Determine the best category { name, color } for a given browser tab.
 * @param {chrome.tabs.Tab} tab
 * @returns {{ name: string, color: chrome.tabGroups.Color }}
 */
function categorizeTab(tab) {
  const rawUrl = (tab.url || tab.pendingUrl || "").toLowerCase();
  const title = (tab.title || "").toLowerCase();

  let hostname = "";
  let pathname = "";
  try {
    const parsed = new URL(rawUrl);
    hostname = parsed.hostname.replace(/^www\./, "");
    pathname = parsed.pathname;
  } catch {
    // Non-standard URLs (e.g., chrome://, edge://, about:) fall back to raw string matching
  }

  const hostAndPath = hostname ? `${hostname}${pathname}` : rawUrl;

  // 1. Check URL / domain patterns (most specific match)
  for (const category of CATEGORIES) {
    if (category.urlPatterns) {
      for (const pattern of category.urlPatterns) {
        if (matchesUrlPattern(rawUrl, hostname, hostAndPath, pattern)) {
          return { name: category.name, color: category.color };
        }
      }
    }

    if (category.pathExtensions && pathname) {
      for (const ext of category.pathExtensions) {
        if (pathname.endsWith(ext)) {
          return { name: category.name, color: category.color };
        }
      }
    }
  }

  // 2. Check page title & URL keywords
  for (const category of CATEGORIES) {
    if (category.keywords) {
      for (const keyword of category.keywords) {
        if (title.includes(keyword) || hostAndPath.includes(keyword)) {
          return { name: category.name, color: category.color };
        }
      }
    }
  }

  return FALLBACK_CATEGORY;
}
