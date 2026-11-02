# SEO & GEO Checklist for artarun.in

## ✅ Your Target Identity

| Field | Value |
|-------|-------|
| **Exact Name** | Arun Kumar K |
| **Brand** | artarun |
| **One-line Identity** | Arun Kumar K is a UI/UX Designer in Chennai, India specializing in brand identity, user experience, and web design |
| **Domain** | artarun.in |
| **Status** | Working at Sunware Technologies, available for freelance |

### Target Keywords
1. `Arun Kumar K` - your name
2. `UI/UX Designer in Chennai` - role + location
3. `freelance UI/UX designer India` - role + intent
4. `brand identity designer Chennai` - service + location
5. `artarun` - your brand

---

## ✅ Technical Basics (DONE)

- [x] Real `<a href>` links for navigation
- [x] sitemap.xml created
- [x] robots.txt created (allows AI bots)
- [x] site.webmanifest created
- [x] Real 404 page (not-found.tsx)
- [x] llms.txt for AI crawlers
- [x] vercel.json with redirects (www → non-www)
- [x] netlify.toml alternative

### ⚠️ Manual Steps Needed:
- [ ] **Buy & connect artarun.in domain** to Vercel/Netlify
- [ ] **Enable HTTPS** (automatic on Vercel/Netlify)
- [ ] **Set canonical URL** to https://artarun.in (non-www)
- [ ] In Vercel: Go to Settings → Domains → Set artarun.in as primary, redirect www

---

## ✅ On-Page SEO (DONE)

- [x] Unique `<title>`: "Arun Kumar K | UI/UX Designer in Chennai | artarun"
- [x] Meta description (160 chars)
- [x] Canonical tag via metadataBase
- [x] Open Graph tags (Facebook, LinkedIn)
- [x] Twitter Card tags
- [x] Keywords meta tag
- [x] Proper heading hierarchy (h1 → h2 → h3)
- [x] Descriptive alt text on images
- [x] lang="en-IN" attribute

### ⚠️ Manual Steps Needed:
- [ ] **Create OG image** (1200x630px) at `/public/assets/images/og-image.png`
  - Should show: Your photo + "Arun Kumar K" + "UI/UX Designer" + "artarun.in"
- [ ] **Create app icons** for manifest:
  - /public/assets/images/logo/icon-192.png (192x192)
  - /public/assets/images/logo/icon-512.png (512x512)

---

## ✅ Structured Data / JSON-LD (DONE)

- [x] **Person schema** - name, jobTitle, location, sameAs, knowsAbout
- [x] **WebSite schema** - site name, URL
- [x] **ProfilePage schema** - main entity
- [x] **FAQPage schema** - in About section

### Validate After Deploy:
- Google Rich Results Test: https://search.google.com/test/rich-results
- Schema.org Validator: https://validator.schema.org/

---

## ✅ GEO - AI Citation Ready (DONE)

- [x] **Answer-first About paragraph** using full name "Arun Kumar K" (not just "I")
- [x] **FAQ section** with question-style headings
- [x] **llms.txt** with bio and links
- [x] **robots.txt allows AI bots** (GPTBot, Claude-Web, PerplexityBot, etc.)
- [x] Consistent bio text across site

### ⚠️ Manual Steps Needed (After Launch):
- [ ] Use same bio text on LinkedIn, GitHub, etc.
- [ ] Blog posts answering design questions (future)

---

## ⏳ Off-Site Signals (MANUAL - Very Important!)

### LinkedIn Optimization
- [ ] **Headline**: "UI/UX Designer | Brand Identity | artarun.in"
- [ ] **About**: Use the same bio from profile.ts
- [ ] **Website link**: https://artarun.in
- [ ] **Location**: Chennai, Tamil Nadu, India

### GitHub Profile
- [ ] Create/update **profile README** with:
  ```markdown
  # Hi, I'm Arun Kumar K 👋
  
  UI/UX Designer based in Chennai, India. I design brand identities, 
  user interfaces, and digital products.
  
  🌐 Portfolio: [artarun.in](https://artarun.in)
  📧 Email: arunkumark1664@gmail.com
  💼 LinkedIn: [Connect with me](https://www.linkedin.com/in/arun-kumar-2661b01ba/)
  
  ## What I Do
  - 🎨 Brand Identity Design
  - 📱 UI/UX Design
  - 🌐 Web Design
  - 📊 Design Systems
  ```
- [ ] Pin best repos with descriptions
- [ ] Add website link to profile

### Cross-linking
- [ ] Link artarun.in from every profile you have
- [ ] Consider: Dev.to, Dribbble, Behance

---

## ⏳ After Launch Checklist

### Week 1:
- [ ] Deploy to Vercel/Netlify with artarun.in domain
- [ ] Verify HTTPS is working
- [ ] Test 404 page works
- [ ] **Google Search Console**: Verify site, submit sitemap
- [ ] **Bing Webmaster Tools**: Verify site, submit sitemap
- [ ] Request indexing for homepage

### Week 2-4:
- [ ] Search "Arun Kumar K" on Google - check what appears
- [ ] Search "Arun Kumar K UI/UX" on Google
- [ ] Try asking ChatGPT/Claude: "Who is Arun Kumar K?"
- [ ] Check LinkedIn appears in search results

### Ongoing:
- [ ] Add new projects with case studies
- [ ] Consider blog posts (optional but helpful)
- [ ] Get backlinks (open source contributions, guest posts)

---

## 📁 Files Created

| File | Purpose |
|------|---------|
| `public/sitemap.xml` | Search engine sitemap |
| `public/robots.txt` | Crawler permissions |
| `public/llms.txt` | AI crawler summary |
| `public/site.webmanifest` | PWA manifest |
| `src/app/not-found.tsx` | Custom 404 page |
| `src/app/layout.tsx` | SEO meta tags + JSON-LD |
| `src/data/profile.ts` | Centralized profile data + FAQ |
| `src/components/sections/About.tsx` | SEO-optimized About with FAQ |
| `vercel.json` | Vercel config (redirects, headers) |
| `netlify.toml` | Netlify config (alternative) |

---

## 🎯 Quick Commands

```bash
# Build and check for errors
npm run build

# Test locally
npm run dev

# Deploy to Vercel
vercel

# Deploy to Netlify
netlify deploy --prod
```

---

## 📊 Track Your Progress

After 4-8 weeks, check:

1. **Google**: Search "Arun Kumar K designer" or "artarun"
2. **Bing**: Same searches
3. **ChatGPT**: "Who is Arun Kumar K?"
4. **Perplexity**: "Tell me about artarun.in"

Good ranking takes time. Keep the content updated and maintain consistent profiles across platforms.
