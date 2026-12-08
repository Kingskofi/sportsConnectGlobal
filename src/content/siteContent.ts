export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/[FORMSPREE_FORM_ID]';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  statusLabel?: string;
}

export interface StakeholderItem {
  id: string;
  label: string;
  iconName: 'shield' | 'landmark' | 'megaphone' | 'award' | 'graduation' | 'trending';
}

export interface ValueItem {
  number: string;
  title: string;
}

export interface StructureRole {
  title: string;
  scope?: string;
}

export interface SocialPlaceholder {
  platform: string;
  placeholder: string;
}

export const siteContent = {
  brand: {
    name: 'Sports Connect Global',
    tagline: 'Sport Without Borders',
    copyrightYear: '2026',
  },

  navigation: {
    links: [
      { label: 'Services', href: '#services' },
      { label: 'Who We Serve', href: '#who-we-serve' },
      { label: 'About', href: '#about' },
      { label: 'Team', href: '#team' },
      { label: 'Contact', href: '#contact' },
    ] satisfies NavItem[],
  },

  hero: {
    headline: 'Where Sport Meets Opportunity',
    subtext: 'Sports consultancy, marketing and talent connection with a global network.',
    primaryButton: {
      label: 'Our Services',
      href: '#services',
    },
    secondaryButton: {
      label: 'Engage Us',
      href: '#contact',
    },
    imageSrc: '/src/assets/images/hero_global_stadium_1796759078189.jpg',
    imageAlt:
      'Architectural wide view of a floodlit international sports stadium and athletic track at twilight',
  },

  visionMission: {
    kicker: 'Purpose',
    heading: 'Vision & Mission',
    vision: {
      label: 'Our Vision',
      text: 'A world where every sporting stakeholder, from grassroots athlete to global brand, is connected to the right partner and opportunity.',
    },
    mission: {
      label: 'Our Mission',
      text: 'To connect, develop and commercialize sport worldwide through consultancy, events, talent pathways and partnerships that create value on and off the field.',
    },
  },

  services: {
    kicker: '',
    heading: 'Our services',
    items: [
      {
        number: '',
        title: 'Consultancy & Advisory',
        description:
          'Strategy, governance, commercial planning and capacity building for clubs, federations, leagues and sports ministries.',
      },
      {
        number: '',
        title: 'Sports Marketing & Sponsorship',
        description:
          'Sponsorship sourcing and activation, brand partnerships, fan engagement and consumer research.',
      },
      {
        number: '',
        title: 'Event Management',
        description:
          'Tournaments, summits, trials, camps, masterclasses and networking forums.',
      },
      {
        number: '',
        title: 'Talent Development & Representation',
        description:
          'Talent identification, showcases, scholarship and placement pathways, career and education support (with strict safeguarding and licensing compliance).',
      },
      {
        number: '',
        title: 'Workshops, Training & Forums',
        description:
          'Sports business, sports law, coaching and administration programmes, in person and online.',
      },
      {
        number: '',
        title: 'Research & Insights',
        description:
          'Market studies, audience data and impact reports for brands and investors.',
      },
      {
        number: '',
        title: 'Digital Community Platform',
        statusLabel: 'Coming soon',
        description:
          'Member app and network connecting athletes, clubs, scouts, sponsors and fans.',
      },
      {
        number: '',
        title: 'Community & Development Programmes',
        description:
          'Grassroots initiatives, equipment support and school or university partnerships, funded by sponsors and grants.',
      },
    ] satisfies ServiceItem[],
  },

  whoWeServe: {
    kicker: '',
    heading: 'Who We Serve',
    items: [
      {
        id: 'clubs-federations',
        label: 'Clubs, academies and federations',
        iconName: 'shield',
      },
      {
        id: 'leagues-governments',
        label: 'Leagues, event owners and governments or sports ministries',
        iconName: 'landmark',
      },
      {
        id: 'brands-sponsors',
        label: 'Brands and sponsors entering new sports markets',
        iconName: 'megaphone',
      },
      {
        id: 'athletes-agents',
        label: 'Athletes, families and agents seeking verified opportunities',
        iconName: 'award',
      },
      {
        id: 'universities-development',
        label: 'Universities, schools and development organisations',
        iconName: 'graduation',
      },
      {
        id: 'investors-media',
        label: 'Investors and media companies',
        iconName: 'trending',
      },
    ] satisfies StakeholderItem[],
  },

  about: {
    kicker: '',
    heading: 'Core Values',
    imageSrc: '/src/assets/images/about_stadium_architecture_1796759079422.jpg',
    imageAlt:
      'Modern glass concourse overlooking a floodlit international stadium arena at dusk',
    valuesHeading: 'Core Values',
    values: [
      { number: '', title: 'Integrity' },
      { number: '', title: 'Inclusion' },
      { number: '', title: 'Partnership' },
      { number: '', title: 'Excellence' },
      { number: '', title: 'Athlete Welfare' },
    ] satisfies ValueItem[],
  },

  structure: {
    kicker: '',
    heading: 'Our Team',
    roles: [
      {
        title: 'Founder / Managing Director',
      },
      {
        title: 'Head of Events & Programmes',
      },
      {
        title: 'Finance, Legal & Compliance Lead',
      },
      {
        title: 'Head of Marketing & Sponsorship',
      },
      {
        title: 'Head of Technology & Digital Community',
      },
    ] satisfies StructureRole[],
  },

  contact: {
    kicker: '',
    heading: 'Contact us',
    details: [
      { label: 'Email', value: 'sportsconnectglobal@gmail.com' },
      { label: 'Telephone', value: '+233541190367' },
      { label: 'Headquarters', value: 'Accra, Ghana' },
    ],
    form: {
      fullNameLabel: 'Full Name',
      emailLabel: 'Email',
      organisationLabel: 'Organisation',
      enquiryTypeLabel: 'Enquiry Type',
      enquiryTypePlaceholder: 'Select an enquiry type',
      extraEnquiryOptions: ['General Enquiry', 'Press/Media'],
      messageLabel: 'Message',
      consentLabel:
        'I consent to Sports Connect Global processing my submitted information to respond to this enquiry.',
      submitLabel: 'Send Enquiry',
      submittingLabel: 'Sending...',
      successMessage:
        'Thank you. Your enquiry has been sent and our team will respond shortly.',
      errorMessage:
        'We could not submit your enquiry right now. Please try again or contact us directly at sportsconnectglobal@gmail.com.',
    },
  },

  footer: {
    socials: [
      { platform: 'Instagram', placeholder: 'https://www.instagram.com/sportsconnectglobal/' },
      { platform: 'YouTube', placeholder: 'https://www.youtube.com/@SportsConnectGlobal' },
    ] satisfies SocialPlaceholder[],
    legalLinks: {
      privacy: 'Privacy',
      terms: 'Terms',
    },
    legalContent: {
      privacy: {
        title: 'Privacy Policy',
        body: [
          'Sports Connect Global respects your privacy and handles all enquiry submissions in accordance with applicable data protection standards.',
          'Information submitted via the Engage Us form is used solely to review and respond to your enquiry.',
          'Contact: sportsconnectglobal@gmail.com.'
        ],
      },
      terms: {
        title: 'Terms of Use',
        body: [
          'This website serves to provide information about Sports Connect Global.',
          'Contact: sportsconnectglobal@gmail.com.',
        ],
      },
    },
  },
} as const;
