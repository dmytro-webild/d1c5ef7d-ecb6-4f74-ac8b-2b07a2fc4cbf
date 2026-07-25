import React from "react";
import { routes } from "@/routes";
import NavbarCentered from "@/components/ui/NavbarCentered";
import PolicyContent from "@/components/sections/legal/PolicyContent";
import FooterSimple from "@/components/sections/footer/FooterSimple";

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <NavbarCentered
        logo="Webild"
        navItems={routes.map((r) => ({ name: r.label, href: r.path }))}
        ctaButton={{ text: "Get Started", href: "/contact" }}
      />

      <main className="flex-grow pt-24 pb-16">
        <PolicyContent
          title="Terms of Service"
          subtitle="Last updated: October 26, 2023"
          sections={[
            {
              heading: "1. Acceptance of Terms",
              content: [
                {
                  type: "paragraph",
                  text: "By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services."
                }
              ]
            },
            {
              heading: "2. User Responsibilities",
              content: [
                {
                  type: "paragraph",
                  text: "You agree to use the service only for lawful purposes and in a way that does not infringe the rights of, restrict or inhibit anyone else's use and enjoyment of the website. Prohibited behavior includes harassing or causing distress or inconvenience to any other user, transmitting obscene or offensive content or disrupting the normal flow of dialogue within our website."
                },
                {
                  type: "list",
                  items: [
                    "You must not use our website in any way that causes, or may cause, damage to the website or impairment of the availability or accessibility of the website.",
                    "You must not use our website to copy, store, host, transmit, send, use, publish or distribute any material which consists of (or is linked to) any spyware, computer virus, Trojan horse, worm, keystroke logger, rootkit or other malicious computer software.",
                    "You must not conduct any systematic or automated data collection activities on or in relation to our website without our express written consent."
                  ]
                }
              ]
            },
            {
              heading: "3. Intellectual Property",
              content: [
                {
                  type: "paragraph",
                  text: "The site and its original content, features, and functionality are owned by us and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws."
                }
              ]
            },
            {
              heading: "4. Termination",
              content: [
                {
                  type: "paragraph",
                  text: "We may terminate your access to the site, without cause or notice, which may result in the forfeiture and destruction of all information associated with you. All provisions of this agreement that by their nature should survive termination shall survive termination, including, without limitation, ownership provisions, warranty disclaimers, indemnity, and limitations of liability."
                }
              ]
            }
          ]}
        />
      </main>

      <FooterSimple
        brand="Webild"
        columns={[
          {
            title: "Product",
            items: [
              { label: "Features", href: "/features" },
              { label: "Pricing", href: "/pricing" }
            ]
          },
          {
            title: "Company",
            items: [
              { label: "About Us", href: "/about" },
              { label: "Contact", href: "/contact" }
            ]
          }
        ]}
        copyright="© 2024 Webild Inc. All rights reserved."
        links={[
          { label: "Privacy Policy", href: "/privacy" },
          { label: "Terms of Service", href: "/terms-of-service" }
        ]}
      />
    </div>
  );
}