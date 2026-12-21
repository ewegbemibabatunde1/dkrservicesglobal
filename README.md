# DKR Express Global Ltd — Production Website

Official corporate website, bidirectional Nigeria ↔ USA / UK / Canada shipping corridors, customer portal (`login.html`), live shipment tracking (`tracking.html`), and online booking system (`book-now.html`) for **DKR Express Global Ltd**.

## Architecture
- Pure **HTML5**, **CSS3**, and **Vanilla JavaScript** (zero runtime CDN dependencies; all vendor libraries, fonts, maps, photography, team portraits, and video bundled locally under `assets/`).
- **31 HTML pages** including:
  - Core pages: `index.html`, `services.html`, 8 service detail pages (`service-*.html`), `about-us.html`, `contact-us.html`, `book-now.html`, `rate-quote.html`, `payment-options.html`, `privacy-policy.html`.
  - Portal & Tracking: `login.html` (`app.dkrservicesglobal.com`) and `tracking.html` (`app.dkrservices.com/tracking.php`).
  - 6 Stand-Alone Country Corridors:
    - `shipping-from-usa-to-nigeria.html` / `shipping-from-nigeria-to-usa.html`
    - `shipping-from-uk-to-nigeria.html` / `shipping-from-nigeria-to-uk.html`
    - `shipping-from-canada-to-nigeria.html` / `shipping-from-nigeria-to-canada.html`
  - Blog Hub & 6 Search-Intent Guides: `blog.html` and `blog-shipping-*.html`.
- Technical SEO / AEO / GEO: `sitemap.xml`, `robots.txt`, `llms.txt`, and JSON-LD schema (`Organization`, `Service`, `FAQPage`, `BlogPosting`, `BreadcrumbList`).

---

## Option A: Deploy to cPanel via Git™ Version Control (Recommended)
1. Log into **cPanel → Files → Git™ Version Control → Create**.
2. Paste Clone URL: `https://github.com/ewegbemibabatunde1/dkrservicesglobal.git`.
3. Choose repository path (e.g. `/home/<your-cpanel-user>/repositories/dkrservicesglobal`).
4. Click **Manage → Pull or Deploy → Deploy HEAD Commit**.
   - Included `.cpanel.yml` automatically copies all `.html`, `assets/`, `.htaccess`, `robots.txt`, `sitemap.xml`, and `llms.txt` cleanly into `${HOME}/public_html/`.
   - *(Note: If your site is hosted on an Addon Domain directory instead of `public_html/`, edit `DEPLOYPATH` inside `.cpanel.yml` to match your domain document root.)*

## Option B: Manual cPanel File Manager Upload
1. Compress the site contents (`*.html`, `assets/`, `.htaccess`, `robots.txt`, `sitemap.xml`, `llms.txt` — excluding `.git/`) into a `.zip` archive.
2. Open **cPanel → File Manager → `public_html/`**, upload the `.zip`, and click **Extract**.

---

## Post-Deploy Checklist
1. **FormSubmit Email Activation**: On the live domain, submit one test booking on `/book-now.html` and one test message on `/contact-us.html`, then click the **Confirm Email** link sent to `customers.dkrexpressltd@gmail.com` to activate FormSubmit email delivery.
2. **Portal Subdomains**:
   - Point `app.dkrservicesglobal.com` document root (or Cloudflare/cPanel redirect/CNAME + rewrite) to serve `login.html` as `DirectoryIndex`.
   - Point `app.dkrservices.com` to `public_html/` — included `.htaccess` automatically routes `/tracking.php` to `tracking.html`.
3. **Google Search Console**: Submit `https://dkrservicesglobal.com/sitemap.xml` once live.
