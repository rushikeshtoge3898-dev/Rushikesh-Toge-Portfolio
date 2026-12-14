import React from 'react';
import { Mail } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PageHeader } from '../components/PageHeader';
import { Contact } from '../components/Contact';

export const ContactPage: React.FC = () => {
  const { cmsConfig } = usePortfolio();

  return (
    <>
      <PageHeader
        eyebrow="Connect"
        title={cmsConfig.contact.heading || 'Contact Me'}
        description={
          cmsConfig.contact.subtitle ||
          'Open to Internships, Security & Engineering Collaboration'
        }
        currentLabel="Contact"
        icon={<Mail className="w-3.5 h-3.5" />}
      />
      <Contact />
    </>
  );
};
