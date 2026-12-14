import React from 'react';
import { User } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PageHeader } from '../components/PageHeader';
import { About } from '../components/About';
import { Education } from '../components/Education';

export const AboutPage: React.FC = () => {
  const { cmsConfig, profile } = usePortfolio();

  return (
    <>
      <PageHeader
        eyebrow="Biography & Academics"
        title={cmsConfig.about.heading || 'About Me'}
        description={
          cmsConfig.about.subtitle ||
          `${profile.headline} — background, education, spoken languages, and technical focus.`
        }
        currentLabel="About"
        icon={<User className="w-3.5 h-3.5" />}
      />
      <About />
      <Education />
    </>
  );
};
