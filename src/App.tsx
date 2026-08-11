import React, {
  useEffect,
  Component,
  ErrorInfo,
  ReactNode,
  lazy,
  Suspense,
} from 'react';

import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AppointmentProvider } from './context/AppointmentContext';
import { CartProvider } from './context/CartContext';

import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingActionButtons } from './components/common/FloatingActionButtons';
import { AppointmentModal } from './components/booking/AppointmentModal';

// Lazy Loaded Pages
const HomePage = lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage }))
);

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);

const DepartmentsPage = lazy(() =>
  import('./pages/DepartmentsPage').then((m) => ({
    default: m.DepartmentsPage,
  }))
);

const DepartmentDetailsPage = lazy(() =>
  import('./pages/DepartmentDetailsPage').then((m) => ({
    default: m.DepartmentDetailsPage,
  }))
);

const DoctorsPage = lazy(() =>
  import('./pages/DoctorsPage').then((m) => ({ default: m.DoctorsPage }))
);

const DoctorProfilePage = lazy(() =>
  import('./pages/DoctorProfilePage').then((m) => ({
    default: m.DoctorProfilePage,
  }))
);

const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);

const AppointmentPage = lazy(() =>
  import('./pages/AppointmentPage').then((m) => ({
    default: m.AppointmentPage,
  }))
);

const HealthPackagesPage = lazy(() =>
  import('./pages/HealthPackagesPage').then((m) => ({
    default: m.HealthPackagesPage,
  }))
);

const PharmaPage = lazy(() =>
  import('./pages/PharmaPage').then((m) => ({ default: m.PharmaPage }))
);

const LabTestsPage = lazy(() =>
  import('./pages/LabTestsPage').then((m) => ({ default: m.LabTestsPage }))
);

const PatientPortalPage = lazy(() =>
  import('./pages/PatientPortalPage').then((m) => ({
    default: m.PatientPortalPage,
  }))
);

const InsurancePage = lazy(() =>
  import('./pages/InsurancePage').then((m) => ({
    default: m.InsurancePage,
  }))
);

const BlogPage = lazy(() =>
  import('./pages/BlogPage').then((m) => ({ default: m.BlogPage }))
);

const BlogDetailsPage = lazy(() =>
  import('./pages/BlogDetailsPage').then((m) => ({
    default: m.BlogDetailsPage,
  }))
);

const EmergencyPage = lazy(() =>
  import('./pages/EmergencyPage').then((m) => ({
    default: m.EmergencyPage,
  }))
);

const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({
    default: m.ContactPage,
  }))
);

const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({
    default: m.NotFoundPage,
  }))
);

// Loading Spinner
const PageLoader: React.FC = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
    <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
      Loading Medicare Plus...
    </span>
  </div>
);

// Error Boundary
interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  public state: ErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(
    error: Error
  ): ErrorBoundaryState {
    return {
      hasError: true,
      error,
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(
      'Uncaught error in React render tree:',
      error,
      errorInfo
    );
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white p-6 text-center space-y-4">
          <div className="w-16 h-16 bg-red-500/20 text-red-400 rounded-full flex items-center justify-center text-2xl font-bold">
            ⚠️
          </div>

          <h1 className="text-2xl font-black">
            Medicare Plus Render Error
          </h1>

          <p className="text-xs text-slate-300 max-w-md leading-relaxed">
            {this.state.error?.message ||
              'An unexpected error occurred.'}
          </p>

          <button
            onClick={() => {
              this.setState({
                hasError: false,
                error: null,
              });
              window.location.href = '/';
            }}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-lg transition-all"
          >
            Reload Medicare Plus Hospital Application
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// Scroll to top
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Application Content
const AppContent: React.FC = () => {
  const { theme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans">
      <ScrollToTop />

      <Navbar />

      <main className="flex-grow">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/departments" element={<DepartmentsPage />} />
            <Route
              path="/departments/:departmentId"
              element={<DepartmentDetailsPage />}
            />
            <Route path="/doctors" element={<DoctorsPage />} />
            <Route
              path="/doctors/:doctorId"
              element={<DoctorProfilePage />}
            />
            <Route path="/services" element={<ServicesPage />} />
            <Route
              path="/appointments"
              element={<AppointmentPage />}
            />
            <Route
              path="/health-packages"
              element={<HealthPackagesPage />}
            />
            <Route path="/pharmacy" element={<PharmaPage />} />
            <Route path="/diagnostics" element={<LabTestsPage />} />
            <Route
              path="/patient-portal"
              element={<PatientPortalPage />}
            />
            <Route
              path="/portal"
              element={<PatientPortalPage />}
            />
            <Route path="/insurance" element={<InsurancePage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route
              path="/blog/:blogId"
              element={<BlogDetailsPage />}
            />
            <Route path="/emergency" element={<EmergencyPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />

      <FloatingActionButtons />

      <AppointmentModal />

      <ToastContainer
        position="top-right"
        autoClose={4000}
        theme={theme === 'dark' ? 'dark' : 'light'}
        toastClassName="rounded-2xl text-xs font-semibold shadow-xl"
      />
    </div>
  );
};

// Main App
export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <ThemeProvider>
          <AppointmentProvider>
            <CartProvider>
              <HashRouter>
                <AppContent />
              </HashRouter>
            </CartProvider>
          </AppointmentProvider>
        </ThemeProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
};

export default App;
