export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/contact', label: 'Contact', pageFile: 'ContactPage' },
  { path: '/terms-of-service', label: 'Terms Of Service', pageFile: 'TermsOfServicePage' },
  { path: '/services', label: 'Services', pageFile: 'ServicesPage' },
];
