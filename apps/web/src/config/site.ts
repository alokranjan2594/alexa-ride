export const site = {
  name: 'Alexa Ride',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.alexaride.in',
  description:
    'Find bikes and scooters from local rental partners in Manali, Rishikesh, Udaipur and Pushkar.',
  platformFeeRupees: 50,
} as const;
