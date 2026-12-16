export type CitySlug = 'manali' | 'rishikesh' | 'udaipur' | 'pushkar';

export interface Destination {
  slug: CitySlug;
  name: string;
  nameHindi: string;
  state: string;
  /** Vehicle registration code, as painted on number plates. */
  stateCode: string;
  tagline: string;
  description: string;
  intro: string;
}

export const destinations: readonly Destination[] = [
  {
    slug: 'manali',
    name: 'Manali',
    nameHindi: 'मनाली',
    state: 'Himachal Pradesh',
    stateCode: 'HP',
    tagline: 'Snow peaks, pine forest and mountain bends',
    description:
      'Compare motorcycle and scooter rentals in Manali and the Kullu Valley, with deposits and conditions, before you plan your mountain trip.',
    intro:
      'Mountain roads ask more of you and the bike. Check licence requirements, route restrictions, deposits, insurance and the provider’s terms before you ride.',
  },
  {
    slug: 'rishikesh',
    name: 'Rishikesh',
    nameHindi: 'ऋषिकेश',
    state: 'Uttarakhand',
    stateCode: 'UK',
    tagline: 'River roads, bridges and quiet hill trails',
    description:
      'Find bike and scooty rentals in Rishikesh. Compare local providers, deposits and conditions for your riverside trip.',
    intro:
      'A scooty suits getting around town, and a motorcycle suits the hills beyond it. Review the rental agreement, permitted routes, parking rules and required documents.',
  },
  {
    slug: 'udaipur',
    name: 'Udaipur',
    nameHindi: 'उदयपुर',
    state: 'Rajasthan',
    stateCode: 'RJ',
    tagline: 'Lakes, palaces and old-city lanes',
    description:
      'Compare bike rentals in Udaipur, Rajasthan, for exploring its lakes, heritage streets and nearby attractions.',
    intro:
      'A bike lets you explore Udaipur at your own pace. Review bike categories, rental rates, security deposits and pickup details with the provider before you send a request.',
  },
  {
    slug: 'pushkar',
    name: 'Pushkar',
    nameHindi: 'पुष्कर',
    state: 'Rajasthan',
    stateCode: 'RJ',
    tagline: 'Desert edges, ghats and fairground lights',
    description:
      'Explore Pushkar on a local bike or scooter rental. Discover providers and compare rental details for your Rajasthan trip.',
    intro:
      'Pushkar is small, and a bike opens up the desert around it. Check the rental terms, deposit, fuel policy and pickup arrangements first.',
  },
];

export const getDestination = (slug: string) =>
  destinations.find((destination) => destination.slug === slug);
