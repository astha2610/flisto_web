const fs = require("fs");
const path = require("path");

const componentsDir = path.join(__dirname, "components");
const sections = {
  header: fs.readFileSync(path.join(componentsDir, "header.html"), "utf8"),
  hero: fs.readFileSync(path.join(componentsDir, "hero.html"), "utf8"),
  howItWorks: fs.readFileSync(
    path.join(componentsDir, "how-it-works.html"),
    "utf8"
  ),
  features: fs.readFileSync(path.join(componentsDir, "features.html"), "utf8"),
  analyticsDeepDive: fs.readFileSync(
    path.join(componentsDir, "analytics-deep-dive.html"),
    "utf8"
  ),
  shareSection: fs.readFileSync(
    path.join(componentsDir, "share-section.html"),
    "utf8"
  ),
  screenshots: fs.readFileSync(
    path.join(componentsDir, "screenshots.html"),
    "utf8"
  ),
  referrals: fs.readFileSync(
    path.join(componentsDir, "referrals.html"),
    "utf8"
  ),
  cta: fs.readFileSync(path.join(componentsDir, "cta.html"), "utf8"),
  footer: fs.readFileSync(path.join(componentsDir, "footer.html"), "utf8"),
};

const metaBlock = `    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Flisto – Restaurant Bill Scanner &amp; Food Diary App | India</title>
    <meta
      name="description"
      content="Flisto is a food diary app for India: scan restaurant bills with AI, rate the dishes you loved, track dining spend in ₹, organise places into collections and share picks with friends. Free on iPhone and Android."
    />
    <link rel="canonical" href="https://www.flisto.in/" />
    <meta name="robots" content="index, follow" />
    <meta name="theme-color" content="#f57c00" />
    <meta name="apple-itunes-app" content="app-id=6758983499" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://www.flisto.in/" />
    <meta property="og:title" content="Flisto – Restaurant Bill Scanner &amp; Food Diary App" />
    <meta
      property="og:description"
      content="Scan restaurant bills, remember the dishes you loved, track spend in ₹ and share your favourite places with friends."
    />
    <meta property="og:image" content="https://www.flisto.in/images/og/flisto-og.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Flisto app icon" />
    <meta property="og:site_name" content="Flisto" />
    <meta property="og:locale" content="en_IN" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Flisto – Restaurant Bill Scanner &amp; Food Diary App" />
    <meta
      name="twitter:description"
      content="Scan bills, remember dishes, track spend in ₹, and share your favorite spots."
    />
    <meta name="twitter:image" content="https://www.flisto.in/images/og/flisto-og.png" />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" type="image/png" sizes="32x32" href="/icons/favicon-32.png" />
    <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "MobileApplication",
            "name": "Flisto",
            "url": "https://www.flisto.in/",
            "description": "Food diary app for India: scan restaurant bills with AI, rate dishes, track dining spend and share places with friends.",
            "applicationCategory": "LifestyleApplication",
            "operatingSystem": "iOS, Android",
            "image": "https://www.flisto.in/icons/app_icon.png",
            "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
            "installUrl": [
              "https://apps.apple.com/in/app/flisto/id6758983499",
              "https://play.google.com/store/apps/details?id=com.foodmemory.app"
            ]
          },
          {
            "@type": "Organization",
            "name": "Flisto",
            "url": "https://www.flisto.in/",
            "logo": "https://www.flisto.in/icons/app_icon.png",
            "email": "flistoapp@gmail.com",
            "sameAs": [
              "https://apps.apple.com/in/app/flisto/id6758983499",
              "https://play.google.com/store/apps/details?id=com.foodmemory.app"
            ]
          },
          {
            "@type": "WebSite",
            "name": "Flisto",
            "url": "https://www.flisto.in/"
          }
        ]
      }
    </script>`;

const html = `<!DOCTYPE html>
<html lang="en">
  <head>
${metaBlock}
    <link rel="stylesheet" href="css/styles.css" />
  </head>
  <body>
${sections.header}

    <main>
${sections.hero}

${sections.howItWorks}

${sections.features}

${sections.analyticsDeepDive}

${sections.shareSection}

${sections.screenshots}

${sections.referrals}

${sections.cta}
    </main>

${sections.footer}

    <script src="js/script.js"></script>
  </body>
</html>`;

fs.writeFileSync(path.join(__dirname, "index.html"), html, "utf8");
console.log("✅ Built index.html from components!");
