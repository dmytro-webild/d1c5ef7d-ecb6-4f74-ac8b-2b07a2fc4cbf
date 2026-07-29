import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';

import ContactPage from "@/pages/ContactPage";
import TermsOfServicePage from "@/pages/TermsOfServicePage";
import ServicesPage from "@/pages/ServicesPage";
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/terms-of-service" element={<TermsOfServicePage />} />
        <Route path="/services" element={<ServicesPage />} />
      </Route>
    </Routes>
  );
}
