export type ServiceTier = 'foundational' | 'growth' | 'optional';

export interface CustomerJourneyStep {
  stage:
    | 'Existing Problem'
    | 'Rex Media Solution'
    | 'Customer Improvement'
    | 'Business Improvement'
    | 'Financial Opportunity'
    | 'Owner Benefit';
  title: string;
  detail: string;
}

export interface ServiceJustification {
  id: string;
  code: string;
  stationName: string;
  stationMetaphor: string;
  name: string;
  tier: ServiceTier;
  tierReason: string;
  shortHook: string;
  ctaLabel: string;
  monthlyFeePkr: number;
  deliverables: string[];
  rexMediaManages: string[];
  problemAddressedSummary: string;
  priorityIds: string[];
  connectedServiceIds: string[];
  ecosystemRole: string;
  A_currentProblem: string;
  B_whyNecessary: string;
  C_costOfInaction: string;
  D_proposedSolution: string;
  E_immediateImprovements: string[];
  F_customerBenefits: string[];
  G_businessBenefits: string[];
  H_financialBenefits: string;
  I_operationalBenefits: string[];
  J_timeSavingsPeaceOfMind: string;
  K_measurableIndicators: string[];
  L_longTermValue: string;
  journeyImpact: CustomerJourneyStep[];
}

export interface OwnerPriority {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  strategicFocus: string;
  recommendedServiceIds: string[];
  highlightedStationIds: string[];
}

export interface TransformationDimension {
  id: string;
  area: string;
  currentSituation: string;
  proposedImprovement: string;
  whyItMatters: string;
  potentialBusinessBenefit: string;
  potentialOperationalBenefit: string;
  evidenceTag: string;
}

export interface CompetitorBenchmark {
  id: string;
  name: string;
  positioning: string;
  digitalStrength: string;
  bookingFriction: string;
  khansamaaOpportunity: string;
}

export interface OperatingModelOption {
  id: string;
  name: string;
  suitabilityNote: string;
  coordination: string;
  creativeConsistency: string;
  strategicAlignment: string;
  technicalCapability: string;
  managementWorkload: string;
  accountability: string;
  reporting: string;
  scalability: string;
  flexibility: string;
  operationalComplexity: string;
}

export interface ReportingMetric {
  id: string;
  name: string;
  category: string;
  whatItMeasures: string;
  whyItMatters: string;
  ownerObjectiveLink: string;
  optimizationUse: string;
  dataSourceRequired: string;
}

export interface RoadmapPhase {
  phase: string;
  window: string;
  title: string;
  focus: string;
  milestones: string[];
}

export const AGENCY_CONTACT = {
  name: 'Rex Media',
  platformName: 'Rex Unfold',
  email: 'hello@rexmedia.ae',
  phoneDisplay: '+923102908090',
  phoneUri: 'tel:+923102908090',
  whatsappNumber: '923102908090',
  website: 'https://rexmedia.ae',
  websiteDisplay: 'rexmedia.ae',
  subdomain: 'khansama.rexmedia.ae',
};

export const AGENCY_LOGO_URL = '/assets/aistudio/IMG_8489_da13add6.jpeg';

export const CHAPTER_ONE_HOOK =
  'Rich Heritage Recipes and Packed Weekends. So Why Are Weekday Tables Still Quiet?';

export const KHANSAMAA_PROFILE = {
  brandName: 'Khansamaa Restaurant',
  shortName: 'Khansamaa',
  industry: 'Mughlai & Pakistani Fine Dining · Heritage Restaurant',
  tagline: 'Where Desi Soul Meets Fine Dining · Traditional Pakistani Flavours, Thoughtfully Served.',
  instagramHandle: '@khansamaarestaurant',
  instagramUrl: 'https://www.instagram.com/khansamaarestaurant/',
  branch1: 'Gulshan e Iqbal Flagship · No. 24, 2nd Floor, FL 2/1, Block No. 4, KDA Scheme · 6:00 PM to 2:00 AM',
  branch2: 'Maskan Dining Showcase · Celebrations & Group Events · Up to 100 Guests Dine In',
  address: 'No. 24, 2nd Floor, FL 2/1, Block No. 4, KDA Scheme, Gulshan e Iqbal, Karachi',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Khansamaa+Restaurant+Block+4+KDA+Scheme+Gulshan+e+Iqbal+Karachi',
  hours: '6:00 PM to 2:00 AM',
  venuePhone: '0325 7224565',
  capacity: '100 Persons (Dine In & Celebrations)',
  observedAudit: {
    posts: 47,
    followers: 1762,
    following: 2,
    peakReels: '199K (Cheese Handi Flambé) · 191K (Creator Table Review) · 84.1K (Live Grill)',
    lowReels: '743 · 966 · 1,212 · 1,214 · 1,502 · 1,709 · 1,825 views',
    highlightsCount: 2,
    highlightNames: ["Rice Platter's", 'Menu'],
    profileLinkDestination: 'No website or ordering landing page in bio (links only to Facebook)',
    platterPriceRangePkr: 'PKR 1,299 (Classic) to PKR 6,499 (Shahi Platter, Serves 5 to 6)',
    celebrationPackages:
      'Classic (2 to 5 guests: Rs. 15,000 to 25,000) · Deluxe (6 to 10: Rs. 15,000 to 20,000) · Premium (15 to 20: Rs. 20,000+)',
  },
};

export const GENERATED_MEDIA = {
  diningHero: '/src/assets/images/khansamaa_dining_hero_1797093587040.jpg',
  shahiPlatter: '/src/assets/images/khansamaa_shahi_platter_1797093587906.jpg',
  handiFlambe: '/src/assets/images/khansamaa_handi_flambe_1797093590210.jpg',
};

export interface ObservedAuditFinding {
  id: string;
  category: string;
  metric: string;
  caption: string;
  observation: string;
}

export const OBSERVED_INSTAGRAM_EVIDENCE: ObservedAuditFinding[] = [
  {
    id: 'followerBenchmark',
    category: 'Six Month Campaign Gap',
    metric: '1,762 vs. 3,000 to 4,000',
    caption: 'Unoptimized Six Month Growth Baseline',
    observation:
      'After six months of past campaigns, a restaurant at Khansamaa’s caliber should sit between 3,000 and 4,000 followers. Sitting at 1,762 signals campaigns launched without scroll stop hooks, cohesive positioning, or landing page routing.',
  },
  {
    id: 'profileAlignment',
    category: 'Identity & Alignment',
    metric: 'Tilted Avatar · Scattered Grid',
    caption: 'Off Center Logo, Tiny Copy & Aspect Ratios',
    observation:
      'Your Instagram profile picture sits noticeably tilted toward the left with zero visual alignment across the grid. Posts like "Diwali at Khansama" use tiny unreadable text, while "Planning a Celebration" mixes oversized elements and unoptimized aspect ratios.',
  },
  {
    id: 'productionStandards',
    category: 'Production Polish',
    metric: 'Shaky Reels & AI Posters',
    caption: 'Handheld Camera Shake, "Coming Soon" & AI Graphics',
    observation:
      'Visibly AI generated posters look low grade against a fine dining room, the "Coming Soon" construction reel felt unpolished for a flagship brand, and recent reels suffer heavy handheld camera shake instead of stabilized culinary cinematography.',
  },
  {
    id: 'cadenceAndCollabs',
    category: 'Publishing Rhythm',
    metric: '12 Reels + 8 to 10 Posts / Mo',
    caption: 'Erratic Cadence & Single Sitting Collab Dumps',
    observation:
      'Brief consistency in late October (Oct 24, 26, 28, 30, 31) shifted into multi day gaps, triple uploads on December 7th, and accepting collaborations all in one sitting. Keep your effective micro influencer strategy active while publishing original reels every other day (~12 Reels and 8 to 10 static posts monthly).',
  },
  {
    id: 'adScrollHooks',
    category: 'Ad Hook Psychology',
    metric: 'First 3 Second Hook Gap',
    caption: 'Ads Missing 3 Second Scroll Stop Hooks & Offers',
    observation:
      'Previously run Meta ads pack tiny illegible copy onto cluttered frames without a compelling three second visual hook or clear dining offer to draw a scrolling guest’s attention.',
  },
  {
    id: 'zeroLandingFunnel',
    category: 'Conversion Funnel',
    metric: 'No Bio Website or Funnel',
    caption: 'Zero Website Link, Landing Pages or Funnel Architecture',
    observation:
      'Instagram bio lacks a website URL and routes only to Facebook, with zero dedicated landing page architecture to convert ad viewers and reel watchers directly into online platter orders and table bookings.',
  },
];

