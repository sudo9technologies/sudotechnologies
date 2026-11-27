/**
 * Services Catalog, Time Slots & Typewriter Prompts
 */
window.SudoApp = window.SudoApp || {};

const IMAGES = {
        digital: "https://images.pexels.com/photos/6476254/pexels-photo-6476254.jpeg?auto=compress&cs=tinysrgb&w=800",
        ai: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800",
        app: "https://images.pexels.com/photos/5082579/pexels-photo-5082579.jpeg?auto=compress&cs=tinysrgb&w=800",
        portal: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800",
        website: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800",
        software: "https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=800"
      };

      const TIME_SLOTS = [
        "Today — Morning (10:00 AM – 1:00 PM)",
        "Today — Afternoon (2:00 PM – 5:00 PM)",
        "Today — Evening (5:00 PM – 7:00 PM)",
        "Tomorrow — Morning (10:00 AM – 1:00 PM)",
        "Tomorrow — Afternoon (2:00 PM – 5:00 PM)",
        "Anytime (10:00 AM – 7:00 PM IST)"
      ];

      const TYPEWRITER_ITEMS = [
        {
          category: "Digital Marketing",
          tagline: "More local calls & online orders",
          line: "Rank #1 on Google Maps & bring nearby buyers to your shop every week."
        },
        {
          category: "AI & Calling Assistants",
          tagline: "24/7 voice receptionist & WhatsApp reply",
          line: "Never miss a customer call—our AI Voice Agent books slots & answers queries automatically."
        },
        {
          category: "Mobile Apps",
          tagline: "Android & iOS apps for your store",
          line: "Launch your own Grocery, Pharmacy, Salon, Taxi, or Food Delivery mobile app."
        },
        {
          category: "Billing & Stock Software",
          tagline: "Fast GST bills & live stock alerts",
          line: "Track daily sales, expiry alerts, dealer balances, and low stock in one simple screen."
        }
      ];

      const SERVICES_CATALOG = [
        {
          id: "ai-assistants",
          category: "AI Assistants & Voice Agents",
          name: "AI Assistants (24/7 Website, WhatsApp & App Smart Chat)",
          shortDesc: "Answers customer questions 24/7 in simple English or Telugu on your website, WhatsApp, and app—sharing prices, booking appointments, and saving leads.",
          bullets: [
            "Replies instantly on WhatsApp & your website day and night",
            "Shares price lists, photos, brochures & Google Maps location",
            "Collects customer name, phone & requirement directly into your CRM"
          ],
          aiFeatures: ["AI Assistant", "WhatsApp Auto-Reply"],
          image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.ai
        },
        {
          id: "ai-calling-assistants",
          category: "AI Assistants & Voice Agents",
          name: "AI Calling Assistants (Automated Voice Receptionist & Follow-Up)",
          shortDesc: "Answers incoming calls politely, books clinic or salon appointments, confirms COD orders, and makes automatic follow-up & payment reminder calls.",
          bullets: [
            "Picks up calls 24/7 so you never lose a customer when busy",
            "Books appointments, confirms orders & sends WhatsApp summaries",
            "Makes automated follow-up, feedback & renewal reminder calls"
          ],
          aiFeatures: ["AI Calling Assistant", "24/7 Voice Receptionist"],
          image: "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.ai
        },
        {
          id: "seo-local",
          category: "Digital Marketing Services",
          name: "Search Engine Optimization (SEO & Local Google Ranking)",
          shortDesc: "Helps your shop, clinic, or business appear at the top of Google Search and Google Maps when nearby buyers search for your services.",
          bullets: [
            "Complete Google Business Profile & Maps ranking setup",
            "Keyword pages for Kadapa and surrounding towns",
            "Steady organic calls without paying per click"
          ],
          aiFeatures: ["Local Google #1"],
          image: "https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.digital
        },
        {
          id: "performance-ads",
          category: "Digital Marketing Services",
          name: "Performance Marketing (Google Ads & Meta Paid Campaigns)",
          shortDesc: "Targeted ads on Google, Instagram, and Facebook paired with instant AI Calling Assistant callbacks so every ad enquiry converts fast.",
          bullets: [
            "High-intent Google Search & Instagram/Facebook lead ads",
            "AI Calling Assistant calls new ad leads within seconds",
            "Clear cost-per-lead tracking with zero wasted budget"
          ],
          aiFeatures: ["AI Calling Assistant", "Ad Lead Boost"],
          image: "https://images.pexels.com/photos/6476254/pexels-photo-6476254.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.digital
        },
        {
          id: "social-media",
          category: "Digital Marketing Services",
          name: "Social Media Management & Brand Growth",
          shortDesc: "Keeps your Instagram, Facebook, and YouTube pages active with festive posters, offers, and an AI Assistant that replies to DMs automatically.",
          bullets: [
            "Consistent weekly posts, festival creatives & offer banners",
            "AI Assistant replies instantly to Instagram & Facebook messages",
            "Builds local trust and repeat walk-in customers"
          ],
          aiFeatures: ["AI Assistant"],
          image: "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.digital
        },
        {
          id: "content-reels",
          category: "Digital Marketing Services",
          name: "Content Marketing, Video Reels & Copywriting",
          shortDesc: "Creates engaging short reels, product showcases, and easy-to-read captions that explain your business clearly to everyday buyers.",
          bullets: [
            "Short promotional reels for Instagram, Facebook & YouTube Shorts",
            "Simple, persuasive sales copy in English & regional style",
            "Highlights customer reviews, demos & special offers"
          ],
          aiFeatures: ["Video & Reels"],
          image: "https://images.pexels.com/photos/3379934/pexels-photo-3379934.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.digital
        },
        {
          id: "whatsapp-funnel",
          category: "Digital Marketing Services",
          name: "WhatsApp API & Automated Lead Funnel Marketing",
          shortDesc: "Combines a 24/7 WhatsApp AI Assistant with automated AI Calling follow-ups so new enquiries receive catalogues and confirmation calls instantly.",
          bullets: [
            "Broadcast festival offers & price catalogues safely on WhatsApp",
            "AI Assistant answers FAQs and collects customer orders",
            "AI Calling Assistant follows up with interested buyers"
          ],
          aiFeatures: ["AI Assistant", "AI Calling Assistant"],
          image: "https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.digital
        },
        {
          id: "cro-analytics",
          category: "Digital Marketing Services",
          name: "Conversion Rate Optimization (CRO) & Analytics Audits",
          shortDesc: "Finds where visitors drop off on your website or landing pages and upgrades buttons, forms, and speed so more visitors call or buy.",
          bullets: [
            "Full page speed, mobile usability & checkout audit",
            "Clear WhatsApp & one-tap call buttons for higher conversion",
            "Plain-language monthly visitor and enquiry report"
          ],
          aiFeatures: ["Growth Audit"],
          image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.digital
        },
        {
          id: "ecommerce-app",
          category: "App Development Services",
          name: "E-commerce Shopping Website & App Development Service",
          shortDesc: "Complete online store & mobile app with UPI/COD payments, 24/7 AI Assistant product help, and AI Calling COD order confirmations.",
          bullets: [
            "Android, iOS & web storefront with easy product catalog",
            "Built-in AI Assistant helps shoppers pick sizes & track orders",
            "AI Calling Assistant verifies Cash-on-Delivery orders automatically"
          ],
          aiFeatures: ["AI Assistant", "AI Calling Assistant"],
          image: "https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.app
        },
        {
          id: "grocery-app",
          category: "App Development Services",
          name: "Grocery Delivery App Development Service",
          shortDesc: "Lets local families order daily groceries in minutes with an in-app AI Assistant for quick basket reorders and AI Calling delivery alerts.",
          bullets: [
            "Category shelves, weight variants, offers & delivery slots",
            "AI Assistant lets customers reorder last week's list in one tap",
            "AI Calling Assistant notifies customers when rider arrives"
          ],
          aiFeatures: ["AI Assistant", "AI Calling Assistant"],
          image: "https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.app
        },
        {
          id: "ondemand-app",
          category: "App Development Services",
          name: "On-Demand App Development Service",
          shortDesc: "Connects households with electricians, plumbers, AC technicians, and cleaners via app or an AI Calling Assistant that dispatches nearby staff.",
          bullets: [
            "Instant service booking with live technician tracking",
            "AI Assistant & AI Calling Assistant capture repair issues over phone/chat",
            "Digital invoices, ratings & partner payout dashboard"
          ],
          aiFeatures: ["AI Assistant", "AI Calling Assistant"],
          image: "https://images.pexels.com/photos/4246120/pexels-photo-4246120.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.app
        },
        {
          id: "astrology-app",
          category: "App Development Services",
          name: "Astrology Booking App Development Service",
          shortDesc: "Allows users to book live call/chat consultations, share birth details with a guided AI Assistant, and recharge wallets securely.",
          bullets: [
            "Per-minute call, chat & video consultation billing",
            "AI Assistant collects birth date, time & place before consultation",
            "Astrologer availability calendar & instant payout wallet"
          ],
          aiFeatures: ["AI Assistant"],
          image: "https://images.pexels.com/photos/7130560/pexels-photo-7130560.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.app
        },
        {
          id: "salon-app",
          category: "App Development Services",
          name: "Beauty Salon Appointment Booking App Development Service",
          shortDesc: "Lets clients book parlor & grooming slots via app or AI Calling Assistant without waiting on busy lines, plus automatic visit reminders.",
          bullets: [
            "Stylist selection, service packages & zero-wait slot booking",
            "AI Calling Assistant answers parlor calls & books appointments 24/7",
            "Automated WhatsApp & voice reminders reduce no-shows"
          ],
          aiFeatures: ["AI Assistant", "AI Calling Assistant"],
          image: "https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.app
        },
        {
          id: "erp-software",
          category: "App Development Services",
          name: "ERP Software Development Service",
          shortDesc: "Unifies billing, stock, purchase, HR, and daily accounts into one clean app—with an AI Assistant for instant sales & stock summaries.",
          bullets: [
            "GST invoicing, multi-godown stock & supplier ledger in one place",
            "Ask the AI Assistant for today's sales, profit, or low-stock items",
            "Role-based access for cashiers, managers & owners"
          ],
          aiFeatures: ["AI Assistant"],
          image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.software
        },
        {
          id: "fitness-app",
          category: "App Development Services",
          name: "Fitness App Development Service",
          shortDesc: "Helps gyms and trainers share workout plans, track member attendance, answer diet FAQs via AI Assistant, and send AI Calling renewal alerts.",
          bullets: [
            "Custom workout videos, diet charts & BMI progress tracking",
            "AI Assistant answers member schedule & nutrition questions",
            "AI Calling Assistant reminds members before membership expiry"
          ],
          aiFeatures: ["AI Assistant", "AI Calling Assistant"],
          image: "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.app
        },
        {
          id: "job-portal-app",
          category: "App Development Services",
          name: "Job Portal App Development Service",
          shortDesc: "Connects local employers and job seekers, using an AI Assistant to match resumes and an AI Calling Assistant to pre-screen candidates.",
          bullets: [
            "One-tap resume upload, city filters & employer job posting",
            "AI Assistant matches candidates to matching local openings",
            "AI Calling Assistant conducts initial screening & schedules interviews"
          ],
          aiFeatures: ["AI Assistant", "AI Calling Assistant"],
          image: "https://images.pexels.com/photos/5439381/pexels-photo-5439381.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.app
        },
        {
          id: "mlm-binary",
          category: "App Development Services",
          name: "MLM Binary Plan Website & App Development Service",
          shortDesc: "Automates left-right team genealogy, pair-matching income calculations, e-pin generation, and member wallet withdrawals accurately.",
          bullets: [
            "Visual binary tree, automated pair matching & capping rules",
            "Instant member e-wallet, TDS/admin deductions & payout reports",
            "Mobile-friendly member dashboard with referral links"
          ],
          aiFeatures: ["Automated Payouts"],
          image: "https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.app
        },
        {
          id: "mlm-generation",
          category: "App Development Services",
          name: "MLM Generation Plan Website & App Development Service",
          shortDesc: "Tracks multi-level team hierarchy, rank achievements, level commissions, and monthly business volume statements without spreadsheets.",
          bullets: [
            "Unlimited depth generation tree & rank upgrade automation",
            "Clear level-wise bonus breakdown & downloadable statements",
            "Admin control panel for plans, KYC & payout approvals"
          ],
          aiFeatures: ["Multi-Level Engine"],
          image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.app
        },
        {
          id: "mlm-matrix",
          category: "App Development Services",
          name: "MLM Matrix Plan Website & App Development Service",
          shortDesc: "Manages fixed-width matrix cycles (such as 2x2, 3x3, or 5x5), spillover placement, board upgrades, and automated bonus distribution.",
          bullets: [
            "Configurable matrix width & depth with auto-spillover logic",
            "Real-time board completion alerts & member wallet credits",
            "Complete audit trail and secure member KYC verification"
          ],
          aiFeatures: ["Matrix Automation"],
          image: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.app
        },
        {
          id: "mlm-product",
          category: "App Development Services",
          name: "MLM Product Based Plan Website & App Development Service",
          shortDesc: "Connects product purchases and repurchase BV/PV points directly to distributor commissions, stock dispatch, and GST invoices.",
          bullets: [
            "Integrated e-commerce cart with BV/PV point calculation",
            "Franchise & stockist inventory tracking with GST billing",
            "Automated repurchase bonuses and rank rewards"
          ],
          aiFeatures: ["BV/PV Commerce"],
          image: "https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.app
        },
        {
          id: "dating-app",
          category: "App Development Services",
          name: "Online Dating App Development Service",
          shortDesc: "Modern matchmaking mobile app with verified profiles, interest filters, real-time private chat, and premium membership subscriptions.",
          bullets: [
            "Swipe/discover profiles with location & interest matching",
            "Photo verification, block/report safety & private messaging",
            "In-app subscription tiers and profile boost monetization"
          ],
          aiFeatures: ["Smart Matching"],
          image: "https://images.pexels.com/photos/5082579/pexels-photo-5082579.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.app
        },
        {
          id: "pharmacy-app",
          category: "App Development Services",
          name: "Online Pharmacy App Development Service",
          shortDesc: "Lets patients upload doctor prescriptions, check medicine stock with an AI Assistant, and receive AI Calling monthly refill reminders.",
          bullets: [
            "Easy camera prescription upload & medicine substitute search",
            "AI Assistant answers dosage timing & order status questions",
            "AI Calling Assistant reminds chronic patients for monthly refills"
          ],
          aiFeatures: ["AI Assistant", "AI Calling Assistant"],
          image: "https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.app
        },
        {
          id: "ott-app",
          category: "App Development Services",
          name: "OTT App Development Service",
          shortDesc: "Streams regional movies, web series, devotional channels, or coaching classes smoothly with adaptive video quality and subscriptions.",
          bullets: [
            "Fast adaptive streaming for mobile, web & smart TV screens",
            "Monthly/yearly subscription plans, rentals & trailer previews",
            "Admin CMS to upload episodes, banners & categories easily"
          ],
          aiFeatures: ["HD Streaming"],
          image: "https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.app
        },
        {
          id: "taxi-app",
          category: "App Development Services",
          name: "Taxi Booking App Development Service",
          shortDesc: "Lets riders book cabs or autos via app or phone call through an AI Calling Assistant that captures pickup & drop locations automatically.",
          bullets: [
            "Live GPS map, fare estimator, driver app & SOS safety button",
            "AI Calling Assistant books rides for callers who prefer phone booking",
            "Outstation, local hourly rental & airport trip packages"
          ],
          aiFeatures: ["AI Calling Assistant"],
          image: "https://images.pexels.com/photos/1521580/pexels-photo-1521580.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.app
        },
        {
          id: "food-delivery-app",
          category: "App Development Services",
          name: "Food Delivery App Development Service",
          shortDesc: "Brings your restaurant or cloud kitchen online with menu customization, live rider tracking, AI Assistant ordering, and AI Calling updates.",
          bullets: [
            "Customer app, restaurant kitchen panel & delivery rider app",
            "AI Assistant helps hungry diners customize combos & offers",
            "AI Calling Assistant handles phone orders & doorstep alerts"
          ],
          aiFeatures: ["AI Assistant", "AI Calling Assistant"],
          image: "https://images.pexels.com/photos/4393426/pexels-photo-4393426.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.app
        },
        {
          id: "b2b-portal",
          category: "Portal Development Services",
          name: "B2B E-Commerce Portal Development Service",
          shortDesc: "Built for wholesalers and manufacturers to take bulk orders with tiered trade pricing, GST invoices, and a 24/7 AI Assistant for bulk quotes.",
          bullets: [
            "MOQ rules, wholesale slab pricing & credit limit management",
            "24/7 AI Assistant answers bulk stock & pricing queries instantly",
            "Repeat order sheets for retail shopkeepers & distributors"
          ],
          aiFeatures: ["AI Assistant"],
          image: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.portal
        },
        {
          id: "news-portal",
          category: "Portal Development Services",
          name: "News Portal Development Service",
          shortDesc: "Fast, mobile-first digital newspaper and media portal allowing reporters to publish breaking news, videos, and e-papers in seconds.",
          bullets: [
            "District/category sections, live breaking ticker & video embeds",
            "Google News-ready SEO structure & fast mobile page loading",
            "Ad banner slots and reporter submission approval workflow"
          ],
          aiFeatures: ["Fast Media CMS"],
          image: "https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.portal
        },
        {
          id: "classified-website",
          category: "Website Designing Services",
          name: "Classified Ads Website Designing Service",
          shortDesc: "Clean local buy/sell, vehicle, rental, and services directory with featured ad packages and an AI Assistant that helps buyers filter listings.",
          bullets: [
            "Easy ad posting with photos, location filters & verified phone badges",
            "AI Assistant helps visitors quickly find matching local listings",
            "Paid featured/top-ad upgrades for portal monetization"
          ],
          aiFeatures: ["AI Assistant"],
          image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.website
        },
        {
          id: "event-booking-website",
          category: "Website Designing Services",
          name: "Event Booking Website Designing Service",
          shortDesc: "Sells concert, workshop, expo, and wedding passes online with QR tickets, AI Assistant attendee help, and AI Calling RSVP confirmations.",
          bullets: [
            "Tiered ticket passes, promo codes & instant WhatsApp QR tickets",
            "AI Assistant answers venue, timing & parking questions 24/7",
            "AI Calling Assistant confirms VIP guest & delegate attendance"
          ],
          aiFeatures: ["AI Assistant", "AI Calling Assistant"],
          image: "https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.website
        },
        {
          id: "realestate-website",
          category: "Website Designing Services",
          name: "Real Estate Property Listing Website Designing Service",
          shortDesc: "Showcases open plots, apartments, and commercial spaces with an AI Assistant that qualifies buyer budgets and an AI Calling site-visit scheduler.",
          bullets: [
            "Interactive layout maps, floor plans, EMI calculator & video tours",
            "AI Assistant captures buyer budget, plot size & preferred area",
            "AI Calling Assistant calls interested buyers to book site visits"
          ],
          aiFeatures: ["AI Assistant", "AI Calling Assistant"],
          image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.website
        },
        {
          id: "inventory-software",
          category: "Software Development Services",
          name: "Inventory Management Software Development Service",
          shortDesc: "Tracks every item coming in and going out across your shop or warehouse with barcode billing, batch expiry alerts, and low-stock warnings.",
          bullets: [
            "Barcode scan billing, batch/expiry tracking & stock valuation",
            "Instant low-stock alerts so fast-moving items never run out",
            "Simple daily profit, purchase & GST summary reports"
          ],
          aiFeatures: ["Smart Stock Alerts"],
          image: "https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.software
        },
        {
          id: "subscription-software",
          category: "Software Development Services",
          name: "Subscription-Based Business Software Development Service",
          shortDesc: "Automates recurring billing for milk/water delivery, broadband, coaching, or SaaS plans with WhatsApp pay links and AI Calling renewal calls.",
          bullets: [
            "Daily, monthly & yearly recurring plans with pause/resume options",
            "Automated UPI payment links & GST receipt generation",
            "AI Calling Assistant reminds customers politely before due dates"
          ],
          aiFeatures: ["AI Calling Assistant"],
          image: "https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.software
        },
        {
          id: "crm-service",
          category: "Management Services",
          name: "Customer Relationship Management Service",
          shortDesc: "Organizes every phone, WhatsApp, and website lead in one pipeline—with built-in AI Assistants and AI Calling Assistants for automatic follow-ups.",
          bullets: [
            "Hot, Warm & Cold lead tracking with staff task reminders",
            "AI Assistant captures and qualifies incoming web & WhatsApp leads",
            "AI Calling Assistant makes scheduled follow-up calls automatically"
          ],
          aiFeatures: ["AI Assistant", "AI Calling Assistant"],
          image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.software
        },
        {
          id: "dealer-distributor",
          category: "Management Services",
          name: "Dealer & Distributor Management System Service",
          shortDesc: "Helps manufacturers and wholesalers manage dealer orders, credit limits, schemes, and automated AI Calling weekly stock order collection.",
          bullets: [
            "Territory-wise dealer ordering, scheme discounts & ledger balance",
            "AI Assistant shares latest rate lists & dispatch status with dealers",
            "AI Calling Assistant calls dealers weekly to collect restock orders"
          ],
          aiFeatures: ["AI Assistant", "AI Calling Assistant"],
          image: "https://images.pexels.com/photos/4481326/pexels-photo-4481326.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.software
        },
        {
          id: "logistics-transport",
          category: "Management Services",
          name: "Logistics & Transport Management System Service",
          shortDesc: "Manages fleet trips, LR/bilti receipts, fuel logs, and uses an AI Calling Assistant to verify driver check-ins and delivery confirmations.",
          bullets: [
            "Trip sheet, LR generation, freight billing & vehicle maintenance logs",
            "AI Calling Assistant confirms loading & unloading status with drivers",
            "Real-time customer delivery alerts via WhatsApp & SMS"
          ],
          aiFeatures: ["AI Calling Assistant"],
          image: "https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.software
        },
        {
          id: "vendor-management",
          category: "Management Services",
          name: "Vendor Management System Service",
          shortDesc: "Keeps supplier contacts, rate comparisons, purchase orders, GRN receipts, and pending vendor payments organized in one clear dashboard.",
          bullets: [
            "Compare quotes from multiple suppliers before placing POs",
            "Track partial deliveries, quality checks & return notes",
            "Clear pending payment calendar so supplier accounts stay accurate"
          ],
          aiFeatures: ["Procurement Control"],
          image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.software
        },
        {
          id: "b2b-marketplace",
          category: "Additional Listed Services",
          name: "B2B Marketplace Platform Development Service",
          shortDesc: "Multi-vendor trade marketplace connecting verified manufacturers and business buyers with RFQ quotes and an AI Assistant buyer-seller matcher.",
          bullets: [
            "Seller storefronts, verified GST badges & bulk RFQ quote system",
            "AI Assistant matches buyer requirements with top matching sellers",
            "Commission management, escrow/milestone payments & dispute logs"
          ],
          aiFeatures: ["AI Assistant"],
          image: "https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.portal
        },
        {
          id: "doctor-appointment",
          category: "Additional Listed Services",
          name: "Doctor Appointment Booking App Development Service",
          shortDesc: "Lets patients book clinic & hospital tokens via app or a 24/7 AI Calling Assistant receptionist, reducing front-desk calls and waiting room crowding.",
          bullets: [
            "Doctor-wise OP slots, live token queue & digital prescription history",
            "24/7 AI Calling Assistant answers clinic calls & books patient tokens",
            "Automated WhatsApp & voice reminders before consultation time"
          ],
          aiFeatures: ["AI Assistant", "AI Calling Assistant"],
          image: "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=800",
          fallbackImage: IMAGES.app
        }
      ];

window.SudoApp.data = {
  IMAGES,
  TIME_SLOTS,
  TYPEWRITER_ITEMS,
  SERVICES_CATALOG
};
