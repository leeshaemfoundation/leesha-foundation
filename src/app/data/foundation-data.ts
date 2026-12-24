import { AppLanguage } from '../services/language.service';

export interface FocusArea {
  id: string;
  title: string;
  description: string;
}

export interface Initiative {
  id: string;
  title: string;
  categoryKey: 'women' | 'education' | 'health' | 'child' | 'community';
  categoryLabel: string;
  location: string;
  summary: string;
  impact: string;
}

export interface FoundationEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  summary: string;
  statusKey: 'Recent' | 'Upcoming';
  statusLabel: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  source: string;
  summary: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
}

export interface SiteContent {
  brand: {
    name: string;
    subtitle: string;
    tagline: string;
    description: string;
    email: string;
    phone: string;
    address: string;
  };
  nav: {
    home: string;
    about: string;
    initiatives: string;
    events: string;
    gallery: string;
    news: string;
    contact: string;
  };
  home: {
    exploreBtn: string;
    contactBtn: string;
    heroCardEyebrow: string;
    heroCardTitle: string;
    heroCardDesc: string;
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillarsSubtitle: string;
    whoEyebrow: string;
    whoTitle: string;
    whoDesc: string;
    readStoryBtn: string;
    programsEyebrow: string;
    programsTitle: string;
    viewAllInitiatives: string;
    eventsEyebrow: string;
    eventsTitle: string;
    allEventsBtn: string;
    newsEyebrow: string;
    newsTitle: string;
    allNewsBtn: string;
    transparencyEyebrow: string;
    transparencyTitle: string;
    transparencyDesc: string;
    governanceBtn: string;
    ctaTitle: string;
    ctaDesc: string;
    impactLabel: string;
  };
  stats: Array<{ value: string; label: string }>;
  focusAreas: FocusArea[];
  initiatives: Initiative[];
  events: FoundationEvent[];
  news: NewsItem[];
  gallery: GalleryItem[];
  about: {
    bannerTitle: string;
    visionEyebrow: string;
    visionTitle: string;
    visionDesc: string;
    missionEyebrow: string;
    missionTitle: string;
    missionDesc: string;
    pillarsEyebrow: string;
    pillarsTitle: string;
    governanceEyebrow: string;
    governanceTitle: string;
    governanceDesc: string;
    partnerBtn: string;
  };
  initiativesPage: {
    bannerTitle: string;
    bannerDesc: string;
    allFilter: string;
  };
  eventsPage: {
    bannerTitle: string;
    bannerDesc: string;
  };
  galleryPage: {
    bannerTitle: string;
    bannerDesc: string;
    placeholderHint: string;
  };
  newsPage: {
    bannerTitle: string;
    bannerDesc: string;
  };
  contactPage: {
    bannerTitle: string;
    bannerDesc: string;
    infoTitle: string;
    infoDesc: string;
    orgLabel: string;
    emailLabel: string;
    phoneLabel: string;
    addressLabel: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjects: string[];
    messageLabel: string;
    messagePlaceholder: string;
    sendBtn: string;
    successTitle: string;
    successDesc: string;
    sendAnotherBtn: string;
  };
  footer: {
    quickLinks: string;
    focusAreas: string;
    getInTouch: string;
    rights: string;
    builtWith: string;
  };
}