export const DIRECT_RIVALS: CompetitorBenchmark[] = [
  {
    id: 'lalqila',
    name: 'LalQila Restaurant',
    positioning: 'Heritage Mughlai buffet and group celebration dining',
    digitalStrength: 'Clear web reservation portal and recognizable family event positioning across Karachi.',
    bookingFriction: 'Large format buffet structure lacks intimate customized platter storytelling.',
    khansamaaOpportunity:
      'Capture families seeking attentive table service, a la carte Shahi Platters, and bespoke decor for 10 to 100 guests.',
  },
  {
    id: 'kababjees',
    name: 'Kababjees',
    positioning: 'High volume family BBQ and weekend gathering destination',
    digitalStrength: 'High publishing cadence, active search footprint, and instant menu accessibility.',
    bookingFriction: 'Busy high noise floor environment with less bespoke anniversary or bridal decor intimacy.',
    khansamaaOpportunity:
      'Win guests in Gulshan e Iqbal who want refined emerald and brass ambiance paired with fast digital reservation.',
  },
  {
    id: 'bbqtonight',
    name: 'BBQ Tonight',
    positioning: 'Established Pakistani BBQ heritage flagship',
    digitalStrength: 'Strong brand recall and streamlined online ordering across signature grills.',
    bookingFriction: 'Longer travel distance from Gulshan e Iqbal and Maskan neighborhoods.',
    khansamaaOpportunity:
      'Own the neighborhood "royal desi fine dining near Gulshan" search intent with Maps clarity.',
  },
  {
    id: 'shaheenshinwari',
    name: 'Shaheen Shinwari',
    positioning: 'Karhai, mutton ribs, and traditional meat platter spot',
    digitalStrength: 'Strong word of mouth around meat cuts and straightforward pricing.',
    bookingFriction: 'Casual seating setup without curated bridal shower or milestone decor packages.',
    khansamaaOpportunity:
      'Convert quality meat and karhai lovers upgrading for family birthdays, dinners, and special occasions.',
  },
  {
    id: 'sajjad',
    name: 'Sajjad Restaurant',
    positioning: 'Group platter dining and large family dinner gatherings',
    digitalStrength: 'Consistent family platter visual framing and group capacity messaging.',
    bookingFriction: 'Less central to Gulshan e Iqbal KDA Scheme Block 4 evening footfall.',
    khansamaaOpportunity:
      'Pair Khansamaa’s 6:00 PM to 2:00 AM Gulshan convenience with crisp celebration packages and direct platters.',
  },
];

export const OWNER_PRIORITIES: OwnerPriority[] = [
  {
    id: 'fillWeeknights',
    label: 'Fill Weeknight Dine In Tables (6 PM to 2 AM)',
    shortLabel: 'Fill Weeknights',
    description: 'Increase steady Monday through Thursday evening covers across the 100 seat Gulshan dining room.',
    strategicFocus:
      'Prioritizing local Google Maps discovery in Gulshan e Iqbal and frictionless table reservation so evening diners choose Khansamaa on weeknights, not only weekends.',
    recommendedServiceIds: ['localDiscovery', 'bookingPortal', 'visualBrand', 'dishStudio'],
    highlightedStationIds: ['localDiscovery', 'bookingPortal', 'visualBrand'],
  },
  {
    id: 'bookCelebrations',
    label: 'Book More 10 to 100 Guest Celebrations & Decor Packages',
    shortLabel: 'Celebration Bookings',
    description: 'Turn birthdays, bridal showers, and family dinners into predictable advance reservations.',
    strategicFocus:
      'Replacing dense celebration posters with an interactive booking portal and targeted Gulshan family campaigns for 10 to 100 guest events.',
    recommendedServiceIds: ['metaAds', 'bookingPortal', 'dishStudio', 'whatsappFlow'],
    highlightedStationIds: ['metaAds', 'bookingPortal', 'dishStudio'],
  },
  {
    id: 'directDelivery',
    label: 'Increase Direct Platter & Handi Delivery Orders',
    shortLabel: 'Direct Delivery',
    description: 'Drive higher margin direct platter orders via WhatsApp and web without marketplace commissions.',
    strategicFocus:
      'Making Khansamaa’s BBQ Rice Platters and signature Handis effortless to browse and order directly, keeping full margin inside the kitchen.',
    recommendedServiceIds: ['whatsappFlow', 'bookingPortal', 'metaAds', 'executiveAnalytics'],
    highlightedStationIds: ['whatsappFlow', 'bookingPortal', 'metaAds'],
  },
  {
    id: 'convertViralViews',
    label: 'Turn Viral Reel Views (199K) Into Paying Diners',
    shortLabel: 'Convert Reel Reach',
    description: 'Bridge the gap between high view food reels and actual followers, clicks, and booked tables.',
    strategicFocus:
      'Aligning visual production around signature dishes (Cheese Handi, Mutton Raan, Shahi Platter) and routing every viral hook into a clean digital menu.',
    recommendedServiceIds: ['dishStudio', 'visualBrand', 'bookingPortal', 'reputationRetention'],
    highlightedStationIds: ['dishStudio', 'visualBrand', 'bookingPortal'],
  },
  {
    id: 'gulshanSearch',
    label: 'Stand Out in Gulshan e Iqbal Search & Maps',
    shortLabel: 'Local Maps & Search',
    description: 'Help nearby diners easily discover and navigate to the 2nd floor KDA Scheme dining room.',
    strategicFocus:
      'Strengthening Google Business Profile, 2nd floor entrance guidance, and diner review velocity so intent driven guests arrive smoothly.',
    recommendedServiceIds: ['localDiscovery', 'reputationRetention', 'bookingPortal'],
    highlightedStationIds: ['localDiscovery', 'reputationRetention'],
  },
  {
    id: 'ownerTime',
    label: 'Save Owner Time & Eliminate Vendor Chasing',
    shortLabel: 'Owner Peace of Mind',
    description: 'Move shoots, flyer edits, ad accounts, and reporting out of your daily operational plate.',
    strategicFocus:
      'Consolidating creative production, menu updates, ad management, and executive KPI reporting under one accountable partner.',
    recommendedServiceIds: ['executiveAnalytics', 'visualBrand', 'whatsappFlow', 'dishStudio'],
    highlightedStationIds: ['executiveAnalytics', 'visualBrand', 'whatsappFlow'],
  },
];

