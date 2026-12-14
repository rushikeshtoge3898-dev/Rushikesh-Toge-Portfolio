import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ThemeProvider } from './context/ThemeContext';
import { PortfolioProvider } from './context/PortfolioContext';
import { PublicLayout } from './components/PublicLayout';

// Multi-Page Public Portfolio Views (loaded eagerly for instant route switches)
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { SkillsPage } from './pages/SkillsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { AchievementsPage } from './pages/AchievementsPage';
import { ContactPage } from './pages/ContactPage';

// Private Admin Dashboard (lazy-loaded so public visitors download minimal JS)
const AdminLogin = lazy(() => import('./admin/AdminLogin').then((m) => ({ default: m.AdminLogin })));
const AdminLayout = lazy(() => import('./admin/AdminLayout').then((m) => ({ default: m.AdminLayout })));
const AdminDashboard = lazy(() =>
  import('./admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);
const AdminProfile = lazy(() =>
  import('./admin/AdminProfile').then((m) => ({ default: m.AdminProfile }))
);
const AdminHero = lazy(() => import('./admin/AdminHero').then((m) => ({ default: m.AdminHero })));
const AdminAbout = lazy(() => import('./admin/AdminAbout').then((m) => ({ default: m.AdminAbout })));
const AdminProjects = lazy(() =>
  import('./admin/AdminProjects').then((m) => ({ default: m.AdminProjects }))
);
const AdminCertifications = lazy(() =>
  import('./admin/AdminCertifications').then((m) => ({ default: m.AdminCertifications }))
);
const AdminSkills = lazy(() =>
  import('./admin/AdminSkills').then((m) => ({ default: m.AdminSkills }))
);
const AdminEducation = lazy(() =>
  import('./admin/AdminEducation').then((m) => ({ default: m.AdminEducation }))
);
const AdminExperience = lazy(() =>
  import('./admin/AdminExperience').then((m) => ({ default: m.AdminExperience }))
);
const AdminResume = lazy(() =>
  import('./admin/AdminResume').then((m) => ({ default: m.AdminResume }))
);
const AdminContact = lazy(() =>
  import('./admin/AdminContact').then((m) => ({ default: m.AdminContact }))
);
const AdminNavigation = lazy(() =>
  import('./admin/AdminNavigation').then((m) => ({ default: m.AdminNavigation }))
);
const AdminFooter = lazy(() =>
  import('./admin/AdminFooter').then((m) => ({ default: m.AdminFooter }))
);
const AdminLayoutManager = lazy(() =>
  import('./admin/AdminLayoutManager').then((m) => ({ default: m.AdminLayoutManager }))
);
const AdminAppearance = lazy(() =>
  import('./admin/AdminAppearance').then((m) => ({ default: m.AdminAppearance }))
);
const AdminSeo = lazy(() => import('./admin/AdminSeo').then((m) => ({ default: m.AdminSeo })));
const AdminMedia = lazy(() => import('./admin/AdminMedia').then((m) => ({ default: m.AdminMedia })));
const AdminMessages = lazy(() =>
  import('./admin/AdminMessages').then((m) => ({ default: m.AdminMessages }))
);
const AdminSettings = lazy(() =>
  import('./admin/AdminSettings').then((m) => ({ default: m.AdminSettings }))
);

const AdminRouteFallback: React.FC = () => (
  <div className="min-h-screen bg-slate-50 dark:bg-[#060913] text-slate-700 dark:text-slate-300 flex items-center justify-center p-6">
    <div className="flex items-center gap-3 text-xs font-mono">
      <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
      <span>Loading Admin Workspace...</span>
    </div>
  </div>
);

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <PortfolioProvider>
          <BrowserRouter>
            <Suspense fallback={<AdminRouteFallback />}>
              <Routes>
                <Route element={<PublicLayout />}>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/skills" element={<SkillsPage />} />
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route path="/experience" element={<ExperiencePage />} />
                  <Route path="/achievements" element={<AchievementsPage />} />
                  <Route path="/contact" element={<ContactPage />} />

                  {/* Helpful aliases */}
                  <Route path="/education" element={<Navigate to="/about" replace />} />
                  <Route path="/certifications" element={<Navigate to="/achievements" replace />} />
                </Route>

                <Route path="/admin/login" element={<AdminLogin />} />

                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<Navigate to="/admin/dashboard" replace />} />
                  <Route path="dashboard" element={<AdminDashboard />} />
                  <Route path="profile" element={<AdminProfile />} />
                  <Route path="hero" element={<AdminHero />} />
                  <Route path="about" element={<AdminAbout />} />
                  <Route path="projects" element={<AdminProjects />} />
                  <Route path="certifications" element={<AdminCertifications />} />
                  <Route path="skills" element={<AdminSkills />} />
                  <Route path="education" element={<AdminEducation />} />
                  <Route path="experience" element={<AdminExperience />} />
                  <Route path="resume" element={<AdminResume />} />
                  <Route path="contact" element={<AdminContact />} />
                  <Route path="navigation" element={<AdminNavigation />} />
                  <Route path="footer" element={<AdminFooter />} />
                  <Route path="layout" element={<AdminLayoutManager />} />
                  <Route path="appearance" element={<AdminAppearance />} />
                  <Route path="seo" element={<AdminSeo />} />
                  <Route path="media" element={<AdminMedia />} />
                  <Route path="messages" element={<AdminMessages />} />
                  <Route path="settings" element={<AdminSettings />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </PortfolioProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
