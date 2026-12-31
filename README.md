# Smart Living Ideas — Pinterest Bridge Site

Free static landing/bridge site for Mohsin Naeem's Pinterest affiliate funnel. No build step. Pure HTML/CSS/JS, ready for GitHub Pages.

## Pages
- `index.html` — Home: niches, featured active-product guides, MailerLite email capture
- `us-water-revolution.html` — Joseph's Well bridge guide (active Digistore product; filename kept for existing pins)
- `medicinal-seed-kit.html` — Medicinal Garden Kit bridge guide (active; filename kept for existing pins)
- `self-sufficient-backyard.html` — Self-Sufficient Backyard bridge guide (active)
- `5-foot-farm.html` — 5 Foot Farm bridge guide (active)
- `lost-frontier-handbook.html` — Lost Frontier Handbook bridge guide (active)
- `assets/style.css`, `assets/script.js`

Removed locally because not found as active Digistore marketplace listings: `5-minute-garden.html` and `green-energy-freedom.html`. **GitHub deletion still needed:** delete those two files from the published repository and upload the updated/new HTML files; uploading replacements alone will not remove the old pages from GitHub Pages.

Every page shows at the top: **“Ad: I earn a commission if you buy through links on this page”**. Affiliate CTAs use `rel="sponsored nofollow noopener"`. Content is educational, with no cure/income claims and no fake testimonials.

## Deploy on GitHub Pages (free)
1. Create a free GitHub account if needed, then create a new **public** repository, e.g. `smart-living-ideas`.
2. Upload all files in this folder to the repository root (`index.html` must be at the root). You can drag-and-drop in GitHub's web upload, or use git:
   ```bash
   git init
   git add .
   git commit -m "Smart Living Ideas bridge site"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/smart-living-ideas.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
5. Wait a few minutes. Your site will be live at:
   `https://YOUR_USERNAME.github.io/smart-living-ideas/`
6. Use bridge page URLs in Pinterest pins, e.g.
   `https://mmohsinnaeemofficial.github.io/smart-living-ideas/self-sufficient-backyard.html`

## Email capture
Forms post to MailerLite: `https://assets.mailerlite.com/jsonp/2896235/forms/208357929201436297/subscribe` with email input name `fields[email]`.

## Pinterest use
- Pin title/description should match the bridge page topic and keywords.
- Start pin descriptions with affiliate disclosure, e.g. “Ad: I earn a commission if you buy through this link.”
- Link pins to bridge pages, not directly to sales pages, as the main system.
- Use fresh vertical pin images (1000×1500), helpful educational wording, no cure/income claims, no before/after imagery.

## Custom domain (optional, later)
In **Settings → Pages → Custom domain**, add your domain and follow GitHub's DNS instructions. HTTPS is provided free by GitHub Pages.

## Editing
Edit HTML directly. Keep the disclosure at the top of every page, keep claims educational and honest, and verify affiliate links, prices, and policies on seller pages before promoting.
