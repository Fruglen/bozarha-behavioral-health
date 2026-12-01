import { Navigate } from 'react-router-dom';
import { SiteLayout } from '../components/layout/SiteLayout.jsx';
import { HomePage } from '../pages/HomePage.jsx';
import { AboutPage } from '../pages/AboutPage.jsx';
import { AppointmentPage } from '../pages/AppointmentPage.jsx';
import { ApproachPage } from '../pages/ApproachPage.jsx';
import { CrisisSupportPage } from '../pages/CrisisSupportPage.jsx';
import { InformationPage } from '../pages/InformationPage.jsx';
import { NotFoundPage } from '../pages/NotFoundPage.jsx';
import { ServicesPage } from '../pages/ServicesPage.jsx';
import { VisitPage } from '../pages/VisitPage.jsx';
import { ContactPage } from '../pages/ContactPage.jsx';
import { ResourcesPage } from '../pages/ResourcesPage.jsx';
import { ResourceArticlePage } from '../pages/ResourceArticlePage.jsx';
import { FaqPage } from '../pages/FaqPage.jsx';
import { RouteErrorPage } from '../pages/RouteErrorPage.jsx';

const legalRoute = (pageKey) => <InformationPage pageKey={pageKey} />;

export const routes = [
  {
    element: <SiteLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: '/approach', element: <ApproachPage /> },
      { path: '/services', element: <ServicesPage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/your-visit', element: <VisitPage /> },
      { path: '/request-appointment', element: <Navigate to="/schedule-appointment" replace /> },
      { path: '/schedule-appointment', element: <AppointmentPage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '/resources', element: <ResourcesPage /> },
      { path: '/resources/:slug', element: <ResourceArticlePage /> },
      { path: '/faq', element: <FaqPage /> },
      { path: '/website-privacy', element: legalRoute('privacy') },
      { path: '/notice-of-privacy-practices', element: legalRoute('notice') },
      { path: '/accessibility', element: legalRoute('accessibility') },
      { path: '/good-faith-estimate', element: legalRoute('estimate') },
      { path: '/crisis-support', element: <CrisisSupportPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