export const SERVICES_DATA: ServiceJustification[] = [
  {
    id: 'visualBrand',
    code: '01',
    stationName: 'Brass Cloche & Heritage Emblem',
    stationMetaphor: 'Brand Identity & Feed Cohesion',
    name: 'Heritage Brand Identity & Visual Direction',
    tier: 'foundational',
    monthlyFeePkr: 25000,
    tierReason:
      'Foundational because Khansamaa’s physical emerald and brass dining room already commands respect in person, yet mismatched flyers and off brand creator thumbnails weaken that first impression online.',
    shortHook: 'Make every graphic, highlight, and story match the calibre of your dining room.',
    ctaLabel: 'Why This Matters for Khansamaa',
    problemAddressedSummary: 'Left tilted profile avatar, AI posters, "Diwali at Khansama" tiny copy, and broken ratios.',
    deliverables: ['Centered avatar & grid alignment', 'Editorial menu & event templates', 'Brand visual & aspect standards guide'],
    rexMediaManages: [
      'Centering the left tilted profile picture and aligning every grid cover and aspect ratio cleanly',
      'Replacing obvious AI generated flyers, tiny "Diwali at Khansama" type, and imbalanced "Planning a Celebration" layouts',
      'Restructuring Story Highlights (Menu, Platters, Celebrations, Directions) without typos',
    ],
    priorityIds: ['fillWeeknights', 'convertViralViews', 'ownerTime'],
    connectedServiceIds: ['dishStudio', 'bookingPortal', 'metaAds'],
    ecosystemRole: 'Brings immediate visual alignment so the entire profile reflects true fine dining stature.',
    A_currentProblem:
      'Observed on @khansamaarestaurant: the profile avatar sits noticeably tilted toward the left, several posts look visibly AI generated, "Diwali at Khansama" sets copy too small to read mid scroll, "Planning a Celebration" mixes uneven text sizes with broken aspect ratios, and highlights carry typos like "Rice Platter\'s".',
    B_whyNecessary:
      'Families spending PKR 2,199 to 6,499 on platters or Rs. 15,000 to 25,000+ on group decor judge hospitality quality in three seconds before ever climbing to your 2nd floor dining room.',
    C_costOfInaction:
      'A scattered grid with AI posters and crooked profile alignment makes a flagship venue look amateur online and holds follower growth below the 3,000 to 4,000 benchmark.',
    D_proposedSolution:
      'Rex Media brings full visual alignment across @khansamaarestaurant: recentering the profile emblem, outlawing low grade AI graphics, enforcing readable mobile typography, setting proper aspect ratios, and launching unified emerald and brass brand templates.',
    E_immediateImprovements: [
      'Centered circular profile avatar and corrected Story Highlights with crisp navigation.',
      'Readable platter and celebration layouts replacing tiny flyer text and mismatched proportions.',
      'Consistent color, aspect ratio, and fine dining typography discipline across every post.',
    ],
    F_customerBenefits: [
      'Guests immediately recognize Khansamaa’s fine dining atmosphere and celebration elegance.',
      'Platter pricing and serving counts become effortless to read on mobile phones.',
    ],
    G_businessBenefits: [
      'Stronger differentiation from noisy casual eateries along Maskin and Gulshan e Iqbal.',
      'Protects premium menu pricing power without relying on constant discount graphics.',
    ],
    H_financialBenefits:
      'Clear visual authority supports demand for higher check group platters (Shahi Platter PKR 6,499) and milestone decor bookings rather than competing strictly on low ticket meals. Outcomes depend on kitchen consistency.',
    I_operationalBenefits: [
      'Zero last minute scrambling for Ramadan, Eid, Winter Decor, or weekend event posters.',
    ],
    J_timeSavingsPeaceOfMind:
      'Instead of briefing freelancers post by post, you approve a cohesive monthly visual batch in minutes while retaining full approval authority.',
    K_measurableIndicators: [
      'Profile visits to link click conversion rate.',
      'Post saves and shares on platter and celebration carousels.',
    ],
    L_longTermValue:
      'Builds an enduring, recognizable Karachi hospitality brand asset that strengthens every ad and creator mention.',
    journeyImpact: [
      {
        stage: 'Existing Problem',
        title: 'Mixed Visual Signals',
        detail: 'Dense flyer text and off brand thumbnails hide Khansamaa’s true fine dining ambiance.',
      },
      {
        stage: 'Rex Media Solution',
        title: 'Unified Heritage Design System',
        detail: 'Editorial emerald and brass templates, corrected highlights, and clear platter storytelling.',
      },
      {
        stage: 'Customer Improvement',
        title: 'Immediate Trust on Sight',
        detail: 'Families immediately feel confident hosting birthdays and dinners at your venue.',
      },
      {
        stage: 'Business Improvement',
        title: 'Premium Positioning',
        detail: 'Separates Khansamaa from crowded casual BBQ stalls in Gulshan.',
      },
      {
        stage: 'Financial Opportunity',
        title: 'Protected Group Check Size',
        detail: 'Supports demand for higher margin Shahi Platters and Celebration packages.',
      },
      {
        stage: 'Owner Benefit',
        title: 'No Graphic Back and Forth',
        detail: 'Cohesive monthly design cadence reviewed cleanly without ad hoc edits.',
      },
    ],
  },
  {
    id: 'dishStudio',
    code: '02',
    stationName: 'Flambéed Clay Handi',
    stationMetaphor: 'Signature Culinary Reels & Production',
    name: 'Dining Room Reels & Signature Dish Studio',
    tier: 'foundational',
    monthlyFeePkr: 30000,
    tierReason:
      'Foundational because stabilized, professionally shot original content must replace shaky handheld reels, unpolished construction clips, and erratic Dec 7th batch drops.',
    shortHook: 'Stabilized original Reels every other day (~12 Reels & 8 to 10 original static posts monthly).',
    ctaLabel: 'Why This Matters for Khansamaa',
    problemAddressedSummary: 'Shaky camera reels, unpolished "Coming Soon" clip, and erratic Oct vs. Dec 7 posting.',
    deliverables: ['12 stabilized original Reels / mo', '8 to 10 original static posts / mo', 'Three second scroll stop openings'],
    rexMediaManages: [
      'Gimbal stabilized pro shoots inside your dining room eliminating shaky handheld camera movement',
      'Disciplined every other day calendar (~12 original Reels + 8 to 10 original static posts monthly)',
      'Three second visual hook scripting routing viewers directly toward website ordering and table booking',
    ],
    priorityIds: ['fillWeeknights', 'bookCelebrations', 'convertViralViews', 'ownerTime'],
    connectedServiceIds: ['visualBrand', 'bookingPortal', 'metaAds'],
    ecosystemRole: 'Replaces erratic bursts and collab reliance with consistent pro grade original production.',
    A_currentProblem:
      'Observed on @khansamaarestaurant: recent reels show distracting handheld camera shake, the "Coming Soon" construction reel looked unpolished for a flagship restaurant, and posting swung from Oct 24, 26, 28, 30, 31 into multi day gaps followed by triple uploads on Dec 7th.',
    B_whyNecessary:
      'A fine dining brand cannot rely mainly on collabs or shaky phone footage. Consistent original cinematography every other day builds algorithm momentum and guest confidence before they ever dine.',
    C_costOfInaction:
      'Erratic gaps and sloppy handheld movement erode brand stature, keeping non follower reach sporadic and starving your ad campaigns of winning creative.',
    D_proposedSolution:
      'Rex Media takes over monthly dining room production using stabilized cinema gear and pro lighting to publish roughly 12 original Reels (one every other day) and 8 to 10 original static posts each month.',
    E_immediateImprovements: [
      'Zero handheld camera shake or rushed "Coming Soon" pacing across brand reels.',
      'Predictable every other day original calendar replacing erratic Dec 7 triple drops.',
    ],
    F_customerBenefits: [
      'Guests see authentic portion scale, preparation hygiene, and tableside drama before ordering.',
    ],
    G_businessBenefits: [
      'Higher non follower discovery across Gulshan e Iqbal and surrounding Karachi zones.',
      'Reusable high converting video creative ready for Meta ad campaigns.',
    ],
    H_financialBenefits:
      'Spotlighting high margin dishes (Mutton Raan, Cheese Handi, Kebab Platters) steers guest orders toward your most profitable signature items rather than low margin add ons.',
    I_operationalBenefits: [
      'Zero staff distraction during busy 8 PM to midnight service, as filming completes in one planned block.',
    ],
    J_timeSavingsPeaceOfMind:
      'Your kitchen prepares the featured dishes once per month during a calm pre service window, and Rex Media handles filming, editing, music, captions, and scheduling.',
    K_measurableIndicators: [
      'Three second hook retention, saves, shares, and profile booking clicks per reel.',
    ],
    L_longTermValue:
      'Builds an evergreen video asset vault showcasing every signature platter and seasonal celebration theme.',
    journeyImpact: [
      {
        stage: 'Existing Problem',
        title: 'Volatile Reel Reach',
        detail: 'Occasional 199K spikes contrasted with 743 view clips lacking clear booking prompts.',
      },
      {
        stage: 'Rex Media Solution',
        title: 'Planned Culinary Theater Production',
        detail: 'Monthly shoot day capturing flame, steam, and platter generosity with booking hooks.',
      },
      {
        stage: 'Customer Improvement',
        title: 'Appetite & Portion Clarity',
        detail: 'Diners see exact platter abundance and inviting booth seating before visiting.',
      },
      {
        stage: 'Business Improvement',
        title: 'Steady Local Discovery',
        detail: 'Consistent weekly impressions among Karachi food seekers.',
      },
      {
        stage: 'Financial Opportunity',
        title: 'Signature Dish Mix',
        detail: 'Guides demand toward profitable Cheese Handi and Shahi Platter items.',
      },
      {
        stage: 'Owner Benefit',
        title: 'One Calm Shoot Window',
        detail: 'No daily phone filming burden on your floor staff or chefs.',
      },
    ],
  },
  {
    id: 'bookingPortal',
    code: '03',
    stationName: 'Reservation Folio Ledger',
    stationMetaphor: 'Digital Menu & Direct Booking Hub',
    name: 'Digital Menu, Table & Celebration Portal',
    tier: 'foundational',
    monthlyFeePkr: 20000,
    tierReason:
      'Foundational because @khansamaarestaurant currently has zero website URL in the bio and zero dedicated landing pages, leaving ad clicks and reel viewers with nowhere structured to order online.',
    shortHook: 'Build Khansamaa’s dedicated ordering and celebration landing pages directly into your bio and ads.',
    ctaLabel: 'Why This Matters for Khansamaa',
    problemAddressedSummary: 'No website mentioned in bio, no landing pages, and zero conversion funnel.',
    deliverables: ['Dedicated ordering & table landing pages', 'Instagram bio website integration', 'Conversion pixel & funnel tracking'],
    rexMediaManages: [
      'Purpose built Khansamaa website landing pages for direct online platter ordering and table bookings',
      'Replacing the Facebook only bio dead end with direct tracked website links and highlight CTAs',
      'Pixel and conversion event tracking verifying how ads drive direct online orders',
    ],
    priorityIds: ['fillWeeknights', 'bookCelebrations', 'directDelivery', 'convertViralViews', 'gulshanSearch'],
    connectedServiceIds: ['visualBrand', 'whatsappFlow', 'localDiscovery', 'metaAds'],
    ecosystemRole: 'Establishes the missing website landing funnel converting social and paid clicks into orders.',
    A_currentProblem:
      'Observed on @khansamaarestaurant: there is zero landing page architecture, the website is not even linked in the Instagram bio (which exits to Facebook), and no structured funnel captures online orders or event bookings.',
    B_whyNecessary:
      'Running ads or publishing 12 Reels without a dedicated landing page wastes acquired attention. Diners ready to order or book need one fast destination built strictly to convert.',
    C_costOfInaction:
      'Even after paying for Meta campaigns over six months, ad traffic leaks away without measurable online orders, landing page conversions, or retargeting data.',
    D_proposedSolution:
      'Rex Media builds Khansamaa’s dedicated online ordering, menu, and celebration landing pages linked cleanly from the Instagram bio and every ad campaign, turning attention into direct orders.',
    E_immediateImprovements: [
      'Website ordering and booking landing URL live directly in Instagram bio and story links.',
      'Pre filled platter orders and celebration inquiries capturing guest count and delivery details.',
    ],
    F_customerBenefits: [
      'Zero pinching and zooming on tiny flyer text.',
      'Instant confidence on 6:00 PM to 2:00 AM hours, seating capacity, and platter serving counts.',
    ],
    G_businessBenefits: [
      'Captures high intent diners at the exact moment a reel or search sparks interest.',
      'Enables real conversion tracking rather than guessing what works.',
    ],
    H_financialBenefits:
      'Capturing direct reservations and group event inquiries avoids aggregator commissions and increases conversion on high ticket celebration tables.',
    I_operationalBenefits: [
      'Menu price or seasonal platter updates happen cleanly in one place without reprinting flyers.',
    ],
    J_timeSavingsPeaceOfMind:
      'Your host desk spends far less time explaining basic menu pricing or address landmarks over voice calls.',
    K_measurableIndicators: [
      'Menu engagement rate, celebration selector completions, and booking tap volume.',
    ],
    L_longTermValue:
      'Creates an owned digital storefront independent of social algorithm shifts or third party delivery fees.',
    journeyImpact: [
      {
        stage: 'Existing Problem',
        title: 'Bio Link Dead End',
        detail: 'Instagram links to Facebook; guests struggle to read tiny platter and decor flyers.',
      },
      {
        stage: 'Rex Media Solution',
        title: 'Dedicated Khansamaa Booking Hub',
        detail: 'Fast mobile menu, celebration tier selector, and 2nd floor directions in one link.',
      },
      {
        stage: 'Customer Improvement',
        title: '60 Second Clarity',
        detail: 'Guests confirm platter prices and request tables effortlessly at any hour.',
      },
      {
        stage: 'Business Improvement',
        title: 'Tracked Conversions',
        detail: 'Measures actual table and event intent rather than passive post likes.',
      },
      {
        stage: 'Financial Opportunity',
        title: 'Commission Free Bookings',
        detail: 'Retains full dish contribution margin on direct platters and group events.',
      },
      {
        stage: 'Owner Benefit',
        title: 'Organized Host Desk',
        detail: 'Structured date, guest count, and package requests reduce repetitive phone tag.',
      },
    ],
  },
  {
    id: 'localDiscovery',
    code: '04',
    stationName: 'Gulshan Lantern Beacon',
    stationMetaphor: 'Google Maps & Local Search Discovery',
    name: 'Gulshan Local Search & Google Maps Discovery',
    tier: 'growth',
    monthlyFeePkr: 20000,
    tierReason:
      'Growth focused because a 2nd floor KDA Scheme dining room relies on Google Maps clarity and neighborhood search visibility to win weeknight footfall.',
    shortHook: 'Make sure nearby Gulshan diners searching for dinner tonight find your 2nd floor entrance first.',
    ctaLabel: 'Why This Matters for Khansamaa',
    problemAddressedSummary: '2nd floor KDA Scheme venue needs crisp Google Maps & entrance guidance.',
    deliverables: ['Google Business Profile overhaul', '2nd floor arrival & parking visuals', 'Local search optimization'],
    rexMediaManages: [
      'Google Business Profile verification, 6:00 PM to 2:00 AM hours, and platter menu indexing',
      'Clear exterior building, lift or stair access, and parking guidance photos for 2nd floor arrival',
      'Neighborhood search optimization for Gulshan e Iqbal, Maskan, and family fine dining queries',
    ],
    priorityIds: ['fillWeeknights', 'gulshanSearch'],
    connectedServiceIds: ['bookingPortal', 'reputationRetention'],
    ecosystemRole: 'Captures active high intent diners searching Google Maps right before dinner.',
    A_currentProblem:
      'Located on the 2nd Floor of FL 2/1, Block No. 4, KDA Scheme, Khansamaa lacks street level storefront visibility to passing cars, making Google Maps prominence and arrival clarity essential.',
    B_whyNecessary:
      'Unlike casual Instagram scrolling, people searching Google Maps at 7:30 PM already plan to eat out that night. Strong Maps visibility fills quieter Monday through Thursday tables.',
    C_costOfInaction:
      'Nearby competing restaurants capture families within 3 km who simply pick the clearest listing with updated photos and directions.',
    D_proposedSolution:
      'Rex Media optimizes Khansamaa’s Google Business Profile, structured menu attributes, directional entrance cues, and neighborhood search relevance across Gulshan e Iqbal and Maskan.',
    E_immediateImprovements: [
      'Complete Google Maps listing linked directly to Khansamaa’s menu and booking hub.',
      'Clear arrival photos eliminating hesitation finding the 2nd floor entrance.',
    ],
    F_customerBenefits: [
      'Stress free navigation straight to your building with verified late night hours.',
    ],
    G_businessBenefits: [
      'Attracts brand new local families who do not yet follow @khansamaarestaurant.',
    ],
    H_financialBenefits:
      'Organic Google Maps discovery carries zero per click media cost, lifting weeknight table utilization and spreading fixed rent and kitchen payroll across more covers.',
    I_operationalBenefits: [
      'Fewer phone calls asking for location landmarks or midnight closing times.',
    ],
    J_timeSavingsPeaceOfMind:
      'Rex Media keeps hours, festive schedules, and listing photos accurate year round without owner login hassle.',
    K_measurableIndicators: [
      'Google Maps direction requests, tap to call actions, and non branded search impressions.',
    ],
    L_longTermValue:
      'Compounds into an evergreen neighborhood discovery asset working every evening without ad spend.',
    journeyImpact: [
      {
        stage: 'Existing Problem',
        title: '2nd Floor Discovery Barrier',
        detail: 'Upper floor positioning misses drive by visibility compared to ground floor cafes.',
      },
      {
        stage: 'Rex Media Solution',
        title: 'Gulshan Maps & Search Precision',
        detail: 'Complete Google Business Profile with arrival guidance, platter menu, and hours.',
      },
      {
        stage: 'Customer Improvement',
        title: 'Confident Evening Arrival',
        detail: 'Nearby families navigate smoothly to Block 4 KDA Scheme without direction calls.',
      },
      {
        stage: 'Business Improvement',
        title: 'Steady Weeknight Footfall',
        detail: 'Captures immediate local dining intent from Monday through Thursday.',
      },
      {
        stage: 'Financial Opportunity',
        title: 'Zero Click Cost Covers',
        detail: 'Improves fixed overhead absorption during quieter weeknight shifts.',
      },
      {
        stage: 'Owner Benefit',
        title: 'Fewer Direction Interruptions',
        detail: 'Host team focuses on seated hospitality instead of repeating street landmarks.',
      },
    ],
  },
  {
    id: 'metaAds',
    code: '05',
    stationName: 'Celebration Archway Pavilion',
    stationMetaphor: 'Meta Performance & Event Funnel',
    name: 'Meta Celebration & Platter Performance Ads',
    tier: 'growth',
    monthlyFeePkr: 25000,
    tierReason:
      'Growth focused because six months of past ads left the page at 1,762 followers (vs. 3,000 to 4,000 expected) due to tiny unreadable ad text, missing three second hooks, and zero landing funnel.',
    shortHook: 'Three second scroll stop Reel and static ads engineered to drive direct website orders.',
    ctaLabel: 'Why This Matters for Khansamaa',
    problemAddressedSummary: 'Unoptimized six month campaigns, tiny illegible ad copy, and zero 3 second hook.',
    deliverables: ['Three second scroll stop ad hooks', 'Conversion ads routed to landing pages', 'Geo fenced Gulshan & retargeting funnel'],
    rexMediaManages: [
      'Engineering three second scroll stop hooks and bold clear offers in both Reel and static ads',
      'Routing every ad click straight onto Khansamaa’s dedicated online ordering and booking landing pages',
      'Full funnel geo fenced Gulshan targeting and retargeting replacing unoptimized past boosts',
    ],
    priorityIds: ['bookCelebrations', 'directDelivery', 'fillWeeknights'],
    connectedServiceIds: ['dishStudio', 'bookingPortal', 'whatsappFlow', 'executiveAnalytics'],
    ecosystemRole: 'Stops scrolling diners in three seconds and sends high intent traffic directly to land and order.',
    A_currentProblem:
      'Observed across past campaigns: six months of unoptimized ads left follower growth at 1,762 instead of 3,000 to 4,000+, because ads used tiny unreadable text, lacked a three second psychological hook or offer, and had no website landing page.',
    B_whyNecessary:
      'An ad only works if the first three seconds make a scrolling diner pause, read the offer effortlessly, and tap straight into a dedicated website funnel built to complete the order.',
    C_costOfInaction:
      'Continuing to boost tiny text flyers without a scroll stop hook or landing funnel burns budget while delivering a fraction of achievable followers and direct orders.',
    D_proposedSolution:
      'Rex Media rebuilds your paid acquisition system end to end: bold legible ad creatives with proven three second scroll stop hooks and irresistible offers routing diners straight to Khansamaa’s landing pages.',
    E_immediateImprovements: [
      'Scroll stopping Reel and static ads built around bold three second offers instead of tiny text.',
      'Direct destination routing to website ordering and celebration landing pages.',
    ],
    F_customerBenefits: [
      'Event planners discover ready made family celebration packages with transparent tiers.',
    ],
    G_businessBenefits: [
      'More consistent advance bookings for 6 to 20+ guest tables.',
      'Second chance conversion of viewers who watched your viral Cheese Handi clips.',
    ],
    H_financialBenefits:
      'Directing media budget toward higher margin platters and celebration bookings improves return on ad spend compared to generic awareness boosts. Ad outcomes vary with spend and market demand and are never guaranteed.',
    I_operationalBenefits: [
      'Advance event reservations allow smoother kitchen prep and staffing forecasts.',
    ],
    J_timeSavingsPeaceOfMind:
      'You approve the monthly ad spend limit; Rex Media handles audience testing, pixel attribution, and daily pacing.',
    K_measurableIndicators: [
      'Cost per qualified celebration inquiry and cost per initiated platter order.',
    ],
    L_longTermValue:
      'Builds warm local retargeting audiences ready for seasonal launches like Ramadan Iftar platters and Winter Decor.',
    journeyImpact: [
      {
        stage: 'Existing Problem',
        title: 'Untapped Viral Audiences',
        detail: 'Viewers watch 199K food clips and forget to book without targeted retargeting.',
      },
      {
        stage: 'Rex Media Solution',
        title: 'Objective Split Meta Campaigns',
        detail: 'Geo fenced Celebration and Platter campaigns paired with reel viewer retargeting.',
      },
      {
        stage: 'Customer Improvement',
        title: 'Relevant Local Discovery',
        detail: 'Gulshan families see clear decor and platter options when planning gatherings.',
      },
      {
        stage: 'Business Improvement',
        title: 'Predictable Event Pipeline',
        detail: 'Steadier flow of advance multi guest group bookings.',
      },
      {
        stage: 'Financial Opportunity',
        title: 'Focused Media Efficiency',
        detail: 'Budget concentrates on profitable tickets rather than broad vanity views.',
      },
      {
        stage: 'Owner Benefit',
        title: 'Advance Kitchen Visibility',
        detail: 'Confirmed group tables arrive earlier in the week for calmer prep.',
      },
    ],
  },
  {
    id: 'whatsappFlow',
    code: '06',
    stationName: 'Direct Courier & Host Desk',
    stationMetaphor: 'Commission Free Ordering & Inquiry Routing',
    name: 'Direct WhatsApp Ordering & Host Desk Flow',
    tier: 'growth',
    monthlyFeePkr: 15000,
    tierReason:
      'Growth focused because turning manual phone calls at 0325 7224565 into structured WhatsApp order and booking templates captures direct platters without delivery app commissions.',
    shortHook: 'Turn manual phone tag into pre formatted WhatsApp platter orders and event confirmations.',
    ctaLabel: 'Why This Matters for Khansamaa',
    problemAddressedSummary: 'Manual phone only orders and unstructured event inquiry back and forth.',
    deliverables: ['Pre filled WhatsApp order & booking scripts', 'Host desk quick reply templates', 'Direct delivery callouts'],
    rexMediaManages: [
      'Structured WhatsApp routing links for BBQ Rice Platters and Celebration Packages',
      'Concise host desk confirmation templates, pin location cards, and menu PDF snippets',
      'Direct order messaging built across reels, bio links, and branded delivery posts',
    ],
    priorityIds: ['bookCelebrations', 'directDelivery', 'ownerTime'],
    connectedServiceIds: ['bookingPortal', 'metaAds', 'reputationRetention'],
    ecosystemRole: 'Captures direct delivery revenue and speeds up host desk table confirmations.',
    A_currentProblem:
      'Currently, guests interested in Khansamaa’s branded delivery or winter decor packages must call 0325 7224565 or message without a structured template, creating slow back and forth during peak dinner hours.',
    B_whyNecessary:
      'Many Karachi households prefer ordering via WhatsApp with saved delivery pins rather than waiting on voice calls or paying third party aggregator markups.',
    C_costOfInaction:
      'Repeat home diners revert to commission heavy delivery apps, eroding margin on every PKR 1,299 to 6,499 platter.',
    D_proposedSolution:
      'Rex Media configures pre filled WhatsApp message journeys from your portal and Instagram bio, plus ready to send location pins, platter confirmations, and celebration deposit checklists for your host desk.',
    E_immediateImprovements: [
      'Inquiries arrive containing platter name, quantity, address zone, or event headcount.',
      'Faster response speed during peak 7 PM to 1 AM dining hours.',
    ],
    F_customerBenefits: [
      'One tap ordering and instant confirmation with clear delivery expectations.',
    ],
    G_businessBenefits: [
      'Higher direct order completion rate and healthier direct delivery repeat frequency.',
    ],
    H_financialBenefits:
      'Keeping platter delivery direct avoids 20 to 30 percent third party marketplace commissions, preserving substantially more gross contribution per order inside Khansamaa.',
    I_operationalBenefits: [
      'Dramatically reduces misheard phone orders and lengthy address explanations.',
    ],
    J_timeSavingsPeaceOfMind:
      'Your cashier or host team confirms orders in two taps using clear templates instead of typing long replies from scratch.',
    K_measurableIndicators: [
      'WhatsApp platter order clicks, celebration inquiry confirmations, and average response time.',
    ],
    L_longTermValue:
      'Builds a direct customer ordering habit that shields Khansamaa from third party delivery platform fee increases.',
    journeyImpact: [
      {
        stage: 'Existing Problem',
        title: 'Unstructured Phone & DM Friction',
        detail: 'Manual calls during rush hours slow down delivery and celebration confirmations.',
      },
      {
        stage: 'Rex Media Solution',
        title: 'Structured WhatsApp Handoff',
        detail: 'Pre filled platter and event templates plus instant host desk reply cards.',
      },
      {
        stage: 'Customer Improvement',
        title: 'Two Tap Ordering',
        detail: 'Diners send exact platter choices and location pins effortlessly.',
      },
      {
        stage: 'Business Improvement',
        title: 'Faster Inquiry Conversion',
        detail: 'Fewer dropped chats during busy evening service.',
      },
      {
        stage: 'Financial Opportunity',
        title: 'Full Margin Retention',
        detail: 'Direct platters avoid third party delivery marketplace commission cuts.',
      },
      {
        stage: 'Owner Benefit',
        title: 'Calmer Floor Operations',
        detail: 'Host desk handles higher inquiry volume without extra headcount.',
      },
    ],
  },
  {
    id: 'reputationRetention',
    code: '07',
    stationName: 'Hospitality & Creator Exchange',
    stationMetaphor: 'Curated Creators & Repeat Guest System',
    name: 'Reputation, Review & Repeat Guest System',
    tier: 'optional',
    monthlyFeePkr: 15000,
    tierReason:
      'Optional Phase 2 enhancement designed to keep Khansamaa’s effective micro influencer strategy active and fully supported while ending single sitting collab batching.',
    shortHook: 'Keep and facilitate your winning micro influencer strategy with clean spacing instead of collab dumps.',
    ctaLabel: 'Why This Matters for Khansamaa',
    problemAddressedSummary: 'Collab posts accepted all in one sitting and over reliance on bloggers over original cadence.',
    deliverables: ['Facilitated micro influencer schedule', 'Table QR Google review prompt', 'Anniversary & repeat invite flow'],
    rexMediaManages: [
      'Keeping your strong micro influencer strategy active and smoothly facilitated with creator briefs',
      'Spacing accepted collab posts cleanly across the calendar instead of single sitting batch dumps',
      'Tabletop QR review prompt and milestone follow ups turning first time visitors into regulars',
    ],
    priorityIds: ['directDelivery', 'convertViralViews', 'gulshanSearch'],
    connectedServiceIds: ['localDiscovery', 'dishStudio', 'whatsappFlow'],
    ecosystemRole: 'Supports winning micro influencers systematically while letting original content carry core trust.',
    A_currentProblem:
      'Your micro influencer strategy is a genuine bright spot that drives real discovery (191K creator views), yet collaborations are currently accepted all in one sitting and leaned on too heavily in place of consistent original posts.',
    B_whyNecessary:
      'Micro influencers work best as a spaced amplifier alongside an original brand calendar of 12 Reels and 8 to 10 static posts monthly, rather than dumping multiple collabs back to back.',
    C_costOfInaction:
      'Batching collaboration posts all at once spikes feed clutter temporarily, leaving the rest of the week quiet and making the account feel creator dependent.',
    D_proposedSolution:
      'Rex Media keeps your micro influencer channel fully active and coordinates creator hosting end to end, spacing collabs evenly across the month while installing tabletop Google review prompts.',
    E_immediateImprovements: [
      'Active, supported micro influencer coordination without single sitting collab dumps.',
      'Steady flow of authentic verified diner reviews on Google Maps.',
    ],
    F_customerBenefits: [
      'Returning hosts feel warmly remembered on anniversaries and family milestones.',
    ],
    G_businessBenefits: [
      'Higher repeat customer rate and stronger return on hosted creator hospitality.',
    ],
    H_financialBenefits:
      'Increasing repeat visits from existing family hosts lifts lifetime customer value while steadily lowering blended acquisition cost.',
    I_operationalBenefits: [
      'Owner stops spending evening hours replying to random blogger DM requests.',
    ],
    J_timeSavingsPeaceOfMind:
      'Creator logistics and polite review management happen systematically without interrupting kitchen service.',
    K_measurableIndicators: [
      'Monthly Google review velocity, average rating trend, and repeat host bookings.',
    ],
    L_longTermValue:
      'Transforms Khansamaa from a passing reel trend into a multi year Gulshan e Iqbal family dining tradition.',
    journeyImpact: [
      {
        stage: 'Existing Problem',
        title: 'One Off Visits & Unvetted Clips',
        detail: 'Creator quality varies and happy celebration hosts rarely hear from the venue again.',
      },
      {
        stage: 'Rex Media Solution',
        title: 'Vetted Creators & Retention Loop',
        detail: 'Strict creator dish briefs, table QR review capture, and milestone invites.',
      },
      {
        stage: 'Customer Improvement',
        title: 'Thoughtful Hospitality Follow Up',
        detail: 'Guests feel appreciated long after their dinner or event ends.',
      },
      {
        stage: 'Business Improvement',
        title: 'Higher Repeat Frequency',
        detail: 'Steadier weekday and weekend covers from familiar returning families.',
      },
      {
        stage: 'Financial Opportunity',
        title: 'Rising Lifetime Value',
        detail: 'Repeat dinners generate margin with minimal additional ad expenditure.',
      },
      {
        stage: 'Owner Benefit',
        title: 'Zero Blogger DM Clutter',
        detail: 'Only brand aligned creators reach your dining room on scheduled dates.',
      },
    ],
  },
  {
    id: 'executiveAnalytics',
    code: '08',
    stationName: 'Central Brass Compass',
    stationMetaphor: 'Unified KPI & Commercial Advisory',
    name: 'Executive Analytics & Monthly KPI Advisory',
    tier: 'foundational',
    monthlyFeePkr: 15000,
    tierReason:
      'Foundational because without unified attribution connecting reels, Google Maps, Meta ads, and host desk bookings, you cannot tell which marketing rupees actually bring seated diners.',
    shortHook: 'Replace vague view screenshots with one plain English monthly commercial brief.',
    ctaLabel: 'Why This Matters for Khansamaa',
    problemAddressedSummary: 'No baseline tracking linking Instagram, Maps, and ads to actual tables.',
    deliverables: ['UTM & pixel attribution setup', 'Monthly plain English KPI brief', 'POS margin validation review'],
    rexMediaManages: [
      'Unified tracking across portal menu clicks, WhatsApp booking taps, Maps actions, and Meta leads',
      'Monthly 20 minute owner advisory review reconciling digital inquiries with POS revenue',
      'Next month creative and ad reallocation plan based on real commercial performance',
    ],
    priorityIds: ['ownerTime', 'directDelivery', 'bookCelebrations'],
    connectedServiceIds: ['bookingPortal', 'metaAds', 'localDiscovery', 'whatsappFlow'],
    ecosystemRole: 'Measures real commercial outcomes across all seven stations and guides next month decisions.',
    A_currentProblem:
      'Currently there is no unified tracking showing whether a 199K reel or a boosted post translated into actual table inquiries, celebration bookings, or direct platter orders.',
    B_whyNecessary:
      'A business owner investing in marketing deserves clear visibility into qualified inquiries, cost per inquiry, and estimated contribution after spend rather than vanity view screenshots.',
    C_costOfInaction:
      'Marketing decisions rely on guesswork, risking continued spend on channels that generate applause without covers.',
    D_proposedSolution:
      'Rex Media installs clean link and event attribution across your digital touchpoints and delivers a concise monthly advisory brief pairing channel actions with your real POS feedback.',
    E_immediateImprovements: [
      'Month 1 baseline established from live Meta, Google Maps, and portal data.',
      'Single monthly scorecard replacing scattered app checks.',
    ],
    F_customerBenefits: [
      'Insights reveal which platters and celebration packages guests seek most so menus stay relevant.',
    ],
    G_businessBenefits: [
      'Sharper allocation of creative and media effort toward highest converting dishes.',
    ],
    H_financialBenefits:
      'Continuous pruning of low intent campaigns protects profitability and highlights which menu categories deliver the healthiest contribution after marketing cost.',
    I_operationalBenefits: [
      'One concise monthly brief replaces digging through multiple ad and social dashboards.',
    ],
    J_timeSavingsPeaceOfMind:
      'You know exactly what is working, what is changing next month, and why in one 20 minute scheduled check in.',
    K_measurableIndicators: [
      'Tracked celebration inquiries, direct platter taps, Maps directions, and cost per inquiry.',
    ],
    L_longTermValue:
      'Creates institutional commercial intelligence so seasonal planning becomes sharper every quarter.',
    journeyImpact: [
      {
        stage: 'Existing Problem',
        title: 'Blind Attribution',
        detail: 'Impossible to verify which posts or boosts produce real Khansamaa reservations.',
      },
      {
        stage: 'Rex Media Solution',
        title: 'Unified Commercial Tracking',
        detail: 'Tracks portal taps, WhatsApp bookings, Maps actions, and POS feedback in one brief.',
      },
      {
        stage: 'Customer Improvement',
        title: 'Better Matched Offers',
        detail: 'Popular platters and decor tiers get prioritized based on real guest demand.',
      },
      {
        stage: 'Business Improvement',
        title: 'Disciplined Growth Decisions',
        detail: 'Effort shifts toward proven channels rather than guesswork.',
      },
      {
        stage: 'Financial Opportunity',
        title: 'Protected Marketing Margin',
        detail: 'Cuts wasted spend early and scales winning celebration campaigns.',
      },
      {
        stage: 'Owner Benefit',
        title: 'Total Clarity in 20 Minutes',
        detail: 'Plain English monthly summary keeps you completely informed without dashboard fatigue.',
      },
    ],
  },
];

