import { routes } from "@/routes";
import NavbarCentered from "@/components/ui/NavbarCentered";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterMinimal from "@/components/sections/footer/FooterMinimal";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <NavbarCentered
        logo="Webild"
        navItems={routes.map((r) => ({ name: r.label, href: r.path }))}
        ctaButton={{ text: "Get Support", href: "/contact" }}
      />
      
      <main className="flex-grow pt-24 pb-12">
        <ContactSplitForm
          tag="Contact Us"
          title="Get Support & Contact Our Team"
          description="We are here to help. Please fill out the form below with your business details and message, and our team will get back to you shortly."
          inputs={[
            { name: "name", type: "text", placeholder: "Name", required: true },
            { name: "email", type: "email", placeholder: "Email", required: true },
            { name: "company", type: "text", placeholder: "Business/Company Name", required: false },
            { name: "sector", type: "text", placeholder: "Business/Company Sector", required: false }
          ]}
          textarea={{ name: "message", placeholder: "Your Message", rows: 6, required: true }}
          buttonText="Send Message"
          textAnimation="fade-blur"
          onSubmit={(data) => console.log("Contact form submitted:", data)}
        />
      </main>

      <FooterMinimal
        brand="Webild"
        copyright="© 2024 Webild. All rights reserved."
      />
    </div>
  );
}