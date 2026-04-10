// ============================================================
// 🇬🇧 ENGLISH TEXTS — Edit here to change the English content
// ============================================================

export const en = {
  nav: {
    service: 'Service',
    howItWorks: 'How it works',
    benefits: 'Benefits',
    artist: 'The artist',
    pricing: 'Pricing',
    contact: 'Contact',
  },

  hero: {
    badge: 'Music for care homes',
    title: 'Music that touches.',
    titleAccent: 'Memories that live.',
    subtitle:
      'Professional musical performances that connect, inspire and bring joy to residents — in care homes in the Wageningen region.',
    cta: 'Plan a performance',
    ctaSecondary: 'More information',
  },

  // ============================================================
  // ✏️ EDIT THIS SECTION — Update your service description below
  // ============================================================
  services: {
    badge: 'Our offer',
    title: 'Musical performances full of warmth',
    description:
      'We bring professional artists to your care home for a unique musical experience. The performances are specially designed for elderly people: interactive, cosy and emotionally connecting. With music from the 60s, 70s and 80s, we awaken beautiful memories and create a warm, festive moment for your residents.',
    items: [
      {
        icon: '🎵',
        title: 'Live music',
        // ✏️ Edit this text to match your own description
        description:
          'Atmospheric live performances with music from the 60s, 70s and 80s — the years your residents treasure.',
      },
      {
        icon: '🤝',
        title: 'Interaction & participation',
        // ✏️ Edit this text to match your own description
        description:
          'The artist invites residents to sing along, clap and move. Active participation is central.',
      },
      {
        icon: '😊',
        title: 'Wellbeing & experience',
        // ✏️ Edit this text to match your own description
        description:
          'Music stimulates memories, reduces stress and improves mood — scientifically proven.',
      },
    ],
  },
  // ============================================================

  howItWorks: {
    badge: 'Easy to plan',
    title: 'How it works',
    steps: [
      {
        number: '01',
        title: 'Get in touch',
        description:
          'Send us a message via the contact form or by email. We respond within 24 hours.',
      },
      {
        number: '02',
        title: 'We plan together',
        description:
          'We discuss your wishes, a suitable date and the programme for your residents.',
      },
      {
        number: '03',
        title: 'Enjoy the performance',
        description:
          'The artist comes to your location and provides an unforgettable musical afternoon.',
      },
    ],
  },

  benefits: {
    badge: 'Why HappyOuderen',
    title: 'Benefits for your care home',
    items: [
      {
        icon: '🌟',
        title: 'Improved atmosphere',
        description: 'A performance brings life and energy to the centre.',
      },
      {
        icon: '🧠',
        title: 'Cognitive stimulation',
        description: 'Music activates memories and stimulates the mind.',
      },
      {
        icon: '💃',
        title: 'Social connection',
        description: 'Residents experience a special moment together.',
      },
      {
        icon: '📋',
        title: 'Fully organised',
        description: "We arrange everything — you don't have to do anything.",
      },
      {
        icon: '💰',
        title: 'Transparent pricing',
        description: 'Fairly priced, no hidden costs.',
      },
      {
        icon: '🎯',
        title: 'Tailor-made',
        description: 'The programme is tailored to your residents and wishes.',
      },
    ],
  },

  video: {
    badge: 'See for yourself',
    title: 'A preview of our performances',
    description:
      'See how our artists connect with residents and create an unforgettable atmosphere.',
    placeholder: 'Video demonstration',
    placeholderSub: 'Coming soon',
  },

  artist: {
    badge: 'Who comes to visit',
    title: 'The artist',
    name: 'Artist name',
    bio: 'A short description of the artist goes here. Who are they, what makes them special, and why do they connect so well with elderly residents?',
    highlights: [
      'Years of experience performing in care homes',
      'Repertoire of well-known classics and sing-along favourites',
      'Warm and personal contact with the audience',
    ],
    photoAlt: 'Photo of the artist',
    photoPlaceholder: true,
  },

  pricing: {
    badge: 'Clear pricing',
    title: 'What does it cost?',
    description: 'No hidden costs. You know exactly what you pay upfront.',
    note: 'Prices include travel costs within the Wageningen region.',
    ctaText: 'Request a quote',
    packages: [
      {
        name: 'Standard performance',
        duration: '± 1 hour',
        price: 'On request',
        priceNote: 'per performance',
        includes: [
          'Live music with well-known songs',
          'Interaction with residents',
          'No preparation needed on your part',
          'Travel costs included (Wageningen region)',
        ],
        highlighted: false,
      },
    ],
  },

  contact: {
    badge: 'Interested?',
    title: 'Get in touch',
    subtitle:
      "Would you like to plan a performance or do you have questions? We'd love to hear from you!",
    directContact: 'Or contact us directly:',
    email: 'info@happyouderen.nl',
    trustItems: [
      { icon: '⚡', text: 'Response within 24 hours' },
      { icon: '🤝', text: 'No-obligation consultation' },
      { icon: '📍', text: 'Wageningen region' },
      { icon: '✅', text: 'Fully organised' },
    ],
    form: {
      name: 'Name',
      namePlaceholder: 'Your name',
      organization: 'Organisation',
      organizationPlaceholder: 'Name of the care home',
      email: 'Email address',
      emailPlaceholder: 'your@email.com',
      phone: 'Phone number (optional)',
      phonePlaceholder: '+31 6 00 00 00 00',
      message: 'Message',
      messagePlaceholder:
        'Tell us more about your wishes, the size of the group and a preferred date...',
      submit: 'Send message',
      sending: 'Sending...',
      success:
        'Thank you for your message! We will get back to you as soon as possible.',
      error:
        'Something went wrong. Please try again or send an email to info@happyouderen.nl',
    },
  },

  footer: {
    tagline: 'Music that connects. Memories that live.',
    region: 'Wageningen region and surroundings',
    links: {
      service: 'Service',
      howItWorks: 'How it works',
      contact: 'Contact',
    },
    copyright: `© ${new Date().getFullYear()} HappyOuderen. All rights reserved.`,
  },
}
