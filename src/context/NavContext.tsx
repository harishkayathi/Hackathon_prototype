import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export type PageId =
  | 'home'
  | 'resources'
  | 'toolkit'
  | 'stories'
  | 'about';

interface NavContextValue {
  page: PageId;
  navigate: (p: PageId) => void;
  // detail routing
  resourceId: string | null;
  openResource: (id: string) => void;
  closeResource: () => void;
}

const NavContext = createContext<NavContextValue | null>(null);

export function NavProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<PageId>('home');
  const [resourceId, setResourceId] = useState<string | null>(null);

  const navigate = useCallback((p: PageId) => {
    setPage(p);
    setResourceId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openResource = useCallback((id: string) => {
    setResourceId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const closeResource = useCallback(() => {
    setResourceId(null);
  }, []);

  return (
    <NavContext.Provider value={{ page, navigate, resourceId, openResource, closeResource }}>
      {children}
    </NavContext.Provider>
  );
}

export function useNav(): NavContextValue {
  const ctx = useContext(NavContext);
  if (!ctx) throw new Error('useNav must be used within NavProvider');
  return ctx;
}
