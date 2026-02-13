
import React from 'react';
import { Game, Testimonial, FAQItem } from './types';

export const WHATSAPP_NUMBER = "03088322002";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

export const GAMES: Game[] = [
  {
    id: 'cricket',
    title: 'Cricket',
    image: 'https://picsum.photos/seed/cricket/800/600',
    description: 'Experience real-time action with zero lag. All games are streamed live and 100% transparent.'
  },
  {
    id: 'football',
    title: 'Football',
    image: 'https://picsum.photos/seed/football/800/600',
    description: 'The world\'s most popular sport, live in your hand with instant updates and fair play.'
  },
  {
    id: 'racing',
    title: 'Horse/Dog Racing',
    image: 'https://picsum.photos/seed/racing/800/600',
    description: 'High-speed professional racing. Track every stride and result in real-time.'
  },
  {
    id: 'casino',
    title: 'Live Casino',
    image: 'https://picsum.photos/seed/casino/800/600',
    description: 'A premium casino experience from the comfort of your home with professional live dealers.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Ahmed Khan",
    rating: 5,
    comment: "Fastest service in Pakistan! Deposit was credited within a minute."
  },
  {
    id: 2,
    name: "Faisal Shah",
    rating: 5,
    comment: "Reliable and honest. Withdrew my profits in less than 5 minutes. Highly recommended!"
  },
  {
    id: 3,
    name: "Zeeshan Ali",
    rating: 5,
    comment: "Great support and transparent games. Ali BPX is definitely the most trusted dealer."
  },
  {
    id: 4,
    name: "Usman Raza",
    rating: 5,
    comment: "I've tried many services, but the speed here is unmatched. Professional team."
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 1,
    question: "How to deposit?",
    answer: "To deposit credits, simply message our official agents on WhatsApp at 03088322002. They will guide you through our secure payment methods."
  },
  {
    id: 2,
    question: "Is it live?",
    answer: "Yes, 100% real-time. All our games are streamed live without any delay, ensuring complete transparency for our users."
  },
  {
    id: 3,
    question: "Minimum withdrawal?",
    answer: "Withdrawals are unlimited and extremely fast. You can request your profit anytime, and it will be processed within 5 minutes."
  }
];
