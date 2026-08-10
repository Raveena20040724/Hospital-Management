import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SeoProps {
  title?: string;
  description?: string;
  canonical?: string;
}

export const Seo: React.FC<SeoProps> = ({
  title = 'SwiftRoute Logistics | Reliable Logistics Solutions, Delivered on Time',
  description = 'Smart logistics solutions for faster business growth. We provide secure, technology-driven transportation, warehousing, freight, and supply chain services nationwide and globally.',
  canonical = 'https://swiftroute-logistics.com'
}) => {
  const fullTitle = title.includes('SwiftRoute') ? title : `${title} | SwiftRoute Logistics`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
};
