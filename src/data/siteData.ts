export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string;
  iconName: 'trees' | 'sprout' | 'shovel' | 'scissors';
}

export interface BeforeAfterPair {
  id: string;
  title: string;
  locationLabel: string;
  description: string;
  beforeSrc: string;
  beforeAlt: string;
  afterSrc: string;
  afterAlt: string;
}

export interface GalleryMediaItem {
  id: string;
  type: 'photo' | 'video';
  src: string;
  poster?: string;
  title: string;
  category: string;
  alt: string;
  aspect?: 'landscape' | 'portrait' | 'square';
}

export interface WhyChooseItem {
  id: string;
  title: string;
  lead: string;
  description: string;
  iconName: 'shield' | 'eye' | 'home' | 'clock';
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const BUSINESS_INFO = {
  name: 'Darian Home Services',
  owner: 'Darian Brown',
  bioTagline: 'God 1st. Father. CSRA Landscaper.',
  phoneDisplay: '706-262-0595',
  phoneHref: 'tel:+17062620595',
  smsHref: 'sms:+17062620595',
  serviceArea: 'CSRA (Central Savannah River Area)',
  facebookUrl: 'https://www.facebook.com/DarianBrown0/',
  messengerUrl: 'https://m.me/DarianBrown0',
  handle: 'darianhomeservices',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'tree-pruning',
    number: '01',
    title: 'Tree Pruning & Limb Removal',
    summary:
      'I handle selective lower-limb clearing, trunk cleanups, and tall canopy shaping so sunlight reaches what grows underneath.',
    details:
      'From clearing low branches off plum and ornamental trees to shaping tall boundary growth with pole trimmers, I make every cut with care for the health of your yard.',
    iconName: 'trees',
  },
  {
    id: 'planting',
    number: '02',
    title: 'Tree & Flower Planting',
    summary:
      'I install trees, shrubs, and seasonal flowers to bring fresh structure and curb appeal to your property.',
    details:
      'I do hands-on planting built around your home’s layout, giving your beds and open lawn spaces clean, lasting greenery.',
    iconName: 'sprout',
  },
  {
    id: 'overgrown-cleanups',
    number: '03',
    title: 'Overgrown Yard & Vine Cleanups',
    summary:
      'I take on heavy clearing for neglected yards, thick wall vines, and overgrown brush that other lawn crews kept passing on.',
    details:
      'When overgrowth gets out of hand around brick walls, side yards, and AC units, I tackle the heavy cutback and cleanup from top to bottom.',
    iconName: 'shovel',
  },
  {
    id: 'hedge-lawn-care',
    number: '04',
    title: 'Hedge, Shrub & Lawn Care',
    summary:
      'I provide crisp hedge shaping, foundation bush trimming, clean lawn edges, and careful residential upkeep without rushing through your yard.',
    details:
      'I trim carefully around walkways, porches, poolsides, and driveways—taking the time to leave your home looking neat and respected.',
    iconName: 'scissors',
  },
];

export const BEFORE_AFTER_PAIRS: BeforeAfterPair[] = [
  {
    id: 'driveway-hedges',
    title: 'Driveway Hedge & Lawn Line Restoration',
    locationLabel: 'CSRA Property',
    description:
      'I cleared back and balanced these tall, overgrown shrubs lining the driveway to open up the yard and crisp lawn border.',
    beforeSrc: '/media/photos/ba1-before.jpg',
    beforeAlt: 'Before cleanup: tall overgrown hedges crowding a residential driveway and lawn in the CSRA',
    afterSrc: '/media/photos/ba1-after.jpg',
    afterAlt: 'After cleanup: trimmed driveway border with open lawn and clear sightlines',
  },
  {
    id: 'front-porch-shrubs',
    title: 'Front Porch Foundation Shrubs',
    locationLabel: 'CSRA Property',
    description:
      'I sculpted these overgrown foundation bushes down below window height so the brick siding and windows could breathe again.',
    beforeSrc: '/media/photos/ba2-before.jpg',
    beforeAlt: 'Before trimming: tall untrimmed bushes blocking windows along a brick home',
    afterSrc: '/media/photos/ba2-after.jpg',
    afterAlt: 'After trimming: evenly trimmed low shrubs framing the front porch',
  },
  {
    id: 'backyard-hedge-row',
    title: 'Precision Hedge Shaping & Edging',
    locationLabel: 'CSRA Property',
    description:
      'I cut this uneven hedge growth down to a clean, level top and tight side profile alongside freshly tended grass.',
    beforeSrc: '/media/photos/ba3-before.jpg',
    beforeAlt: 'Before shaping: uneven overgrown backyard hedge row in bright sunlight',
    afterSrc: '/media/photos/ba3-after.jpg',
    afterAlt: 'After shaping: crisp flat-topped green hedge and tidy lawn',
  },
  {
    id: 'curbside-shrub-cutback',
    title: 'Curbside Tree & Shrub Sculpting',
    locationLabel: 'CSRA Property',
    description:
      'I trimmed back this dense front-corner growth into a compact, rounded shape to restore clean street visibility.',
    beforeSrc: '/media/photos/ba4-before.jpg',
    beforeAlt: 'Before sculpting: oversized front yard shrub blocking the view of a brick home and street',
    afterSrc: '/media/photos/ba4-after.jpg',
    afterAlt: 'After sculpting: neatly rounded front shrub and clear curb line',
  },
];

