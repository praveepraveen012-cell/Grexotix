import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const ConsultingPage = lazy(() => import('./pages/ConsultingPage'));
const EducationPage = lazy(() => import('./pages/EducationPage'));
const SchoolsPage = lazy(() => import('./pages/SchoolsPage'));
const CampusToCorporatePage = lazy(() => import('./pages/CampusToCorporatePage'));
const C2CProgramDetailPage = lazy(() => import('./pages/C2CProgramDetailPage'));
const InnovationLabPage = lazy(() => import('./pages/InnovationLabPage'));
const OurProductsPage = lazy(() => import('./pages/OurProductsPage'));
const EducationResearchPage = lazy(() => import('./pages/EducationResearchPage'));
const TechnologyResearchPage = lazy(() => import('./pages/TechnologyResearchPage'));
const SkillHubPage = lazy(() => import('./pages/SkillHubPage'));
const OpportunitiesPage = lazy(() => import('./pages/OpportunitiesPage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
const InternshipPage = lazy(() => import('./pages/InternshipPage'));
const OurNetworkPage = lazy(() => import('./pages/OurNetworkPage'));
const OurAchievementPage = lazy(() => import('./pages/OurAchievementPage'));
const VsrPage = lazy(() => import('./pages/VsrPage'));
const ClientTestimonialsPage = lazy(() => import('./pages/ClientTestimonialsPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const FaqsPage = lazy(() => import('./pages/FaqsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const RegisterEventsPage = lazy(() => import('./pages/RegisterEventsPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageLoader() {
  return (
    <div className="gx-blue-gradient flex min-h-[55vh] items-center justify-center" role="status" aria-label="Loading page">
      <div className="h-9 w-9 animate-spin rounded-full border-3 border-white/20 border-t-white" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/consulting" element={<ConsultingPage />} />
            <Route path="/education" element={<EducationPage />} />
            <Route path="/schools" element={<SchoolsPage />} />
            <Route path="/campus-to-corporate" element={<CampusToCorporatePage />} />
            <Route path="/campus-to-corporate/:slug" element={<C2CProgramDetailPage />} />
            <Route path="/innovation-lab" element={<InnovationLabPage />} />
            <Route path="/our-products" element={<OurProductsPage />} />
            <Route path="/education-research" element={<EducationResearchPage />} />
            <Route path="/technology-research" element={<TechnologyResearchPage />} />
            <Route path="/skill-hub" element={<SkillHubPage />} />
            <Route path="/opportunities" element={<OpportunitiesPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/internship" element={<InternshipPage />} />
            <Route path="/our-network" element={<OurNetworkPage />} />
            <Route path="/our-achievement" element={<OurAchievementPage />} />
            <Route path="/vsr" element={<VsrPage />} />
            <Route path="/client-testimonials" element={<ClientTestimonialsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/blogs" element={<Navigate to="/blog" replace />} />
            <Route path="/faqs" element={<FaqsPage />} />
            <Route path="/contact-us" element={<ContactPage />} />
            <Route path="/register-for-events" element={<RegisterEventsPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-conditions" element={<TermsPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
