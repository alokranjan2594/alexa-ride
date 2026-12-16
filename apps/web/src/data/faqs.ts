import { site } from '@/config/site';

export const faqs = [
  {
    question: 'How does Alexa Ride work?',
    answer:
      'Choose your destination and dates, compare bikes from local rental partners, review the terms and send a booking request.',
  },
  {
    question: `Is ₹${site.platformFeeRupees} the full rental price?`,
    answer: `No. ₹${site.platformFeeRupees} is the proposed Alexa Ride platform fee. The rental price, deposit, taxes and add-ons are separate.`,
  },
  {
    question: 'Does Alexa Ride own the bikes?',
    answer: 'No. Bikes are listed by independent local rental partners, who own and maintain them.',
  },
  {
    question: 'What documents do I need?',
    answer:
      'Expect to show a valid driving licence and identity proof. Requirements vary, so confirm them with the rental partner.',
  },
  {
    question: 'Can I book a bike today?',
    answer:
      'Not yet. This is a preview of Alexa Ride. Live bikes, prices and booking will open once rental partners are on board.',
  },
  {
    question: 'How can I list my bikes?',
    answer:
      'Visit the partners page to see how it will work. Registration opens when the partner form is connected.',
  },
] as const;
