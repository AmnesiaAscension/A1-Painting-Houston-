
import React from 'react';
import { PaintBucket, Home, Building2, Droplets, ShieldCheck, Waves } from 'lucide-react';

// Business contact information and ratings
export const BUSINESS_INFO = {
  name: "A1 Painting",
  phone: "(713) 555-0123",
  phoneRaw: "7135550123",
  address: "Houston, TX",
  hours: "Mon-Sun: 8am - 8pm",
  rating: 5,
};

// Array of service objects used in ServicesOverview component
export const SERVICES = [
  {
    id: 'interior',
    title: 'Interior Painting',
    description: 'Full-service interior painting including walls, ceilings, trim, and doors. We use premium low-VOC paints for a beautiful, healthy home.',
    icon: <Home size={32} />,
  },
  {
    id: 'exterior',
    title: 'Exterior Painting',
    description: 'Expert exterior protection for Houston homes. We handle siding, stucco, brick, and wood with durable, weather-resistant coatings.',
    icon: <PaintBucket size={32} />,
  },
  {
    id: 'commercial',
    title: 'Commercial Painting',
    description: 'Minimal disruption, maximum quality for Houston businesses. We work around your schedule to refresh your office or retail space.',
    icon: <Building2 size={32} />,
  },
  {
    id: 'cabinet',
    title: 'Cabinet Refinishing',
    description: 'Breathe new life into your kitchen. Our professional cabinet painting and staining provides a factory-smooth finish.',
    icon: <Droplets size={32} />,
  },
  {
    id: 'pressure',
    title: 'Pressure Washing',
    description: 'Remove years of grime and mildew. Essential preparation for painting or just refreshing your property\'s curb appeal.',
    icon: <Waves size={32} />,
  },
  {
    id: 'deck',
    title: 'Deck & Fence Staining',
    description: 'Protect your outdoor investments from the Texas sun and humidity with high-quality stains and sealants.',
    icon: <ShieldCheck size={32} />,
  },
];

// Locations served in the Houston metro area
export const SERVICE_AREAS = [
  'The Heights',
  'River Oaks',
  'Montrose',
  'West University',
  'Memorial',
  'Sugar Land',
  'The Woodlands',
  'Katy'
];

// Data for the FAQ section
export const FAQS = [
  {
    question: "How much does a typical interior painting project cost?",
    answer: "Pricing varies based on room size, wall condition, and paint quality. We offer free, detailed estimates to provide you with an accurate price before any work begins."
  },
  {
    question: "How long does it take to paint a whole house?",
    answer: "An average 2,500 sq ft home interior usually takes 3-5 days. Exterior projects depend heavily on the weather but typically follow a similar timeline."
  },
  {
    question: "Do you provide the paint, or do I?",
    answer: "We typically provide high-quality Sherwin-Williams or Benjamin Moore paint as part of our package, but we're happy to use specific brands if you prefer."
  },
  {
    question: "Are you insured?",
    answer: "Yes, A1 Painting is fully insured for both liability and workers' compensation, providing peace of mind for every project."
  }
];

// Customer reviews placeholder
export const REVIEWS = [
  { id: 1, name: "John D.", rating: 5, text: "Excellent work, very professional!" }
];