export const TRANSFORMATION_DIMENSIONS: TransformationDimension[] = [
  {
    id: 'visualMenu',
    area: 'Brand Alignment, Avatar & Typography',
    evidenceTag: 'Observed: Left tilted avatar · Tiny "Diwali at Khansama" type · AI flyers',
    currentSituation:
      'Profile logo leans left with zero alignment, posts like "Diwali at Khansama" set copy too small to read, "Planning a Celebration" has broken aspect ratios, and obvious AI graphics weaken fine dining prestige.',
    proposedImprovement:
      'Proposed Concept: Centered profile emblem, zero AI slop posters, clean aspect ratios, legible mobile typography, and cohesive emerald and brass templates.',
    whyItMatters:
      'Scattered grid visuals and tiny flyer text cause guests to scroll past without reading your offers or trusting premium pricing.',
    potentialBusinessBenefit:
      'Intended Outcome: Instant visual authority matching Khansamaa’s physical dining room and stronger stop rate across every post.',
    potentialOperationalBenefit:
      'Centralized editorial system replacing ad hoc AI flyers and mismatched layouts.',
  },
  {
    id: 'bookingFunnel',
    area: 'Website Funnel & 3 Second Ad Hooks',
    evidenceTag: 'Observed: Zero website in bio · No landing page · Tiny unread ad copy',
    currentSituation:
      'No website appears in bio and no landing page funnel exists; past ads packed tiny text with zero three second scroll stop hook, keeping follower growth at 1,762 instead of 3,000 to 4,000+.',
    proposedImprovement:
      'Proposed Concept: Dedicated online ordering and booking landing pages linked in bio and ads, paired with bold three second scroll stop ad hooks and clear offers.',
    whyItMatters:
      'Ads only convert when the first three seconds compel diners to stop scrolling and land on a frictionless page to order or reserve.',
    potentialBusinessBenefit:
      'Intended Outcome: Higher direct online orders, stronger return on six month ad spend, and accelerated follower growth.',
    potentialOperationalBenefit:
      'Organized landing funnel tracking every campaign click straight to online orders and table inquiries.',
  },
  {
    id: 'reelConversion',
    area: '12 Original Reels & Collab Balance',
    evidenceTag: 'Observed: Shaky reels · "Coming Soon" polish · Dec 7 & single sitting collabs',
    currentSituation:
      'Recent handheld reels suffer camera shake, the "Coming Soon" reel felt unpolished, and uploads bounced from Oct 24 to 31 steadiness into Dec 7 triple drops and single sitting collab dumps.',
    proposedImprovement:
      'Proposed Concept: Stabilized cinema shoots publishing ~12 original Reels (every other day) and 8 to 10 original static posts monthly while facilitating micro influencers evenly.',
    whyItMatters:
      'Great micro influencer work multiplies when backed by reliable, stabilized original brand storytelling every other day.',
    potentialBusinessBenefit:
      'Intended Outcome: Sustained non follower discovery across Gulshan without depending on one sitting collab dumps.',
    potentialOperationalBenefit:
      'Scheduled monthly shoot days eliminating shaky rushed footage and irregular calendar gaps.',
  },
  {
    id: 'localSearch',
    area: 'Local Search & 2nd Floor Discoverability',
    evidenceTag: 'Observed: 2nd Floor, FL 2/1, Block 4, KDA Scheme, Gulshan e Iqbal',
    currentSituation:
      'Being on the 2nd floor means street level foot traffic is lower than ground floor cafes, making digital discovery and entrance clarity vital.',
    proposedImprovement:
      'Proposed Concept: Optimized Google Business Profile with entrance and parking visuals, verified 6:00 PM to 2:00 AM hours, indexed platter terms, and active review responses.',
    whyItMatters:
      'People searching Google Maps at 7:00 PM are ready to dine immediately; friction finding the entrance sends them elsewhere.',
    potentialBusinessBenefit:
      'Intended Outcome: Captures nearby high intent dinner searches in Gulshan e Iqbal and Maskan on weeknights.',
    potentialOperationalBenefit:
      'Fewer inbound calls asking for directions or opening hours during busy kitchen service.',
  },
  {
    id: 'ownerWorkload',
    area: 'Owner Time & Marketing Control',
    evidenceTag: 'Observed: 47 posts across fragmented formats & external creators',
    currentSituation:
      'Managing creative approvals, seasonal flyers, creator DMs, and ad boosts manually pulls owner attention away from kitchen standards and hospitality.',
    proposedImprovement:
      'Proposed Concept: Centralized monthly strategy, production, campaign pacing, and plain English performance reporting under one accountable partner.',
    whyItMatters:
      'Hospitality quality suffers when the owner has to micromanage freelancers, captions, and ad dashboards.',
    potentialBusinessBenefit:
      'Intended Outcome: Consistent execution every week of the year, even during busy peak dining seasons.',
    potentialOperationalBenefit:
      'Owner spends roughly 20 minutes on scheduled reviews while staying in complete control of offers and budgets.',
  },
];

