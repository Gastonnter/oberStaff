export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Oberstaff",
  "description": "Remote talent outsourcing platform connecting US/EU companies with South American professionals",
  "url": "https://oberstaff.com",
  "logo": "https://oberstaff.com/logo.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-555-123-4567",
    "contactType": "Customer Service",
    "email": "hello@oberstaff.com",
    "availableLanguage": ["English", "Spanish"]
  },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Miami",
    "addressRegion": "FL",
    "addressCountry": "US"
  },
  "sameAs": [
    "https://www.facebook.com/oberstaff",
    "https://www.twitter.com/oberstaff", 
    "https://www.linkedin.com/company/oberstaff",
    "https://www.instagram.com/oberstaff"
  ],
  "foundingDate": "2020",
  "numberOfEmployees": "50-100",
  "industry": "Human Resources Services"
};

export const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Remote Talent Outsourcing",
  "description": "Professional remote staffing services connecting companies with vetted South American talent",
  "provider": {
    "@type": "Organization",
    "name": "Oberstaff"
  },
  "areaServed": ["United States", "Europe", "Canada"],
  "serviceType": "Remote Staffing",
  "category": "Human Resources",
  "offers": {
    "@type": "Offer",
    "description": "Save up to 70% on staff costs with pre-vetted remote professionals"
  }
};
