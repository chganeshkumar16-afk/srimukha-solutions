import List "mo:core/List";
import ServicesTypes "../types/services";

module {
  public type ServiceCategory = ServicesTypes.ServiceCategory;
  public type Service = ServicesTypes.Service;
  public type ServiceTemplate = ServicesTypes.ServiceTemplate;

  // ── Services CRUD ──────────────────────────────────────────────────────────

  public func addService(
    services : List.List<Service>,
    nextId : Nat,
    category : ServiceCategory,
    name : Text,
    icon : Text,
    description : Text,
    templates : [Nat],
  ) : Service {
    let s : Service = { id = nextId; category; name; icon; description; templates };
    services.add(s);
    s;
  };

  public func getService(services : List.List<Service>, id : Nat) : ?Service {
    services.find(func(s) { s.id == id });
  };

  public func getAllServices(services : List.List<Service>) : [Service] {
    services.toArray();
  };

  public func updateService(
    services : List.List<Service>,
    id : Nat,
    category : ServiceCategory,
    name : Text,
    icon : Text,
    description : Text,
    templates : [Nat],
  ) : Bool {
    switch (services.findIndex(func(s) { s.id == id })) {
      case null { false };
      case (?idx) {
        services.put(idx, { id; category; name; icon; description; templates });
        true;
      };
    };
  };

  public func deleteService(services : List.List<Service>, id : Nat) : Bool {
    let sizeBefore = services.size();
    let filtered = services.filter(func(s) { s.id != id });
    services.clear();
    services.append(filtered);
    services.size() < sizeBefore;
  };

  // ── Templates CRUD ─────────────────────────────────────────────────────────

  public func addTemplate(
    templates : List.List<ServiceTemplate>,
    nextId : Nat,
    serviceCategory : ServiceCategory,
    title : Text,
    description : Text,
    imageUrl : Text,
    tags : [Text],
  ) : ServiceTemplate {
    let t : ServiceTemplate = { id = nextId; serviceCategory; title; description; imageUrl; tags };
    templates.add(t);
    t;
  };

  public func getTemplate(templates : List.List<ServiceTemplate>, id : Nat) : ?ServiceTemplate {
    templates.find(func(t) { t.id == id });
  };

  public func getAllTemplates(templates : List.List<ServiceTemplate>) : [ServiceTemplate] {
    templates.toArray();
  };

  public func getTemplatesByCategory(
    templates : List.List<ServiceTemplate>,
    category : ServiceCategory,
  ) : [ServiceTemplate] {
    templates.filter(func(t) { t.serviceCategory == category }).toArray();
  };

  public func updateTemplate(
    templates : List.List<ServiceTemplate>,
    id : Nat,
    serviceCategory : ServiceCategory,
    title : Text,
    description : Text,
    imageUrl : Text,
    tags : [Text],
  ) : Bool {
    switch (templates.findIndex(func(t) { t.id == id })) {
      case null { false };
      case (?idx) {
        templates.put(idx, { id; serviceCategory; title; description; imageUrl; tags });
        true;
      };
    };
  };

  public func deleteTemplate(templates : List.List<ServiceTemplate>, id : Nat) : Bool {
    let sizeBefore = templates.size();
    let filtered = templates.filter(func(t) { t.id != id });
    templates.clear();
    templates.append(filtered);
    templates.size() < sizeBefore;
  };

  // ── Seed Data ──────────────────────────────────────────────────────────────

  public func seedSamples(
    services : List.List<Service>,
    templates : List.List<ServiceTemplate>,
    nextServiceId : Nat,
    nextTemplateId : Nat,
  ) : (Nat, Nat) {
    var sid = nextServiceId;
    var tid = nextTemplateId;

    // ── Ads ──
    let adsTmpl1 = addTemplate(templates, tid, #Ads, "Social Media Ad Banner", "Eye-catching banner ad designed for Facebook and Instagram feeds. Bold typography, brand colors, and a clear CTA drive click-through rates.", "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800", ["social", "banner", "facebook", "instagram"]); tid += 1;
    let adsTmpl2 = addTemplate(templates, tid, #Ads, "Google Display Ad Set", "Responsive display ad set covering all standard IAB sizes. Clean layouts optimised for brand awareness campaigns across the Google Display Network.", "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800", ["google", "display", "responsive", "brand"]); tid += 1;
    let adsTmpl3 = addTemplate(templates, tid, #Ads, "YouTube Pre-Roll Ad", "15-second non-skippable pre-roll ad script and storyboard template. Designed to hook viewers in the first 5 seconds with a compelling offer.", "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=800", ["youtube", "video-ad", "pre-roll", "script"]); tid += 1;
    ignore addService(services, sid, #Ads, "Ads", "📢", "Scroll-stopping ad creatives for every platform — social banners, display networks, and video pre-rolls built to convert.", [adsTmpl1.id, adsTmpl2.id, adsTmpl3.id]); sid += 1;

    // ── Video Editing ──
    let vidTmpl1 = addTemplate(templates, tid, #VideoEditing, "Cinematic Brand Film", "Professional brand story edit with colour grading, licensed music sync, and motion-title cards. Ideal for hero website videos and YouTube channels.", "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800", ["cinematic", "brand", "colour-grade", "music"]); tid += 1;
    let vidTmpl2 = addTemplate(templates, tid, #VideoEditing, "Instagram Reels Cut", "Vertical 9:16 short-form edit tailored for Instagram Reels and TikTok. Fast-paced cuts, trending transitions, and caption overlays included.", "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800", ["reels", "tiktok", "vertical", "short-form"]); tid += 1;
    let vidTmpl3 = addTemplate(templates, tid, #VideoEditing, "Product Demo Walkthrough", "Clean, professional product demo video with screen-recording polish, callout annotations, and voiceover-ready audio tracks.", "https://images.unsplash.com/photo-1536240478700-b869ad10e128?w=800", ["product", "demo", "walkthrough", "tutorial"]); tid += 1;
    ignore addService(services, sid, #VideoEditing, "Video Editing", "🎬", "From cinematic brand films to viral short-form reels — precision edits that tell your story and stop the scroll.", [vidTmpl1.id, vidTmpl2.id, vidTmpl3.id]); sid += 1;

    // ── Animations ──
    let animTmpl1 = addTemplate(templates, tid, #Animations, "2D Explainer Animation", "60-second 2D explainer animation with custom illustrated characters, smooth transitions, and a professional voiceover track.", "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800", ["2d", "explainer", "character", "voiceover"]); tid += 1;
    let animTmpl2 = addTemplate(templates, tid, #Animations, "Motion Graphics Logo Reveal", "Polished logo reveal animation (3–5 seconds) with particle effects and brand-colour transitions. Delivered in MP4 and transparent WebM.", "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800", ["logo", "reveal", "motion", "particle"]); tid += 1;
    let animTmpl3 = addTemplate(templates, tid, #Animations, "Animated Social Story Template", "Pack of 5 animated story templates for Instagram and Facebook. Looping GIF and MP4 formats, fully editable text and colour layers.", "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800", ["stories", "instagram", "loop", "animated"]); tid += 1;
    ignore addService(services, sid, #Animations, "Animations", "✨", "Captivating motion graphics and 2D animations that bring your brand to life — from logo reveals to full explainer videos.", [animTmpl1.id, animTmpl2.id, animTmpl3.id]); sid += 1;

    // ── Thumbnails ──
    let thumbTmpl1 = addTemplate(templates, tid, #Thumbnails, "YouTube Click-Bait Thumbnail", "High-contrast YouTube thumbnail with bold headline text, expressive face cutout, and arrow or emoji callouts proven to boost CTR above 8%.", "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800", ["youtube", "ctr", "headline", "click-bait"]); tid += 1;
    let thumbTmpl2 = addTemplate(templates, tid, #Thumbnails, "Podcast Cover Art", "Square 3000×3000px podcast cover art template. Strong typography hierarchy, microphone or brand icon, iTunes / Spotify compliant.", "https://images.unsplash.com/photo-1478737270197-bc7de9cde0e4?w=800", ["podcast", "cover", "itunes", "spotify"]); tid += 1;
    let thumbTmpl3 = addTemplate(templates, tid, #Thumbnails, "LinkedIn Article Banner", "Professional 1200×627px banner for LinkedIn articles and posts. Clean corporate design with headline, subheadline, and author branding.", "https://images.unsplash.com/photo-1611944212129-29977ae1398c?w=800", ["linkedin", "article", "banner", "professional"]); tid += 1;
    ignore addService(services, sid, #Thumbnails, "Thumbnails", "🖼️", "Scroll-stopping thumbnail designs for YouTube, podcasts, and social media that boost click-through rates and build brand recognition.", [thumbTmpl1.id, thumbTmpl2.id, thumbTmpl3.id]); sid += 1;

    // ── Albums ──
    let albumTmpl1 = addTemplate(templates, tid, #Albums, "Wedding Photo Album", "Elegant 40-page wedding album layout with full-bleed spreads, couple monogram, and timeline narrative flow. Print-ready PDF at 300 DPI.", "https://images.unsplash.com/photo-1519741497674-611481863552?w=800", ["wedding", "print", "spread", "elegant"]); tid += 1;
    let albumTmpl2 = addTemplate(templates, tid, #Albums, "Product Catalogue Album", "Modern e-commerce catalogue layout — 20 pages with product grid, pricing fields, brand story opener, and order form closer.", "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800", ["catalogue", "product", "ecommerce", "print"]); tid += 1;
    let albumTmpl3 = addTemplate(templates, tid, #Albums, "Corporate Annual Report Album", "Professional 30-page annual report design with infographic data pages, executive photo spreads, and shareholder letter layout.", "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800", ["annual-report", "corporate", "infographic", "investor"]); tid += 1;
    ignore addService(services, sid, #Albums, "Albums", "📷", "Beautifully designed photo albums, product catalogues, and corporate publications — print-ready layouts that make memories and brands shine.", [albumTmpl1.id, albumTmpl2.id, albumTmpl3.id]); sid += 1;

    // ── Social Media Posts ──
    let socialTmpl1 = addTemplate(templates, tid, #SocialMediaPost, "Instagram Feed Post Pack", "Set of 9 cohesive square feed posts forming a visual grid on Instagram. Brand palette, consistent typography, and story-driving captions.", "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=800", ["instagram", "feed", "grid", "brand"]); tid += 1;
    let socialTmpl2 = addTemplate(templates, tid, #SocialMediaPost, "Facebook Event Promotion Post", "Attention-grabbing Facebook event post with date/time badge, speaker spotlight layout, and RSVP CTA button design.", "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800", ["facebook", "event", "promotion", "rsvp"]); tid += 1;
    let socialTmpl3 = addTemplate(templates, tid, #SocialMediaPost, "Twitter/X Thread Infographic", "Visually rich thread card pack — up to 10 cards in 1080×1080px, data-driven design for sharing stats, insights, and tips.", "https://images.unsplash.com/photo-1611605698335-8b1569810432?w=800", ["twitter", "thread", "infographic", "data"]); tid += 1;
    ignore addService(services, sid, #SocialMediaPost, "Social Media Posts", "📱", "Platform-native social content that grows your audience — Instagram grids, Facebook promotions, and Twitter infographic thread packs.", [socialTmpl1.id, socialTmpl2.id, socialTmpl3.id]); sid += 1;

    // ── Image Editing ──
    let imgTmpl1 = addTemplate(templates, tid, #ImageEditing, "Portrait Retouching", "High-end portrait retouching: skin smoothing, blemish removal, eye enhancement, and colour-graded look. Delivered in full-res JPEG and TIFF.", "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800", ["portrait", "retouching", "skin", "colour-grade"]); tid += 1;
    let imgTmpl2 = addTemplate(templates, tid, #ImageEditing, "Product Photo Compositing", "Studio-quality product composite: background removal, shadow creation, environment placement, and final colour match for e-commerce listings.", "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800", ["product", "composite", "background-removal", "ecommerce"]); tid += 1;
    let imgTmpl3 = addTemplate(templates, tid, #ImageEditing, "Real Estate Photo Enhancement", "Professional real estate photo edit: sky replacement, interior lighting correction, HDR merge, and virtual staging overlay.", "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800", ["real-estate", "hdr", "sky-replacement", "staging"]); tid += 1;
    ignore addService(services, sid, #ImageEditing, "Image Editing", "🎨", "Pixel-perfect image editing from portrait retouching to product compositing — every photo delivered gallery-ready and brand-consistent.", [imgTmpl1.id, imgTmpl2.id, imgTmpl3.id]); sid += 1;

    // ── Data Entry in Excel ──
    let dataTmpl1 = addTemplate(templates, tid, #DataEntry, "Sales Dashboard Spreadsheet", "Excel sales dashboard with auto-updating charts, KPI summary cards, monthly trend analysis, and conditional formatting for targets.", "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800", ["excel", "dashboard", "sales", "kpi"]); tid += 1;
    let dataTmpl2 = addTemplate(templates, tid, #DataEntry, "Inventory Management Sheet", "Comprehensive Excel inventory tracker with low-stock alerts, supplier lookup tables, FIFO valuation formulas, and printable stock report.", "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800", ["excel", "inventory", "stock", "fifo"]); tid += 1;
    let dataTmpl3 = addTemplate(templates, tid, #DataEntry, "HR Employee Database Template", "Structured employee records spreadsheet with department pivot tables, leave tracker, payroll summary, and protected admin sheets.", "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800", ["excel", "hr", "payroll", "database"]); tid += 1;
    ignore addService(services, sid, #DataEntry, "Data Entry in Excel", "📊", "Clean, accurate Excel spreadsheets — from sales dashboards and inventory trackers to HR databases — structured for clarity and built for scale.", [dataTmpl1.id, dataTmpl2.id, dataTmpl3.id]); sid += 1;

    (sid, tid);
  };
};
