# Authentic Wardrobe is not what you think — and that's the story

**Authentic Wardrobe (authenticwardrobe.com) is not a personal styling brand.** It's a 33-year-old historical tailor's shop specializing in handmade Medieval, Renaissance, and fantasy costuming, founded in 1992 by master tailor **William "Bill" Weaver** in rural Michigan. The brand sells primarily at Renaissance festivals across the eastern and central United States, with a secondary online presence that is currently non-functional. This changes the entire design and development brief — what you're building isn't a sleek personal styling platform but rather a digital home for a beloved artisan craftsman with three decades of heritage and a deeply loyal Renaissance faire community. The opportunity here is enormous: a rich, story-driven brand with zero digital presence to speak of, meaning the new site will be transformative rather than iterative.

---

## The real Authentic Wardrobe: a master tailor's 33-year journey

### Founder and origin story

**William "Bill" Weaver** is the owner and master tailor. He founded Authentic Wardrobe in **1992** — making it one of the oldest continuously operating Renaissance faire costume shops in the country. The About page states simply: *"Owner and Tailor William Weaver has spent over 30 years outfitting our community with fine costuming and accessories."*

The workshop sits in **rural Michigan, about an hour outside Detroit** (BBB records point to Imlay City, MI). There is no public storefront. All garments are handmade on-site by Weaver and a small team of seamstresses. The business model is primarily **traveling vendor** — Authentic Wardrobe sets up shop at **8-10 Renaissance festivals annually**, from Texas to Ohio to Wisconsin.

No LinkedIn profile, interviews, podcast appearances, or press features were found for Weaver. This is a craftsman who lets his work speak, not a media-savvy entrepreneur. **The brand's authenticity is genuinely earned through decades of quiet, dedicated artisanship** — not through marketing.

### Mission and philosophy

The brand's stated mission: *"dressing our customers in high quality, durable, well made period clothing."* Key brand promises found across the site include a **lifetime guarantee on all garments**, US-made handcrafted production, and garment-grade assembly techniques. The copy repeatedly emphasizes that these aren't throwaway costumes — they're built to survive *"the wear and tear of even the harshest festival environments"* while still looking regal.

The word "authentic" in the brand name refers to **historical authenticity and quality craftsmanship**, not personal-styling authenticity. The tagline is: *"Manufacturers of high-end historical clothing, costuming, and wardrobe."* At Bristol Renaissance Faire, they use the descriptor **"Fabulous Flowing Finery."**

---

## What they sell: bespoke and off-the-rack historical costume

### Product categories and offerings

Authentic Wardrobe operates across four product pillars:

- **Medieval and Renaissance** — *"The heart of our collection, these outfits span English fashion history from the Anglo-Saxon to Elizabethan. Enjoy 800 years of lordly dress."*
- **Golden Age of Sail** — *"Take to the high-seas in style with our collection of fine frock coats, nautical waistcoats, and other seafaring accessories. Avast ye swabs!"*
- **Cloaks and Capes** — *"Outerwear for every era! Our selection of cloaks ranges from simple, durable and weather-resistant cotton, to elegant velvet arrayed with embroidery."*
- **Fantasy and Sorcery** — *"Embrace the fantasy and power of the arcane, and ensorcell the crowd with style. Our fantasy collections include the finest of robes for any wizard, druid or necromancer."*

### Service tiers

The homepage copy outlines two distinct service levels. **Off-the-rack** pieces are ready-to-wear in standard sizes, *"made of durable, low-maintenance modern materials, with discreet amenities to improve comfort and ease of wear."* **Bespoke/custom** pieces are fully tailored: *"Custom-made pieces are limited only by your imagination. Whether simple modifications to our standard product, or fully custom-designed and fully-tailored bespoke garments, Authentic Wardrobe will work with you to bring your sartorial fantasies to life."*

### Pricing (visible products)

| Product | Price | Status |
|---------|-------|--------|
| Standard Cloak | $175 | Available |
| Traveling Cloak | $275 | Not Available For Sale |
| Black Prince tunic | $650 | Not Available For Sale |

Additional costs include brooch upgrades (+$60 for gemstone brooches), embroidery options, and custom crest work (Double Eagle, Griffon, Dragon, Heraldry, or Custom Heraldry). Most products are currently marked "Not Available For Sale" in the broken e-commerce system, with a PDF product catalog offered as the interim browsing solution.

---

## Brand voice: where medieval storytelling meets artisan pride

The tone is distinctive and should be preserved in the new site. It blends **artisan craftsmanship language with immersive, medieval-flavored storytelling**. Product descriptions don't just list features — they tell origin stories.

**Evocative product storytelling examples:**

The Traveling Cloak description reads: *"This cloak gained favor during the many military campaigns across Europe as not only was it useful against the elements but when closed also kept all your recently oiled weapons clean from dust kicked up on long marches."* The Black Prince is described as an outfit that *"oozes intimidation. Black with silver stud work along the double sleeves and mock-tabard."*

**Recurring language patterns and themes:**