export const GALLERY_ITEMS: GalleryMediaItem[] = [
  {
    id: 'vid-hedge-trimming',
    type: 'video',
    src: '/media/videos/hedge-trimming-reel.mp4',
    poster: '/media/photos/hedge-trimming-poster.jpg',
    title: 'Hedge Trimming & Yard Care in Action',
    category: 'Video · Hedge & Lawn Care',
    alt: 'Video of me trimming residential hedges from a ladder in the CSRA',
    aspect: 'portrait',
  },
  {
    id: 'vid-overgrown-cleanup',
    type: 'video',
    src: '/media/videos/overgrown-cleanup-reel.mp4',
    poster: '/media/photos/overgrown-cleanup-poster.jpg',
    title: 'Overgrown Brick Wall & Vine Cleanup',
    category: 'Video · Overgrown Yard Cleanup',
    alt: 'Video of me clearing heavy overgrown vines and brush next to a brick home',
    aspect: 'portrait',
  },
  {
    id: 'photo-pergola',
    type: 'photo',
    src: '/media/photos/pergola-lawn-view.jpg',
    title: 'Vine-Draped Pergola & Maintained Lawn',
    category: 'Hedge & Lawn Care',
    alt: 'Wooden pergola framed with green climbing vines overlooking a neatly mowed lawn in the CSRA',
    aspect: 'portrait',
  },
  {
    id: 'photo-poolside',
    type: 'photo',
    src: '/media/photos/poolside-trimming.jpg',
    title: 'Poolside Patio Hedge Trimming',
    category: 'Hedge & Shrub Care',
    alt: 'Trimming shrubs behind a stone waterfall pool patio in the CSRA',
    aspect: 'landscape',
  },
  {
    id: 'photo-ba1-after',
    type: 'photo',
    src: '/media/photos/ba1-after.jpg',
    title: 'Cleared Driveway Bed & Crisp Lawn Edge',
    category: 'Overgrown Cleanup',
    alt: 'Freshly cleared driveway landscape bed and green lawn edge',
    aspect: 'landscape',
  },
  {
    id: 'photo-ba3-after',
    type: 'photo',
    src: '/media/photos/ba3-after.jpg',
    title: 'Level-Cut Residential Hedge Line',
    category: 'Hedge & Shrub Care',
    alt: 'Evenly trimmed green hedge row along a residential lawn in the CSRA',
    aspect: 'landscape',
  },
  {
    id: 'photo-vine-brick',
    type: 'photo',
    src: '/media/photos/vine-cleanup-brick.jpg',
    title: 'Heavy Vine Pull-Down by Brick Wall',
    category: 'Overgrown Cleanup',
    alt: 'Pulling down thick overgrown vines from a residential brick wall near an AC unit',
    aspect: 'portrait',
  },
  {
    id: 'photo-pole-trimmer',
    type: 'photo',
    src: '/media/photos/pole-trimmer-shrubs.jpg',
    title: 'Telescopic Pole Pruning on Tall Growth',
    category: 'Tree & Shrub Pruning',
    alt: 'Using a telescopic pole hedge trimmer on tall overgrown shrubs beside a home',
    aspect: 'portrait',
  },
  {
    id: 'photo-ba2-after',
    type: 'photo',
    src: '/media/photos/ba2-after.jpg',
    title: 'Trimmed Foundation Shrubs Below Windows',
    category: 'Hedge & Shrub Care',
    alt: 'Foundation bushes neatly trimmed below window height along a brick home',
    aspect: 'landscape',
  },
  {
    id: 'photo-ba4-after',
    type: 'photo',
    src: '/media/photos/ba4-after.jpg',
    title: 'Sculpted Corner Shrub & Curb Appeal',
    category: 'Hedge & Shrub Care',
    alt: 'Rounded front yard bush neatly shaped beside a residential driveway and brick house',
    aspect: 'landscape',
  },
  {
    id: 'photo-wall-pruning',
    type: 'photo',
    src: '/media/photos/wall-pruning-action.jpg',
    title: 'Clearing Overgrown Wall Foliage',
    category: 'Overgrown Cleanup',
    alt: 'Removing dense dead and overgrown foliage clinging to a brick exterior wall',
    aspect: 'portrait',
  },
  {
    id: 'photo-side-yard',
    type: 'photo',
    src: '/media/photos/side-yard-hedges.jpg',
    title: 'Side-Yard Shrub Line & Walkway',
    category: 'Hedge & Shrub Care',
    alt: 'Neatly shaped row of green shrubs along a shaded side yard next to a brick home',
    aspect: 'portrait',
  },
  {
    id: 'photo-ba1-before',
    type: 'photo',
    src: '/media/photos/ba1-before.jpg',
    title: 'Pre-Cleanup Overgrown Driveway Hedges',
    category: 'Before Cleanup',
    alt: 'Tall untamed hedges before clearing and balancing the yard border',
    aspect: 'landscape',
  },
  {
    id: 'photo-ba2-before',
    type: 'photo',
    src: '/media/photos/ba2-before.jpg',
    title: 'Pre-Trim Overgrown Front Bushes',
    category: 'Before Cleanup',
    alt: 'Overgrown shrubs obscuring brick siding before trimming',
    aspect: 'landscape',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'reliability',
    title: 'Reliable Help You Can Count On',
    lead: 'Finding reliable help is tough for a lot of people. That’s why I do what I do.',
    description:
      'No endless delays or disappearing between visits. When I put you on my schedule in the CSRA, I show up and finish the job.',
    iconName: 'shield',
  },
  {
    id: 'attention',
    title: 'Never Rushed, Detail-Focused',
    lead: 'I’m not out here trying to rush through 20 yards just to get to the next one.',
    description:
      'I give every property steady, careful work—taking the time needed to shape hedges cleanly, clear brush, and do the best job I can within the time I have.',
    iconName: 'eye',
  },
  {
    id: 'respect',
    title: 'Respect for Your Home',
    lead: 'At the end of the day, it’s not just another yard to me. It’s somebody’s home, and I respect that.',
    description:
      'I treat your yard with genuine pride so you feel cared for—not like someone hurried just to get done and get gone.',
    iconName: 'home',
  },
  {
    id: 'tough-jobs',
    title: 'I Handle the Jobs Others Pass On',
    lead: 'The yard person kept passing on it and eventually... it got too big.',
    description:
      'Whether it’s selective tree pruning around delicate plants or an overgrown wall cleanup nobody else wanted to fool with, I step in and get it handled.',
    iconName: 'clock',
  },
];