export const COST_OF_DOING_NOTHING = [
  {
    title: 'Six Month Campaign Lag Continues Below Potential',
    detail:
      'Running ads without scroll stop hooks, cohesive visual framing, or bio website routing has kept the page at 1,762 followers when six months of optimized spend should easily clear 3,000 to 4,000+.',
  },
  {
    title: 'Diners Scroll Past Tiny Unreadable Ads Without Pausing',
    detail:
      'Without a compelling visual offer or three second pattern interrupt, dense flyers like "Diwali at Khansama" and tiny ad copy fail psychologically to arrest attention in a busy mobile feed.',
  },
  {
    title: 'Zero Website Landing Funnel Leaks Paid & Viral Traffic',
    detail:
      'Because no website sits in the bio and no dedicated ordering landing pages exist, interested viewers watch reels or tap ads and drift away without placing direct online orders.',
  },
  {
    title: 'Shaky Reels & AI Posters Erode Fine Dining Credibility',
    detail:
      'Allowing visibly AI generated graphics, crooked left tilted profile branding, broken aspect ratios, and shaky handheld camera footage makes an upscale 100 seat dining room feel unpolished.',
  },
  {
    title: 'Erratic Uploads & Collab Dumps Break Algorithm Momentum',
    detail:
      'Swinging from Dec 7 triple drops and single sitting micro influencer batching to silent multi day gaps prevents steady weeknight table demand from compounding.',
  },
  {
    title: 'Owner & Management Focus Remains Scattered',
    detail:
      'Coordinating one off graphics, creator visits, and ad boosts without one unified system consumes management time while leaving conversion architecture unbuilt.',
  },
];

