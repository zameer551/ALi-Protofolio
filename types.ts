
export interface Game {
  id: string;
  title: string;
  image: string;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  rating: number;
  comment: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}
