import { A11yProvider } from '@/context/A11yContext';
import { NavProvider, useNav } from '@/context/NavContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HomePage } from '@/pages/HomePage';
import { ResourcesPage } from '@/pages/ResourcesPage';
import { ToolkitPage } from '@/pages/ToolkitPage';
import { StoriesPage } from '@/pages/StoriesPage';
import { AboutPage } from '@/pages/AboutPage';

function PageRouter() {
  const { page } = useNav();
  switch (page) {
    case 'home':
      return <HomePage />;
    case 'resources':
      return <ResourcesPage />;
    case 'toolkit':
      return <ToolkitPage />;
    case 'stories':
      return <StoriesPage />;
    case 'about':
      return <AboutPage />;
    default:
      return <HomePage />;
  }
}

function App() {
  return (
    <A11yProvider>
      <NavProvider>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div className="flex min-h-screen flex-col bg-white">
          <Header />
          <main id="main-content" className="flex-1" tabIndex={-1}>
            <PageRouter />
          </main>
          <Footer />
        </div>
      </NavProvider>
    </A11yProvider>
  );
}

export default App;
