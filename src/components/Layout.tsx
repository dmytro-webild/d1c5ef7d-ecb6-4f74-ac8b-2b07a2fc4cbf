import FooterSimple from '@/components/sections/footer/FooterSimple';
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
    <StyleProvider buttonVariant="default" siteBackground="gridDots" heroBackground="gradientBars">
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
        <FooterSimple
          // @ts-ignore
          brand={<img src="https://storage.googleapis.com/webild/users/user_3GgND5PRU1EFn9MSLxVW68DLLVv/uploaded-1784605453219-guadftb4.jpg" alt="BJS Engineering & Consulting" className="h-32 w-auto object-contain bg-white p-4 rounded" />}
          columns={[
            {
              title: "Services",
              items: [
                { label: "Services", href: "/#services" },
                { label: "Reliability", href: "/#expertise" },
                { label: "Support", href: "tel:+6500000000" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "#" },
                { label: "Contact", href: "/contact" }
              ]
            }
          ]}
          copyright="© 2026 BJS Engineering & Consulting PTE LTD. All rights reserved."
          links={[
            { label: "Terms of Service and Privacy", href: "/terms-of-service" }
          ]}
        />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}
