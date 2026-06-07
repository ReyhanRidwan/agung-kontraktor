/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  name: string;
  category: string;
  location: string;
  challenge: string;
  solution: string;
  beforeImg: string;
  afterImg: string;
  gallery: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  iconName: string; // Dynamic identifier for lucide icons
  features: string[];
}

export interface Article {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  content: string[];
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  projectType: string;
  review: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'layanan' | 'biaya' | 'timeline' | 'garansi';
}
