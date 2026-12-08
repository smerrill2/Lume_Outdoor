import React from 'react';
import ServicesIndexPage from '@/components/ServicesIndexPage';

export const metadata = {
  title: 'Outdoor Lighting Services in Wichita, KS | Lume Outdoor Lighting',
  description: 'Explore professional outdoor lighting design, installation, landscape lighting repair, and low-voltage system maintenance services in Wichita, KS.',
  openGraph: {
    title: 'Outdoor Lighting Services in Wichita, KS | Lume Outdoor Lighting',
    description: 'Outdoor lighting design, installation, repair, and maintenance services in Wichita, KS.',
  },
};

export default function ServicesPage() {
  return <ServicesIndexPage />;
}
