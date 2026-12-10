# Vikas Gautam — Portfolio Website

A static portfolio site built with HTML5, CSS3 and vanilla JavaScript. No build step, and no frameworks or dependencies.

```
portfolio/
  index.html            All page content (SEO-friendly static HTML)
  css/style.css         All styles (mobile-first, reduced-motion support)
  js/script.js          Menu, scroll effects, project filters, contact form
  assets/
    profile.jpg         Hero photo
    profile-headshot.jpg  About photo
    og-image.jpg        Social-share preview image (1200x630)
    favicon.svg         Site icon
    resume.pdf          Downloadable resume
    projects/           Optional project screenshots (see below)
```

To preview it locally, double-click `index.html`. For the most accurate preview, run `python -m http.server` inside the folder and open http://localhost:8000.

---

## Before you publish: things to fill in

Search `index.html` for these and update them:

| What | Where |
|---|---|
| Your domain | Find and replace `https://www.example.com/` with your real URL in **index.html, robots.txt, sitemap.xml and llms.txt** |
| Phone / WhatsApp | Commented-out block marked `PHONE` in the contact section |
| Other profiles | LinkedIn and Upwork are hidden from visitors. Search engines and AI tools still see them through `<link rel="me">` tags in the `<head>`, `"sameAs"` in the JSON-LD and `llms.txt`. Add new profiles in all three places |
| AI applications details | Comments marked `AI` in the Expertise, Services, Projects and Tools sections. Replace the placeholder text with real project names, descriptions and links |
| Resume | Replace `assets/resume.pdf` with your latest version (keep the same file name) |

### Adding real project screenshots
1. Save a screenshot (about 1280×800 JPG) into `assets/projects/`. Name it after the domain, without `www.` or the extension. Examples: `everydaydose.jpg`, `beachbunnyswimwear.jpg`, `heartyhealthclinic.jpg`, `darksword-armory.jpg`.
2. Open `js/script.js` and add the name to the list: `var SHOTS = ['everydaydose', 'heartyhealthclinic'];`

Until you add a screenshot, each card shows a branded browser mock-up.

### Contact form
Out of the box, the form checks the visitor's input and then opens their email app with the inquiry already filled in for vikasgautam2507@zohomail.in. It works on any host with no setup.

To receive submissions directly instead:
- **Netlify Forms:** add `name="contact" method="POST" data-netlify="true"` to the `<form>` tag. In `js/script.js`, delete the `window.location.href = 'mailto:...'` line and add `form.submit();` in its place.
- **Formspree** (any host): create a form at formspree.io, add `action="https://formspree.io/f/YOUR_ID" method="POST"` to the `<form>` tag, then make the same change in `js/script.js`.

---

## Deploy to GitHub Pages
1. Create a free account at github.com, then create a new **public** repository, for example `portfolio`.
2. Click **Add file → Upload files** and drag in the *contents* of the `portfolio` folder: `index.html`, `css`, `js`, `assets` and `README.md`. Then click **Commit changes**.
3. Go to **Settings → Pages**. Under *Source*, choose **Deploy from a branch**, pick `main` and `/ (root)`, then click **Save**.
4. After 1–2 minutes the site goes live at `https://YOUR-USERNAME.github.io/portfolio/`.
5. To use a custom domain, enter it under **Settings → Pages → Custom domain**. Then, at your domain registrar, add a CNAME record pointing to `YOUR-USERNAME.github.io`.

## Deploy to Netlify
1. Sign in at app.netlify.com.
2. Go to **Add new site → Deploy manually** and drag the whole `portfolio` folder onto the page.
3. Netlify gives you a live URL right away. You can rename it under **Site configuration → Change site name**.
4. To use a custom domain, go to **Domain management → Add a domain** and follow the DNS steps.
5. To update the site later, open **Deploys** and drag the folder in again.

## Deploy to regular web hosting (cPanel, Hostinger, GoDaddy, etc.)
1. Log in to your hosting control panel and open **File Manager**. You can also connect with an FTP client such as FileZilla.
2. Open `public_html`, or the folder for your domain.
3. Upload `index.html` and the `css`, `js` and `assets` folders, keeping the same structure. If your host has an *Extract* option, you can upload the zip and extract it there.
4. Visit your domain. Turn on free SSL (Let's Encrypt / AutoSSL) in the control panel so the site loads over `https://`.

## Search & AI-agent discoverability (already built in)
- **robots.txt** allows Google, Bing and the main AI crawlers: GPTBot/ChatGPT, ClaudeBot, PerplexityBot, Google-Extended, Applebot and others. It also points them to the sitemap.
- **llms.txt** is a plain-text profile that AI assistants can read quickly: services, experience, projects, contact. Update it whenever you update the site.
- **sitemap.xml** lists your pages for search engines.
- **Structured data (JSON-LD)** in `index.html` describes you (Person), your services and the countries you serve (ProfessionalService), and includes the FAQ (FAQPage). Google and AI answers use this to understand who you are. Check it at https://search.google.com/test/rich-results.
- **Target keywords** are worked into the title, description, headings and FAQ: freelance WordPress developer, Shopify developer, Shopify Plus developer, custom Shopify theme development, WooCommerce developer, website designer and developer, website speed optimization.

To rank internationally, the site needs more than these files:
1. Submit `sitemap.xml` in **Google Search Console** and **Bing Webmaster Tools**. ChatGPT search uses Bing's index.
2. Put the site URL on your LinkedIn profile and in your Upwork profile/portfolio (Contact info + Featured), Upwork/Fiverr and GitHub profiles. Ask clients whether you can be credited in their site footers.
3. Keep the LinkedIn headline consistent with the site: "Website Designer & Developer | WordPress & Shopify".
4. Add real project screenshots, and later a short case-study page per project. Unique content is what ranks.

## After going live
- Replace `https://www.example.com/` with your real URL. Then test the share preview at https://www.opengraph.xyz.
- Submit the site to Google Search Console and check PageSpeed Insights.