export const OPERATING_MODELS: OperatingModelOption[] = [
  {
    id: 'managingPersonally',
    name: 'Managing Personally (Owner Led)',
    suitabilityNote: 'Viable in early launch weeks when post volume is minimal, but quickly strains during 6 PM to 2 AM service.',
    coordination: 'High burden · you coordinate photographers, printers, creators, and ad boosts yourself.',
    creativeConsistency: 'Depends on spare time between kitchen and floor operations.',
    strategicAlignment: 'Intimate brand knowledge, but limited bandwidth for funnel and SEO execution.',
    technicalCapability: 'Limited to native Instagram app tools; lacks web conversion tracking and structured ads.',
    managementWorkload: 'Heavy · pulls owner away from hospitality and operations.',
    accountability: 'Self monitored; hard to measure true return alongside daily restaurant duties.',
    reporting: 'Ad hoc platform checks (views and likes) rather than commercial booking tracking.',
    scalability: 'Hard to sustain during peak seasons like Ramadan or winter celebration months.',
    flexibility: 'Instant decisions, limited execution capacity.',
    operationalComplexity: 'High personal distraction despite zero agency fees.',
  },
  {
    id: 'individualFreelancers',
    name: 'Hiring Individual Freelancers',
    suitabilityNote: 'Useful for isolated one off projects, less effective for cohesive dining growth.',
    coordination: 'High · you manage a separate photographer, graphic designer, web builder, and ad buyer.',
    creativeConsistency: 'Variable; each freelancer brings a different aesthetic and tone.',
    strategicAlignment: 'Fragmented · a video editor rarely aligns hooks with your Meta funnel or Google Maps.',
    technicalCapability: 'Siloed skills; gaps appear between creative production and conversion tracking.',
    managementWorkload: 'Moderate to high · you act as the project manager bridging every specialist.',
    accountability: 'Diffused · when bookings dip, creatives blame ads and ad buyers blame the menu.',
    reporting: 'Separate screenshots or updates without unified business outcomes.',
    scalability: 'Breaks down if a key freelancer becomes unavailable mid campaign.',
    flexibility: 'Task based flexibility, slow cross team coordination.',
    operationalComplexity: 'Multiple invoices, briefs, and follow ups.',
  },
  {
    id: 'internalTeam',
    name: 'Building an In House Marketing Team',
    suitabilityNote: 'Appropriate for multi branch restaurant groups with 4+ locations needing full time on site staff.',
    coordination: 'Moderate · requires HR onboarding, daily supervision, and creative direction.',
    creativeConsistency: 'Strong if led by an experienced marketing manager; uneven with junior generalists.',
    strategicAlignment: 'High daily proximity to the kitchen, but requires senior strategic oversight.',
    technicalCapability: 'One junior hire rarely masters shooting, editing, web UX, SEO, and paid media simultaneously.',
    managementWorkload: 'High · recruiting, payroll, equipment, leave coverage, and training rest on the owner.',
    accountability: 'Internal management responsibility; fixed payroll continues regardless of output quality.',
    reporting: 'Requires setting up internal KPI standards and attribution tools.',
    scalability: 'Expensive to add specialized skills (web dev, SEO, performance ads) as separate hires.',
    flexibility: 'Fixed staffing structure.',
    operationalComplexity: 'Adds permanent HR and management overhead for a single location venue.',
  },
  {
    id: 'multipleAgencies',
    name: 'Multiple Specialist Agencies',
    suitabilityNote: 'Common in large corporate chains with dedicated internal brand managers to coordinate vendors.',
    coordination: 'Very high · separate content studio, web firm, and ad agency require constant alignment meetings.',
    creativeConsistency: 'Often disconnected between social feed, website, and paid creative.',
    strategicAlignment: 'Competing priorities between agencies optimizing separate vanity metrics.',
    technicalCapability: 'High in silos, often slow to execute quick restaurant menu or event updates.',
    managementWorkload: 'High · owner or manager must attend multiple status calls.',
    accountability: 'Split across separate contracts.',
    reporting: 'Conflicting reports claiming overlapping credit for the same inquiries.',
    scalability: 'High overhead across multiple retainers.',
    flexibility: 'Slow turnaround due to multi vendor handoffs.',
    operationalComplexity: 'High administrative friction for a hands on restaurant.',
  },
  {
    id: 'rexMedia',
    name: 'Rex Media (Integrated Growth Partner)',
    suitabilityNote:
      'Designed specifically for ambitious flagship venues like Khansamaa seeking cohesive growth without building an internal department.',
    coordination: 'Single point of contact · content, portal, Google Maps, WhatsApp, and Meta ads operate as one system.',
    creativeConsistency: 'Unified emerald and brass fine dining visual standard across reels, web, and ads.',
    strategicAlignment: 'Every shoot and ad maps directly to empty weeknights, celebration tables, and direct platters.',
    technicalCapability: 'Full stack included: production, editorial design, conversion web portal, local SEO, and analytics.',
    managementWorkload: 'Low · structured scheduled approvals keep you in control in roughly 20 minutes per cycle.',
    accountability: 'Clear single partner ownership tied to tracked inquiries and operational clarity.',
    reporting: 'Unified plain English performance review connecting digital actions to bookings.',
    scalability: 'Flexible · start with Foundational layers and activate Phase 2 modules when kitchen capacity fits.',
    flexibility: 'Rapid menu, seasonal decor, and offer adjustments within days.',
    operationalComplexity: 'Minimal · one relationship, one plan, one invoice.',
  },
];

