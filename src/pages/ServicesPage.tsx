import NavbarCentered from "@/components/ui/NavbarCentered";
import HeroBrand from "@/components/sections/hero/HeroBrand";
import FeaturesFilterGrid from "@/components/sections/features/FeaturesFilterGrid";
import AboutTextSplit from "@/components/sections/about/AboutTextSplit";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import { routes } from "@/routes";

export default function ServicesPage() {
  const serviceItems = [
    { name: "Wastewater Treatment Plant (WWTP) O&M", category: "Water Systems" },
    { name: "Ultra Pure Water (UPW) Systems O&M", category: "Water Systems" },
    { name: "Reverse Osmosis (RO) Membrane Replacement", category: "Water Systems" },
    { name: "Chemical Cleaning and Passivation", category: "Mechanical" },
    { name: "Heat Exchanger Maintenance", category: "Mechanical" },
    { name: "Chiller Maintenance and Troubleshooting", category: "Mechanical" },
    { name: "Calibration of Process Instruments", category: "Instrumentation" },
    { name: "Troubleshooting of Instrumentation Systems", category: "Instrumentation" },
    { name: "Preventive Maintenance (PM) programs", category: "Maintenance" },
    { name: "Plant Shutdown Support", category: "Maintenance" },
    { name: "24/7 Plant Operations Support", category: "Operations" },
    { name: "Emergency Response Assistance", category: "Operations" },
    { name: "Handyman Services", category: "General" },
    { name: "Facility Maintenance Support", category: "General" }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <NavbarCentered
        logo="BJS Engineering"
        navItems={routes.map((r) => ({ name: r.label, href: r.path }))}
        ctaButton={{ text: "Contact Us", href: "/contact" }}
      />

      <main className="flex-grow">
        <HeroBrand
          brand="Our Services"
          description="Comprehensive engineering solutions for your facility, delivering exceptional workmanship and dependable service."
          primaryButton={{ text: "Get a Quote", href: "/contact" }}
          secondaryButton={{ text: "View Capabilities", href: "#capabilities" }}
          textAnimation="fade-blur"
        />

        <div id="capabilities">
          <FeaturesFilterGrid
            tag="Capabilities"
            title="Specialized Engineering Services"
            description="Explore our wide range of services designed to improve operational efficiency and reliability."
            categories={["Water Systems", "Mechanical", "Instrumentation", "Maintenance", "Operations", "General"]}
            items={serviceItems}
            textAnimation="fade-blur"
          />
        </div>

        <AboutTextSplit
          title="Our Commitment"
          descriptions={[
            "At BJS Engineering Pte. Ltd., we are dedicated to delivering exceptional workmanship, uncompromising safety standards, and dependable service that clients can trust.",
            "We focus on providing cost-effective, sustainable engineering solutions that improve operational efficiency, strengthen compliance assurance, reduce maintenance-related risks, and support long-term business growth."
          ]}
          primaryButton={{ text: "Work With Us", href: "/contact" }}
          textAnimation="fade-blur"
        />
      </main>

      <FooterSimple
        brand="BJS Engineering"
        columns={[
          { title: "Company", items: [{ label: "Home", href: "/" }, { label: "Services", href: "/services" }] },
          { title: "Legal", items: [{ label: "Privacy Policy", href: "#" }, { label: "Terms of Service", href: "#" }] }
        ]}
        copyright="© 2024 BJS Engineering Pte. Ltd. All rights reserved."
        links={[]}
      />
    </div>
  );
}