export const CUSTOMER_STORY = {
  eyebrow: 'From My Facebook Page',
  headline: '“I owe you an apology.” — How One Plum Tree Showed Why Reliability Matters',
  paragraphs: [
    'About a year earlier, I pulled up to a home for an estimate—and another landscaper was already standing in the yard. I looked at my phone to make sure I had the right address. I did. I had just never shown up 30 seconds behind another landscaper before, and I honestly didn’t know what to do.',
    'I figured maybe he wanted to compare prices, so I just waited patiently. As the other landscaper walked back to his truck, he looked over at me and said, “Too late... somebody beat you to it.” He didn’t even want to hear me out. To be honest, I was a little angry after that, but I kept it pushing.',
    'About a year later, my phone rang. It was him. When I pulled into the driveway, he walked out before I even got out of the truck. The first thing he said was, “I owe you an apology.”',
    'He explained that the other landscaper just wasn’t reliable—every time they were supposed to do the work, something came up, and one delay turned into another until nothing ever got done. He pointed to a plum tree and said he wanted the lower limbs removed and the trunk cleaned up so more sunlight could reach the cast iron plants growing underneath. He had called around trying to find someone to do it, but nobody wanted to fool with pruning the tree the way he wanted.',
    'I got to work, and a little while later, the bottom branches were gone, the trunk was cleaned up, and sunlight was finally reaching the plants below. As I packed my tools away, I couldn’t help but think: finding reliable help is tough for a lot of people. That’s why I do what I do.',
  ],
  closingLine:
    'Finding reliable help is tough for a lot of people. That’s why I do what I do.',
};

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-area',
    category: 'Service Area',
    question: 'Where do you work?',
    answer:
      'At Darian Home Services, we serve homeowners across the CSRA (Central Savannah River Area).',
  },
  {
    id: 'faq-quote',
    category: 'Quotes & Scheduling',
    question: 'How do I request a quote?',
    answer:
      'You can call or text me directly at 706-262-0595, send a message on Facebook Messenger, or use the quick quote form below to start a text with your yard details.',
  },
  {
    id: 'faq-services',
    category: 'Services',
    question: 'What kinds of yard work do you take on?',
    answer:
      'I handle tree pruning and lower-limb removal, tree and flower planting, heavy overgrown yard and vine cleanups, and residential hedge, shrub, and lawn care.',
  },
  {
    id: 'faq-approach',
    category: 'Approach',
    question: 'What makes your approach different from other lawn crews?',
    answer:
      'I am not out here trying to rush through 20 yards just to get to the next one. I take my time, pay attention to the details, and treat every yard like somebody’s home—even the overgrown jobs other crews kept passing on.',
  },
];