export const PEACE_OF_MIND_RESPONSIBILITIES = [
  { task: 'Monthly Content Calendar & Offer Planning', category: 'Strategy' },
  { task: 'Scheduled Dining Room & Platter Shoots', category: 'Production' },
  { task: 'Reel Editing & Heritage Graphic Design', category: 'Creative' },
  { task: 'Instagram Publishing & Highlight Maintenance', category: 'Distribution' },
  { task: 'Digital Menu & Reservation Portal Updates', category: 'Conversion' },
  { task: 'Google Business Profile & Maps Optimization', category: 'Local Search' },
  { task: 'Celebration & Platter Meta Ad Campaigns', category: 'Paid Growth' },
  { task: 'WhatsApp Ordering Scripts & Host Desk Cards', category: 'Direct Flow' },
  { task: 'Vetted Creator Briefs & Table Review Prompts', category: 'Reputation' },
  { task: 'Monthly Outcome & KPI Advisory Brief', category: 'Accountability' },
];

export const REPORTING_METRICS: ReportingMetric[] = [
  {
    id: 'celebrationInquiries',
    name: 'Qualified Celebration Inquiries (10 to 100 Guests)',
    category: 'Event Pipeline',
    whatItMeasures: 'Completed Classic, Deluxe, and Premium celebration booking requests submitted via portal and WhatsApp.',
    whyItMatters: 'Group celebrations carry the highest single ticket value (Rs. 15,000 to 25,000+) and utilize your 100 person capacity.',
    ownerObjectiveLink: 'Directly tracks progress toward filling weekend and mid week group bookings.',
    optimizationUse: 'Identifies which creative angles and package tiers generate real event interest so ad spend shifts accordingly.',
    dataSourceRequired: 'Booking portal UTM logs and host desk WhatsApp confirmation log.',
  },
  {
    id: 'directOrders',
    name: 'Direct Platter & Handi Order Initiations',
    category: 'Direct Revenue Channel',
    whatItMeasures: 'Intentional menu to WhatsApp order clicks for BBQ Rice Platters and signature dishes.',
    whyItMatters: 'Direct orders avoid third party delivery app commissions and protect dish contribution margin.',
    ownerObjectiveLink: 'Tracks growth of higher margin direct delivery orders.',
    optimizationUse: 'Highlights top clicked platters (e.g., Shahi vs. Royal BBQ) to feature in upcoming shoots and retargeting.',
    dataSourceRequired: 'Digital menu click tracking and POS direct delivery daily tally.',
  },
  {
    id: 'mapsActions',
    name: 'Google Maps Direction & Call Actions',
    category: 'Local Footfall Intent',
    whatItMeasures: 'Local diners tapping Directions to Block 4 KDA Scheme or calling 0325 7224565 directly from Search and Maps.',
    whyItMatters: 'Strong indicator of immediate evening dine in intent for a 2nd floor venue.',
    ownerObjectiveLink: 'Measures weeknight and nearby Gulshan e Iqbal discovery growth.',
    optimizationUse: 'Guides keyword refinements and photo updates on Google Business Profile.',
    dataSourceRequired: 'Google Business Profile insights access.',
  },
  {
    id: 'costPerInquiry',
    name: 'Cost Per Qualified Table or Event Inquiry',
    category: 'Advertising Efficiency',
    whatItMeasures: 'Total Meta ad spend divided by tracked reservation, celebration, or direct order actions (not likes).',
    whyItMatters: 'Prevents ad budget waste by ensuring money buys real commercial conversations rather than passive views.',
    ownerObjectiveLink: 'Protects advertising efficiency and profitability.',
    optimizationUse: 'Lets Rex Media pause underperforming creatives early and reallocate budget to winning dishes.',
    dataSourceRequired: 'Meta Ads Manager and website conversion event access.',
  },
  {
    id: 'contributionAfterMarketing',
    name: 'Estimated Contribution After Marketing Spend',
    category: 'Commercial Health',
    whatItMeasures: 'Estimated gross margin from tracked bookings and direct orders minus monthly marketing and media expenditure.',
    whyItMatters: 'Distinguishes vanity sales totals from actual commercial contribution left for Khansamaa.',
    ownerObjectiveLink: 'Answers whether this investment is paying back in real business margin.',
    optimizationUse: 'Guides quarterly budget scaling or focus shifts between dine in, events, and delivery.',
    dataSourceRequired: 'POS average check, food cost percentage estimate, and monthly marketing spend.',
  },
  {
    id: 'reviewVelocity',
    name: 'Google Review Quality, Volume & Response Time',
    category: 'Brand Reputation',
    whatItMeasures: 'New verified diner reviews per month, rating trend, and percentage replied to thoughtfully.',
    whyItMatters: 'New families checking a restaurant for the first time rely heavily on recent reviews before visiting.',
    ownerObjectiveLink: 'Strengthens neighborhood trust and long term dining reputation.',
    optimizationUse: 'Surfaces recurring guest praise (for creative hooks) or operational friction for floor awareness.',
    dataSourceRequired: 'Google Business Profile Manager access.',
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 'Phase 01',
    window: 'Days 1 to 30',
    title: 'Align Brand Identity & Build the Website Funnel',
    focus: 'Fix profile alignment, launch dedicated landing pages, and eliminate shaky or AI looking creative.',
    milestones: [
      'Recenter the left tilted profile logo, align grid aspect ratios, and eliminate obvious AI flyers and tiny unread text.',
      'Launch Khansamaa’s dedicated online ordering & booking landing pages directly in the Instagram bio with pixel tracking.',
      'Complete first stabilized cinema shoot to kick off ~12 original Reels (every other day) and 8 to 10 original static posts.',
    ],
  },
  {
    phase: 'Phase 02',
    window: 'Days 31 to 60',
    title: 'Launch 3 Second Hook Ads & Direct Ordering Flow',
    focus: 'Stop local diners mid scroll with clear offers and route clicks straight to land and order online.',
    milestones: [
      'Deploy Reel and static Meta ads engineered with three second scroll stop hooks routing to your ordering landing pages.',
      'Keep micro influencers active and well supported with spaced weekly scheduling instead of single sitting collab dumps.',
      'Upgrade Google Business Profile with 2nd floor arrival clarity and host desk WhatsApp quick confirmations.',
    ],
  },
  {
    phase: 'Phase 03',
    window: 'Days 61 to 90',
    title: 'Scale Follower Benchmark & Repeat Revenue',
    focus: 'Push past stalled campaign growth toward 3,000 to 4,000+ local followers and steady repeat covers.',
    milestones: [
      'Optimize winning three second hook creatives based on real landing page orders and cost per qualified inquiry.',
      'Maintain disciplined 12 original Reels plus 8 to 10 original static posts monthly alongside tabletop QR reviews.',
      'Deliver Quarter 1 commercial brief reconciling website landing orders, reservations, and POS performance.',
    ],
  },
];