export const SITE_CONTENT: Record<AppLanguage, SiteContent> = {
  en: {
    brand: {
      name: 'LEESHA EMPOWERMENT FOUNDATION',
      subtitle: 'Empowering Lives & Communities',
      tagline: 'Creating opportunities. Strengthening communities.',
      description:
        'LEESHA EMPOWERMENT FOUNDATION is committed to uplifting women, children, and underserved families through education, healthcare, skill development, and compassionate community care.',
      email: 'leeshaemfoundation@gmail.com',
      phone: '+91 00000 00000',
      address: 'Update Office Address, City, State, India'
    },
    nav: {
      home: 'Home',
      about: 'About Us',
      initiatives: 'Initiatives',
      events: 'Events',
      gallery: 'Gallery',
      news: 'News & Media',
      contact: 'Get In Touch'
    },
    home: {
      exploreBtn: 'Explore Initiatives',
      contactBtn: 'Get In Touch',
      heroCardEyebrow: 'Our Purpose, In Action',
      heroCardTitle: 'Building Stronger Futures Together',
      heroCardDesc:
        'From women empowerment and child support to free health camps and skill training, every initiative creates lasting grassroots impact.',
      pillarsEyebrow: 'What We Do',
      pillarsTitle: 'Five focus areas. One shared purpose.',
      pillarsSubtitle:
        'Guided by our core mission, we serve communities across five interconnected pillars.',
      whoEyebrow: 'Who We Are',
      whoTitle: 'People at the heart of everything we do.',
      whoDesc:
        'At LEESHA EMPOWERMENT FOUNDATION, we believe meaningful change begins by listening to communities and standing beside them with dignity, transparency, and consistent support.',
      readStoryBtn: 'Read Our Story',
      programsEyebrow: 'Programs',
      programsTitle: 'Explore our initiatives',
      viewAllInitiatives: 'View All Initiatives',
      eventsEyebrow: 'On The Ground',
      eventsTitle: 'Recent & upcoming events',
      allEventsBtn: 'All Events',
      newsEyebrow: 'Updates',
      newsTitle: 'Latest news & media',
      allNewsBtn: 'All News',
      transparencyEyebrow: 'Transparency',
      transparencyTitle: 'Our Funding & Commitment',
      transparencyDesc:
        'Every contribution and partnership directly fuels grassroots education, healthcare, child support, and women empowerment programs with clear reporting and accountability.',
      governanceBtn: 'Learn About Our Governance',
      ctaTitle: 'Be part of the next step.',
      ctaDesc:
        'Whether you want to volunteer, partner on a community drive, or support a cause, we would love to connect with you.',
      impactLabel: 'Impact'
    },
    stats: [
      { value: '1,500+', label: 'Children & Students Supported' },
      { value: '45+', label: 'Health & Outreach Camps' },
      { value: '300+', label: 'Women & Families Empowered' },
      { value: '100%', label: 'Grassroots Commitment' }
    ],
    focusAreas: [
      {
        id: 'women',
        title: 'Women Empowerment',
        description:
          'Vocational training, self-help mentorship, and livelihood resources helping women achieve financial independence.'
      },
      {
        id: 'education',
        title: 'Education & Skills',
        description:
          'School kits, scholarships, and practical skill workshops empowering youth and learners to thrive.'
      },
      {
        id: 'health',
        title: 'Health & Wellbeing',
        description:
          'Free medical checkup camps, preventive health awareness, and timely support for critical healthcare needs.'
      },
      {
        id: 'child',
        title: 'Child Support',
        description:
          'Protecting childhood through nutrition, learning essentials, and safe community care for vulnerable children.'
      },
      {
        id: 'community',
        title: 'Community Care',
        description:
          'Food drives, essential relief kits, and compassionate support for elderly and underprivileged households.'
      }
    ],
    initiatives: [
      {
        id: 'women-livelihood',
        title: 'Women Skill & Livelihood Training',
        categoryKey: 'women',
        categoryLabel: 'Women Empowerment',
        location: 'Empowerment Hubs',
        summary:
          'Hands-on tailoring, digital literacy, and micro-enterprise workshops helping women build sustainable incomes.',
        impact: '180+ women trained'
      },
      {
        id: 'school-kits',
        title: 'Back-to-School Kit & Scholarship Drive',
        categoryKey: 'education',
        categoryLabel: 'Education & Skills',
        location: 'Rural & Semi-Urban Schools',
        summary:
          'Equipping students with backpacks, notebooks, uniforms, and learning essentials so financial barriers never stop education.',
        impact: '500+ students equipped'
      },
      {
        id: 'medical-camps',
        title: 'Community Health & Screening Camps',
        categoryKey: 'health',
        categoryLabel: 'Health & Wellbeing',
        location: 'Local Community Centers',
        summary:
          'Partnering with doctors and volunteers to offer free general checkups, eye screenings, and essential medicines.',
        impact: '1,200+ consultations'
      },
      {
        id: 'child-care',
        title: 'Child Nutrition & Care Program',
        categoryKey: 'child',
        categoryLabel: 'Child Support',
        location: 'Children Care Homes',
        summary:
          'Regular nutrition support, stationery, and mentorship for children from low-income and vulnerable families.',
        impact: '350+ children supported'
      },
      {
        id: 'community-relief',
        title: 'Nourish & Community Care Outreach',
        categoryKey: 'community',
        categoryLabel: 'Community Care',
        location: 'Care Homes & Neighborhoods',
        summary:
          'Monthly meal drives and essential ration distribution for elderly residents and daily-wage households.',
        impact: '2,000+ meals served'
      }
    ],
    events: [
      {
        id: 'evt-1',
        title: 'Annual Education Kit & Scholarship Drive',
        date: 'Upcoming — Update Date',
        location: 'District Government School',
        summary:
          'Distributing study materials and merit scholarships to students entering the new academic year.',
        statusKey: 'Upcoming',
        statusLabel: 'Upcoming'
      },
      {
        id: 'evt-2',
        title: 'Free General & Eye Checkup Camp',
        date: 'Recent — Update Date',
        location: 'Community Welfare Hall',
        summary:
          'Over 250 residents received free health screenings, consultations, and prescription support.',
        statusKey: 'Recent',
        statusLabel: 'Recent'
      },
      {
        id: 'evt-3',
        title: 'Women Self-Reliance Workshop',
        date: 'Recent — Update Date',
        location: 'Leesha Training Center',
        summary:
          'Interactive vocational orientation and small-business mentorship session for local women groups.',
        statusKey: 'Recent',
        statusLabel: 'Recent'
      }
    ],
    news: [
      {
        id: 'news-1',
        title: 'LEESHA EMPOWERMENT FOUNDATION Launches Grassroots Education Support',
        date: '2026',
        source: 'Foundation Update',
        summary:
          'Expanding our student support network to reach more rural schools with learning kits and mentorship.'
      },
      {
        id: 'news-2',
        title: 'Community Volunteers Join Weekend Health & Nutrition Outreach',
        date: '2026',
        source: 'Community Press',
        summary:
          'Local healthcare professionals and youth volunteers came together to serve families in need.'
      },
      {
        id: 'news-3',
        title: 'New Skill Development Batch Opens for Women Entrepreneurs',
        date: '2026',
        source: 'Foundation Update',
        summary:
          'Applications are open for our upcoming vocational training and livelihood support cohort.'
      }
    ],
    gallery: [
      {
        id: 'gal-1',
        title: 'Women Empowerment Workshop',
        category: 'Women Empowerment',
        caption: 'Hands-on training empowering women with sustainable livelihood skills.'
      },
      {
        id: 'gal-2',
        title: 'School Kit Distribution',
        category: 'Education & Skills',
        caption: 'Students receiving notebooks and school bags during our outreach drive.'
      },
      {
        id: 'gal-3',
        title: 'Medical Camp Outreach',
        category: 'Health & Wellbeing',
        caption: 'Volunteer doctors conducting free health screenings for community members.'
      },
      {
        id: 'gal-4',
        title: 'Child & Community Care Drive',
        category: 'Community Care',
        caption: 'Volunteers serving nutritious meals and distributing essential supplies.'
      }
    ],
    about: {
      bannerTitle: 'About LEESHA EMPOWERMENT FOUNDATION',
      visionEyebrow: 'Our Vision',
      visionTitle: 'A Society Where Every Individual Thrives',
      visionDesc:
        'We envision resilient communities where women are self-reliant, every child has access to quality education, and every family receives timely healthcare and care.',
      missionEyebrow: 'Our Mission',
      missionTitle: 'Practical Action, Lasting Impact',
      missionDesc:
        'To design and deliver grassroots programs in women empowerment, education & skills, health & wellbeing, child support, and community care.',
      pillarsEyebrow: 'Our Core Pillars',
      pillarsTitle: 'How We Serve Communities',
      governanceEyebrow: 'Leadership & Governance',
      governanceTitle: 'Rooted in Accountability',
      governanceDesc:
        'Placeholder section for founder story, board of trustees, registration details (12A / 80G / CSR), and annual impact reports.',
      partnerBtn: 'Partner With Us'
    },
    initiativesPage: {
      bannerTitle: 'Our Initiatives',
      bannerDesc:
        'Focused programs creating measurable, long-term change across women empowerment, education, health, child support, and community care.',
      allFilter: 'All'
    },
    eventsPage: {
      bannerTitle: 'Events & Outreach',
      bannerDesc: 'Explore our recent community drives and upcoming outreach events.'
    },
    galleryPage: {
      bannerTitle: 'Gallery',
      bannerDesc: 'Moments from our outreach drives, camps, and community empowerment programs.',
      placeholderHint: 'Add Photo in src/assets/'
    },
    newsPage: {
      bannerTitle: 'News & Media',
      bannerDesc: 'Stories, announcements, and press highlights from LEESHA EMPOWERMENT FOUNDATION.'
    },
    contactPage: {
      bannerTitle: 'Get In Touch',
      bannerDesc: 'Reach out to collaborate, volunteer, or learn more about LEESHA EMPOWERMENT FOUNDATION.',
      infoTitle: 'Contact Information',
      infoDesc: 'We welcome partnerships, volunteers, and community inquiries.',
      orgLabel: 'Organization',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      addressLabel: 'Address',
      formTitle: 'Send Us a Message',
      nameLabel: 'Full Name',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'Inquiry Type',
      subjects: [
        'Volunteer / Partnership',
        'Women Empowerment',
        'Education & Child Support',
        'Healthcare Camp',
        'General Inquiry'
      ],
      messageLabel: 'Message',
      messagePlaceholder: 'How would you like to connect?',
      sendBtn: 'Send Message',
      successTitle: 'Thank you for reaching out!',
      successDesc:
        'Your message has been recorded in this preview. You can also email us directly at',
      sendAnotherBtn: 'Send Another Message'
    },
    footer: {
      quickLinks: 'Quick Links',
      focusAreas: 'Focus Areas',
      getInTouch: 'Get In Touch',
      rights: 'All rights reserved.',
      builtWith: 'Built with purpose for community empowerment.'
    }
  },
  te: {
    brand: {
      name: 'లీషా ఎంపవర్‌మెంట్ ఫౌండేషన్',
      subtitle: 'జీవితాలకు శక్తినిస్తూ & సమాజాన్ని బలోపేతం చేస్తూ',
      tagline: 'అవకాశాలను సృష్టిస్తూ. సమాజాన్ని బలోపేతం చేస్తూ.',
      description:
        'లీషా ఎంపవర్‌మెంట్ ఫౌండేషన్ మహిళలు, పిల్లలు మరియు వెనుకబడిన కుటుంబాల అభ్యున్నతి కోసం విద్య, ఆరోగ్యం, నైపుణ్యాభివృద్ధి మరియు సామాజిక సేవలను అందిస్తోంది.',
      email: 'leeshaemfoundation@gmail.com',
      phone: '+91 00000 00000',
      address: 'కార్యాలయ చిరునామా ఇక్కడ నవీకరించండి, నగరం, రాష్ట్రం, భారతదేశం'
    },
    nav: {
      home: 'హోమ్',
      about: 'మా గురించి',
      initiatives: 'కార్యక్రమాలు',
      events: 'ఈవెంట్లు',
      gallery: 'గ్యాలరీ',
      news: 'వార్తలు & మీడియా',
      contact: 'సంప్రదించండి'
    },
    home: {
      exploreBtn: 'కార్యక్రమాలు చూడండి',
      contactBtn: 'సంప్రదించండి',
      heroCardEyebrow: 'మా లక్ష్యం, ఆచరణలో',
      heroCardTitle: 'కలిసి మెరుగైన భవిష్యత్తును నిర్మిద్దాం',
      heroCardDesc:
        'మహిళా సాధికారత, బాలల సహాయం నుండి ఉచిత వైద్య శిబిరాలు మరియు నైపుణ్య శిక్షణ వరకు ప్రతి కార్యక్రమం సమాజంలో శాశ్వత మార్పును తీసుకొస్తుంది.',
      pillarsEyebrow: 'మేము చేసే సేవలు',
      pillarsTitle: 'ఐదు ప్రధాన రంగాలు. ఒకే ఉమ్మడి లక్ష్యం.',
      pillarsSubtitle:
        'మా ప్రధాన లక్ష్యం ప్రకారం, మేము ఐదు ముఖ్యమైన రంగాలలో సమాజానికి సేవ చేస్తున్నాము.',
      whoEyebrow: 'మేము ఎవరు',
      whoTitle: 'మా ప్రతి పనిలో ప్రజలే మా గుండెకాయ.',
      whoDesc:
        'లీషా ఎంపవర్‌మెంట్ ఫౌండేషన్‌లో నిజమైన మార్పు ప్రజల అవసరాలను వినడం ద్వారా మరియు గౌరవం, పారదర్శకతతో వారికి అండగా నిలబడటం ద్వారా ప్రారంభమవుతుందని మేము నమ్ముతాము.',
      readStoryBtn: 'మా కథనం చదవండి',
      programsEyebrow: 'సేవా కార్యక్రమాలు',
      programsTitle: 'మా కార్యక్రమాలను అన్వేషించండి',
      viewAllInitiatives: 'అన్ని కార్యక్రమాలు చూడండి',
      eventsEyebrow: 'క్షేత్రస్థాయి సేవలు',
      eventsTitle: 'ఇటీవలి & రాబోయే ఈవెంట్లు',
      allEventsBtn: 'అన్ని ఈవెంట్లు',
      newsEyebrow: 'తాజా సమాచారం',
      newsTitle: 'తాజా వార్తలు & మీడియా',
      allNewsBtn: 'అన్ని వార్తలు',
      transparencyEyebrow: 'పారదర్శకత',
      transparencyTitle: 'మా నిధులు & నిబద్ధత',
      transparencyDesc:
        'ప్రతి విరాళం మరియు భాగస్వామ్యం నేరుగా విద్య, ఆరోగ్యం, బాలల సహాయం మరియు మహిళా సాధికారత కార్యక్రమాలకు పారదర్శకమైన నివేదికలతో వినియోగించబడుతుంది.',
      governanceBtn: 'మా నిర్వహణ గురించి తెలుసుకోండి',
      ctaTitle: 'తదుపరి అడుగులో భాగస్వామ్యం అవ్వండి.',
      ctaDesc:
        'మీరు స్వచ్ఛంద సేవకుడిగా చేరాలనుకున్నా, సామాజిక కార్యక్రమంలో భాగస్వామి కావాలనుకున్నా లేదా సహాయం చేయాలనుకున్నా మమ్మల్ని సంప్రదించండి.',
      impactLabel: 'ప్రభావం'
    },
    stats: [
      { value: '1,500+', label: 'సహాయం పొందిన విద్యార్థులు & పిల్లలు' },
      { value: '45+', label: 'ఆరోగ్య & సేవా శిబిరాలు' },
      { value: '300+', label: 'సాధికారత పొందిన మహిళలు & కుటుంబాలు' },
      { value: '100%', label: 'క్షేత్రస్థాయి నిబద్ధత' }
    ],
    focusAreas: [
      {
        id: 'women',
        title: 'మహిళా సాధికారత',
        description:
          'మహిళలు ఆర్థికంగా స్వావలంబన సాధించేందుకు వృత్తి శిక్షణ, మార్గదర్శకత్వం మరియు ఉపాధి అవకాశాలు.'
      },
      {
        id: 'education',
        title: 'విద్య & నైపుణ్యాలు',
        description:
          'విద్యార్థులకు పాఠశాల కిట్లు, స్కాలర్‌షిప్‌లు మరియు యువతకు ఆచరణాత్మక నైపుణ్య శిక్షణ.'
      },
      {
        id: 'health',
        title: 'ఆరోగ్యం & సంక్షేమం',
        description:
          'ఉచిత వైద్య పరీక్షా శిబిరాలు, ఆరోగ్య అవగాహన మరియు అవసరమైన వైద్య సహాయం.'
      },
      {
        id: 'child',
        title: 'బాలల సహాయం',
        description:
          'పేద మరియు నిరాశ్రయ పిల్లలకు పోషకాహారం, విద్యా సామగ్రి మరియు సురక్షితమైన సంరక్షణ.'
      },
      {
        id: 'community',
        title: 'సామాజిక సేవ',
        description:
          'వృద్ధులు మరియు అవసరమైన కుటుంబాలకు ఆహార పంపిణీ, నిత్యావసరాలు మరియు ఆప్యాయతతో కూడిన సహాయం.'
      }
    ],
    initiatives: [
      {
        id: 'women-livelihood',
        title: 'మహిళా నైపుణ్య & ఉపాధి శిక్షణ',
        categoryKey: 'women',
        categoryLabel: 'మహిళా సాధికారత',
        location: 'సాధికారత కేంద్రాలు',
        summary:
          'మహిళలు స్వయం ఉపాధి పొందేందుకు టైలరింగ్, డిజిటల్ అక్షరాస్యత మరియు చిన్న వ్యాపార శిక్షణ.',
        impact: '180+ మహిళలకు శిక్షణ'
      },
      {
        id: 'school-kits',
        title: 'పాఠశాల కిట్లు & స్కాలర్‌షిప్ కార్యక్రమం',
        categoryKey: 'education',
        categoryLabel: 'విద్య & నైపుణ్యాలు',
        location: 'గ్రామీణ & పట్టణ పాఠశాలలు',
        summary:
          'ఆర్థిక ఇబ్బందులు చదువుకు ఆటంకం కాకుండా విద్యార్థులకు బ్యాగులు, నోట్‌బుక్స్ మరియు విద్యా సామగ్రి పంపిణీ.',
        impact: '500+ విద్యార్థులకు సహాయం'
      },
      {
        id: 'medical-camps',
        title: 'ఉచిత ఆరోగ్య & కంటి పరీక్షా శిబిరాలు',
        categoryKey: 'health',
        categoryLabel: 'ఆరోగ్యం & సంక్షేమం',
        location: 'స్థానిక సేవా కేంద్రాలు',
        summary:
          'వైద్యులు మరియు స్వచ్ఛంద సేవకుల సహకారంతో ఉచిత ఆరోగ్య పరీక్షలు మరియు మందుల పంపిణీ.',
        impact: '1,200+ వైద్య పరీక్షలు'
      },
      {
        id: 'child-care',
        title: 'బాలల పోషకాహార & సంరక్షణ కార్యక్రమం',
        categoryKey: 'child',
        categoryLabel: 'బాలల సహాయం',
        location: 'బాలల సంరక్షణ కేంద్రాలు',
        summary:
          'పేద కుటుంబాల పిల్లలకు పోషకాహారం, స్టేషనరీ మరియు విద్యా మార్గదర్శకత్వం.',
        impact: '350+ పిల్లలకు సహాయం'
      },
      {
        id: 'community-relief',
        title: 'అన్నదానం & సామాజిక సహాయ కార్యక్రమం',
        categoryKey: 'community',
        categoryLabel: 'సామాజిక సేవ',
        location: 'ఆశ్రమాలు & బస్తీలు',
        summary:
          'వృద్ధులు మరియు రోజువారీ కూలీ కుటుంబాలకు నెలవారీ భోజన మరియు నిత్యావసర సరుకుల పంపిణీ.',
        impact: '2,000+ భోజనాలు'
      }
    ],
    events: [
      {
        id: 'evt-1',
        title: 'వార్షిక విద్యా కిట్లు & స్కాలర్‌షిప్ పంపిణీ',
        date: 'రాబోయేది — తేదీ నవీకరించండి',
        location: 'జిల్లా ప్రభుత్వ పాఠశాల',
        summary:
          'నూతన విద్యా సంవత్సరంలో విద్యార్థులకు విద్యా సామగ్రి మరియు ప్రతిభా స్కాలర్‌షిప్‌ల పంపిణీ.',
        statusKey: 'Upcoming',
        statusLabel: 'రాబోయేది'
      },
      {
        id: 'evt-2',
        title: 'ఉచిత సాధారణ & కంటి వైద్య శిబిరం',
        date: 'ఇటీవలి — తేదీ నవీకరించండి',
        location: 'కమ్యూనిటీ వెల్ఫేర్ హాల్',
        summary:
          '250 మందికి పైగా ప్రజలకు ఉచిత ఆరోగ్య పరీక్షలు, వైద్య సలహాలు మరియు మందులు అందించబడ్డాయి.',
        statusKey: 'Recent',
        statusLabel: 'ఇటీవలి'
      },
      {
        id: 'evt-3',
        title: 'మహిళా స్వావలంబన వర్క్‌షాప్',
        date: 'ఇటీవలి — తేదీ నవీకరించండి',
        location: 'లీషా శిక్షణ కేంద్రం',
        summary:
          'స్థానిక మహిళా బృందాలకు వృత్తి శిక్షణ మరియు చిన్న వ్యాపార మార్గదర్శక కార్యక్రమం.',
        statusKey: 'Recent',
        statusLabel: 'ఇటీవలి'
      }
    ],
    news: [
      {
        id: 'news-1',
        title: 'గ్రామీణ విద్యా సహాయ కార్యక్రమాన్ని ప్రారంభించిన లీషా ఎంపవర్‌మెంట్ ఫౌండేషన్',
        date: '2026',
        source: 'ఫౌండేషన్ సమాచారం',
        summary:
          'గ్రామీణ పాఠశాలల విద్యార్థులకు విద్యా కిట్లు మరియు మార్గదర్శకత్వం అందించేందుకు మా సేవలను విస్తరిస్తున్నాము.'
      },
      {
        id: 'news-2',
        title: 'వారాంతపు ఆరోగ్య & పోషకాహార శిబిరంలో పాల్గొన్న స్వచ్ఛంద సేవకులు',
        date: '2026',
        source: 'సమాజ వార్తలు',
        summary:
          'స్థానిక వైద్యులు మరియు యువ స్వచ్ఛంద సేవకులు కలిసి అవసరమైన కుటుంబాలకు సేవ చేశారు.'
      },
      {
        id: 'news-3',
        title: 'మహిళా పారిశ్రామికవేత్తల కోసం కొత్త నైపుణ్యాభివృద్ధి బ్యాచ్ ప్రారంభం',
        date: '2026',
        source: 'ఫౌండేషన్ సమాచారం',
        summary:
          'మా రాబోయే వృత్తి శిక్షణ మరియు ఉపాధి సహాయ కార్యక్రమం కోసం దరఖాస్తులు ప్రారంభమయ్యాయి.'
      }
    ],
    gallery: [
      {
        id: 'gal-1',
        title: 'మహిళా సాధికారత శిక్షణ',
        category: 'మహిళా సాధికారత',
        caption: 'మహిళలకు స్వయం ఉపాధి నైపుణ్యాలలో ఆచరణాత్మక శిక్షణ.'
      },
      {
        id: 'gal-2',
        title: 'పాఠశాల కిట్ల పంపిణీ',
        category: 'విద్య & నైపుణ్యాలు',
        caption: 'విద్యార్థులకు నోట్‌బుక్స్ మరియు స్కూల్ బ్యాగుల పంపిణీ.'
      },
      {
        id: 'gal-3',
        title: 'వైద్య శిబిర సేవలు',
        category: 'ఆరోగ్యం & సంక్షేమం',
        caption: 'ప్రజలకు ఉచిత ఆరోగ్య పరీక్షలు నిర్వహిస్తున్న వైద్యులు.'
      },
      {
        id: 'gal-4',
        title: 'బాలల & సామాజిక సేవా కార్యక్రమం',
        category: 'సామాజిక సేవ',
        caption: 'పోషకాహారం మరియు నిత్యావసరాలు అందిస్తున్న స్వచ్ఛంద సేవకులు.'
      }
    ],
    about: {
      bannerTitle: 'లీషా ఎంపవర్‌మెంట్ ఫౌండేషన్ గురించి',
      visionEyebrow: 'మా దృక్పథం',
      visionTitle: 'ప్రతి ఒక్కరూ గౌరవంగా ఎదిగే సమాజం',
      visionDesc:
        'మహిళలు స్వావలంబనతో ఉండే, ప్రతి చిన్నారికి నాణ్యమైన విద్య అందే, మరియు ప్రతి కుటుంబానికి సమయానికి వైద్యం అందే బలమైన సమాజాన్ని మేము ఆశిస్తున్నాము.',
      missionEyebrow: 'మా లక్ష్యం',
      missionTitle: 'ఆచరణాత్మక సేవ, శాశ్వత మార్పు',
      missionDesc:
        'మహిళా సాధికారత, విద్య & నైపుణ్యాలు, ఆరోగ్యం & సంక్షేమం, బాలల సహాయం మరియు సామాజిక సేవలో క్షేత్రస్థాయి కార్యక్రమాలను అమలు చేయడం.',
      pillarsEyebrow: 'మా ప్రధాన స్తంభాలు',
      pillarsTitle: 'మేము సమాజానికి ఎలా సేవ చేస్తాము',
      governanceEyebrow: 'నాయకత్వం & నిర్వహణ',
      governanceTitle: 'బాధ్యతాయుతమైన సేవ',
      governanceDesc:
        'వ్యవస్థాపకుల కథనం, ట్రస్టీల బోర్డు, రిజిస్ట్రేషన్ వివరాలు (12A / 80G / CSR) మరియు వార్షిక నివేదికల కోసం ఈ విభాగాన్ని నవీకరించండి.',
      partnerBtn: 'మాతో భాగస్వామి అవ్వండి'
    },
    initiativesPage: {
      bannerTitle: 'మా కార్యక్రమాలు',
      bannerDesc:
        'మహిళా సాధికారత, విద్య, ఆరోగ్యం, బాలల సహాయం మరియు సామాజిక సేవలో శాశ్వత మార్పు కోసం రూపొందించిన కార్యక్రమాలు.',
      allFilter: 'అన్నీ'
    },
    eventsPage: {
      bannerTitle: 'ఈవెంట్లు & సేవా కార్యక్రమాలు',
      bannerDesc: 'మా ఇటీవలి సామాజిక సేవా కార్యక్రమాలు మరియు రాబోయే ఈవెంట్లను చూడండి.'
    },
    galleryPage: {
      bannerTitle: 'గ్యాలరీ',
      bannerDesc: 'మా సేవా కార్యక్రమాలు, వైద్య శిబిరాలు మరియు సాధికారత కార్యక్రమాల మధుర క్షణాలు.',
      placeholderHint: 'src/assets/ లో ఫోటోను జోడించండి'
    },
    newsPage: {
      bannerTitle: 'వార్తలు & మీడియా',
      bannerDesc: 'లీషా ఎంపవర్‌మెంట్ ఫౌండేషన్ నుండి తాజా కథనాలు, ప్రకటనలు మరియు వార్తలు.'
    },
    contactPage: {
      bannerTitle: 'సంప్రదించండి',
      bannerDesc:
        'లీషా ఎంపవర్‌మెంట్ ఫౌండేషన్‌తో కలిసి పనిచేయడానికి, స్వచ్ఛంద సేవకుడిగా చేరడానికి లేదా మరిన్ని వివరాల కోసం మమ్మల్ని సంప్రదించండి.',
      infoTitle: 'సంప్రదింపు వివరాలు',
      infoDesc: 'భాగస్వామ్యాలు, స్వచ్ఛంద సేవకులు మరియు సామాజిక విచారణలకు స్వాగతం.',
      orgLabel: 'సంస్థ పేరు',
      emailLabel: 'ఇమెయిల్',
      phoneLabel: 'ఫోన్',
      addressLabel: 'చిరునామా',
      formTitle: 'మాకు సందేశం పంపండి',
      nameLabel: 'పూర్తి పేరు',
      namePlaceholder: 'మీ పేరు',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'విచారణ రకం',
      subjects: [
        'స్వచ్ఛంద సేవ / భాగస్వామ్యం',
        'మహిళా సాధికారత',
        'విద్య & బాలల సహాయం',
        'వైద్య శిబిరం',
        'సాధారణ విచారణ'
      ],
      messageLabel: 'సందేశం',
      messagePlaceholder: 'మీరు ఎలా సహాయం చేయాలనుకుంటున్నారు లేదా ఏ వివరాలు కావాలి?',
      sendBtn: 'సందేశం పంపండి',
      successTitle: 'మమ్మల్ని సంప్రదించినందుకు ధన్యవాదాలు!',
      successDesc:
        'మీ సందేశం నమోదైంది. మీరు నేరుగా ఈ ఇమెయిల్ ద్వారా కూడా మమ్మల్ని సంప్రదించవచ్చు:',
      sendAnotherBtn: 'మరో సందేశం పంపండి'
    },
    footer: {
      quickLinks: 'ముఖ్య లింకులు',
      focusAreas: 'ప్రధాన రంగాలు',
      getInTouch: 'సంప్రదించండి',
      rights: 'అన్ని హక్కులు ప్రత్యేకించబడినవి.',
      builtWith: 'సమాజ సాధికారత లక్ష్యంతో నిర్మించబడింది.'
    }
  }
};