The copy consistently uses noble/royal metaphor (*"feel like a king," "fit for royalty," "your quest for fine apparel has come to an end"*), craftsmanship signifiers (*"hand-make every piece from start to finish," "garment-grade assembly," "our master tailor"*), and aspiration language (*"sartorial fantasies," "limited only by your imagination," "dress to impress for decades to come," "more than just a costume"*).

The voice is **warm, knowledgeable, slightly theatrical but never campy**. It treats Renaissance faire culture with genuine respect and invites the customer into a world of possibility. This is the soul of the brand — the copy should feel like talking to a tailor who loves his craft and takes it seriously enough to weave history into every garment description.

---

## The digital reality: a site held together with placeholder images and broken links

### Platform and architecture

The site runs on **Odoo**, an open-source ERP/eCommerce platform. Footer reads: *"Powered by Odoo - The #1 Open Source eCommerce."* The navigation structure is minimal: **Home → Locations → About Us → Contact Us → Cart → Sign In**. That's it — six items, no dropdown menus, no product browsing hierarchy.

### Page-by-page inventory

The entire site consists of just **five functional pages**: Homepage, About Us, Locations, Contact Us, and a partially-built Shop (largely non-functional). There is **no blog, no testimonials page, no FAQ, no gallery/portfolio, no booking system**. The footer has placeholder links to Products, Services, Legal, and About Us that all point to `#` (broken).

### Critical technical issues for the dev team

**SSL certificate mismatch** on the www subdomain means `www.authenticwardrobe.com` doesn't load at all. The site name metadata contains a **typo — "Authentic Wardobe"** (missing the 'r') that appears in Google search results. **Google Maps embeds are broken** on every festival listing (showing "An address must be specified"). The displayed phone number uses letter 'O' instead of zero as anti-spam obfuscation **(81O) 627-7OOO**, but the HTML tel: link actually points to a completely different number: **(972) 877-2720** (a Texas area code matching their Facebook listing). Copyright year is stuck at **2023**. The About Us page still displays **Odoo default placeholder images** that were never replaced.

The shop was announced as being rebuilt (*"While we develop our new and much improved online store, please browse our classic catalog and contact us with any order inquiries"*), but it remains incomplete. Most products show "Not Available For Sale." A legacy HTML site from approximately 2003 exists on the www subdomain but is inaccessible due to the SSL mismatch.

### Contact information

| Channel | Details |
|---------|---------|
| Email | authenticwardrobeshop@gmail.com |
| Phone (likely current) | (972) 877-2720 |
| Phone (displayed on site) | (810) 627-7000 |
| Workshop | Rural Michigan, ~1 hour from Detroit (Imlay City, MI per BBB) |

---

## Social media and content: virtually nonexistent

### Confirmed social presence

The **only confirmed social channel** is a Facebook page: "Authentic Wardrobe: Historical Tailor Shop" with approximately **1,564 likes**. The last visible post dates to **November 25, 2023** — about Yuletide Village at the Ohio Renaissance Festival. Engagement is minimal: a visible post had 16 reactions, 2 comments, and 4 shares. Posting appears sporadic and event-driven.

There is **no confirmed Instagram, TikTok, YouTube, Pinterest, or newsletter** for this brand. The website footer has a "Follow us" section with zero social media links actually populated. Multiple Instagram accounts with similar names (@authenticwardrobes, @atwr_official, @authentic.wardrobe) belong to completely unrelated businesses in Kenya, South Korea, and elsewhere. A LinkedIn company page exists but appears minimal.

### Content strategy

There is none. No blog, no email newsletter, no lead magnets, no content marketing of any kind. The brand's entire marketing strategy appears to be **showing up at Renaissance faires and letting the costumes sell themselves in person**. This has clearly worked for 33 years but represents the single biggest growth opportunity for the new website.

---

## Target audience and transformation promise

### Who they serve

Based on festival circuit, product categories, and copy analysis, Authentic Wardrobe serves:

**Renaissance faire enthusiasts** who attend multiple festivals per year and want costumes that hold up season after season. **LARPers and fantasy cosplayers** drawn to the Fantasy and Sorcery collection. **History buffs and reenactors** who care about period accuracy. **Festival vendors and performers** who need durable, professional-looking garments. The customer base skews toward people who take their costuming seriously enough to invest $175–$650+ per piece with custom options.

### Pain points they solve

The homepage copy addresses specific frustrations: costumes that fall apart at festivals (*"surviving the wear and tear of even the harshest festival environments"*), generic off-the-rack options that don't feel special (*"more than just a costume"*), and the inability to realize a specific character vision (*"limited only by your imagination"*). The lifetime guarantee addresses the pain of replacing cheap costumes repeatedly.

### Transformation promise

The brand promises to take someone from wearing a costume to **embodying a character** — from "looking like you bought something online" to "looking like royalty." The copy consistently frames the experience as aspirational: *"feel like a king," "fit for royalty," "dress to impress for decades to come," "bring your sartorial fantasies to life."*

---

## Competitive landscape in historical costuming

### Direct competitors