export const OPTIONAL_ADDONS = [
  {
    id: 'portalBuild',
    name: 'Custom Interactive Menu & Event Portal One Time Build',
    feePkr: 65000,
    billingLabel: 'One time build',
    summary:
      'Optional bespoke domain build and QR table stand setup if Khansamaa wishes to host a standalone custom web experience beyond the included monthly portal maintenance.',
  },
  {
    id: 'extraShoot',
    name: 'Additional Seasonal Campaign Shoot Day',
    feePkr: 25000,
    billingLabel: 'Per session',
    summary:
      'Extra half day on site photography and reel production for Ramadan Iftar, Eid launches, or new branch openings.',
  },
];

export const SCOPE_BOUNDARIES = {
  additionalCostsAndThirdParty: [
    'Paid Meta Advertising Spend: Paid directly by Khansamaa Restaurant via your own Meta Ad Account card (illustrative guidance: PKR 45,000 to 90,000 per month, scalable at your discretion).',
    'Domain Registration, Web Hosting, or WhatsApp Business API Fees (if upgraded beyond standard WhatsApp link routing): Billed at actual third party cost.',
    'Creator Food Hospitality: Meal cost for vetted creators hosted on site (only applicable when Module 07 creator visits are scheduled).',
  ],
  clientResponsibilities: [
    'Granting standard Partner access to Instagram, Meta Business Suite, and Google Business Profile.',
    'Providing kitchen access during scheduled daytime or early evening shoot windows (approx. 3 hours per month) with signature dishes prepared for filming.',
    'Designating one point person at the host desk (0325 7224565) to confirm incoming WhatsApp celebration and table inquiries promptly.',
    'Sharing monthly POS average check or celebration booking tallies if you wish Rex Media to reconcile net contribution after marketing.',
  ],
  scopeLimitations: [
    'Rex Media manages digital strategy, production, portal UX, search, and ad optimization; on site dining service, food quality, and inquiry response speed remain within Khansamaa hospitality operations.',
    'Print production costs (physical table menus, outdoor flex signage, delivery packaging) are excluded unless separately quoted.',
    'No financial return or guaranteed revenue figure is promised; commercial outcomes depend on kitchen consistency, hospitality execution, and chosen media budgets.',
  ],
};
