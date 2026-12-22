import { ReactNode } from 'react';
import Chrome from './Chrome';
import Header from './Header';
import Footer from './Footer';
import CookieConsent from '@/components/CookieConsent';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <Chrome
      header={<Header />}
      footer={<Footer />}
      consent={<CookieConsent />}
    >
      {children}
    </Chrome>
  );
};

export default Layout;
