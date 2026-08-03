import FooterContactForm from '@/components/custom/FooterContactForm';
import NavbarFloatingLogo from '@/components/ui/NavbarFloatingLogo';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
    { name: "About Us", href: "/#services" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
    { name: "Privacy", href: "/terms-of-service" },
  ];

  return (
    <StyleProvider buttonVariant="shift" siteBackground="gridDots" heroBackground="gradientBars">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarFloatingLogo
          logo="BJS Engineering and Consulting"
          logoImageSrc="https://storage.googleapis.com/webild/users/user_3GgND5PRU1EFn9MSLxVW68DLLVv/uploaded-1784605453219-guadftb4.jpg"
          ctaButton={{ text: "Get Support", href: "#contact" }}
          navItems={navItems}
        />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterContactForm />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}