**Holy Clothing** (holyclothing.com) is the most visible online competitor — handmade Renaissance, Viking, Celtic, and Boho styles with strong content marketing and size-inclusive sizing up to 5X. **Raven Fox Capes and Cloaks** (ravenfoxcapes.com) competes directly in the cloak/cape niche with an active blog and SEO strategy. **Historical Wardrobe** (historicalwardrobe.com) is veteran-owned with a 10,000+ piece rental inventory serving film, TV, and museums — a different tier but same space. **Timeless Tailors** (timelesstailors.com) serves movie producers and museums with "museum quality" garments.

### What differentiates Authentic Wardrobe

Three things no competitor can match: **33 years of continuous operation** (most competitors are much younger), **the personal master-tailor relationship** (William Weaver is the product, not a brand manager), and the **Renaissance faire circuit presence** (8-10 faires annually means thousands of in-person customer touchpoints). The lifetime guarantee is also uncommon in this market. The weakness is entirely digital — competitors like Holy Clothing and Raven Fox Capes have blogs, SEO strategies, and functional online stores while Authentic Wardrobe is digitally invisible.

---

## SEO and discoverability: starting from near-zero

The site ranks only for its own brand name. It has **zero visibility for non-branded keywords** like "Renaissance faire costumes," "medieval clothing handmade," or "custom Renaissance garments." There is no meta description strategy, no structured data/schema markup, no blog content, and no backlink strategy. The metadata typo ("Authentic Wardobe") actively hurts brand credibility in search results. No Google Business Profile exists, meaning zero local search visibility.

**High-value keyword opportunities** for the new site include: "Renaissance faire costumes," "custom medieval clothing," "handmade Renaissance garments," "what to wear to a Renaissance faire," "best Renaissance faire costumes," "bespoke historical clothing," and festival-specific terms like "Bristol Renaissance Faire costumes" and "Ohio Renaissance Festival clothing."

---

## Creative brief for the design and dev team

### The core narrative

This is a **33-year-old artisan brand with zero digital footprint** that needs to translate three decades of in-person magic into a website. The new site should feel like walking into Bill Weaver's workshop — warm, storied, a little theatrical, deeply knowledgeable, and unmistakably handcrafted. **Not a template. Not a generic e-commerce skin. A digital tailor's shop.**

### Design direction signals

The photography involves historical costumes photographed at actual Renaissance faires — image filenames reference items like "elvencloak.jpg," "ultimatepirate.jpg," "necromancer.jpg," and "kingrichard.jpg." One hero image originated from Facebook (personal photo). The visual identity should lean into **rich fabrics, medieval textures, warm earth tones, candlelit workshop vibes, and festival atmosphere**. Think aged parchment, tooled leather, embroidery detail shots, and workshop-in-action photography. The word "authentic" should feel tactile — you should almost be able to feel the fabric through the screen.

### What the new site must include (that the current site lacks)

A **functional e-commerce store** with product customization (twill color, embroidery, crest selection, brooch upgrades). A **rich About/Story page** with actual workshop photography replacing Odoo placeholder images. A **festival schedule** with correct dates, working maps, and booth locations. A **gallery/lookbook** showcasing costumes at actual faires. A **blog/content hub** targeting Renaissance faire keywords. **Client testimonials** (they surely exist after 33 years — they just need to be collected). **Social media integration** (at minimum, the Facebook page). A **custom order inquiry flow** that captures the bespoke experience. And proper **SEO fundamentals** — meta descriptions, schema markup, corrected site name, Google Business Profile.

### What to preserve

The brand voice. The medieval-flavored storytelling in product descriptions. The emphasis on lifetime guarantee and handcrafted quality. The phrase *"your quest for fine apparel has come to an end."* The four product category pillars. The personality of a small artisan shop that takes its craft seriously. Bill Weaver's 33-year legacy as the throughline for every page.

### What to fix or retire

The Odoo platform (unless the team wants to build on it). All broken links and placeholder content. The phone number discrepancy. The SSL certificate issue. The outdated festival dates. The typo in the site metadata. The non-functional "coming soon" shop messaging. The 2003 legacy site remnants.

### Recommended site architecture

**Primary navigation:** Home → Our Story → The Collection (with category sub-pages) → Custom & Bespoke → Festival Schedule → Journal/Blog → Contact & Orders

**Secondary elements:** Client gallery, testimonials, FAQ, size guide, care instructions, gift certificates

**E-commerce features:** Product customization interface (color, embroidery, crest, accessories), custom order request form, size consultation booking, PDF catalog download as fallback

---

## Conclusion: the biggest opportunity is the gap between the brand and its digital presence

Authentic Wardrobe has something most brands spend millions trying to manufacture: **genuine heritage, a real craftsman at the center, and a 33-year track record of delighting customers in person.** The gap between that reality and its current website — a half-built Odoo site with placeholder images and broken links — is both the challenge and the opportunity. The new site doesn't need to invent a brand story. It needs to excavate and amplify one that already exists. Every design decision should start with one question: *"Does this feel like it was made by a master tailor in rural Michigan who's been doing this since 1992?"* If the answer is yes, you're on the right track.