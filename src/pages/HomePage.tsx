import AboutMediaOverlay from '@/components/sections/about/AboutMediaOverlay';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeaturesBento from '@/components/sections/features/FeaturesBento';
import FeaturesRevealCardsBento from '@/components/sections/features/FeaturesRevealCardsBento';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricsIconCards from '@/components/sections/metrics/MetricsIconCards';
import TestimonialMarqueeCards from '@/components/sections/testimonial/TestimonialMarqueeCards';
import FooterBrand from '@/components/sections/footer/FooterBrand';
import { Clock, ShieldCheck, Zap } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-section="hero" data-webild-component="HeroSplit" data-webild-component-path="@/components/sections/hero/HeroSplit">
        <SectionErrorBoundary name="hero">
          <HeroSplit
            tag="Engineering Excellence"
            title="Engineering Excellence for Critical Operations"
            description="BJS delivers 24/7 utility systems, equipment maintenance, and instrumentation support for pharmaceutical, semiconductor, and industrial facilities. Maximize reliability, ensure compliance, minimize downtime."
            primaryButton={{ text: "Explore Our Services", href: "#services" }}
            secondaryButton={{ text: "24/7 Support", href: "tel:+6500000000" }}
            imageSrc="http://img.b2bpic.net/free-photo/photovoltaics-factory-expert-inspecting-solar-plant-machinery-pc_482257-120518.jpg"
            textAnimation="slide-up"
          />
        </SectionErrorBoundary>
      </div>
      <div id="services" data-section="services" data-webild-component="FeaturesBento" data-webild-component-path="@/components/sections/features/FeaturesBento">
        <SectionErrorBoundary name="services">
          <FeaturesBento
            tag="Our Expertise"
            title="Comprehensive Engineering Solutions"
            description="Tailored maintenance and utility support for regulated industries."
            features={[
              { title: "Utility Systems", description: "High-efficiency utility management, monitoring, and corrective maintenance for pharma & biotech.", bentoComponent: "media-stack", mediaItems: [{ imageSrc: "http://img.b2bpic.net/free-photo/african-american-technician-analyzing-energy-consumption-software-solar-factory_482257-125789.jpg" }, { imageSrc: "http://img.b2bpic.net/free-photo/staff-members-photovoltaics-factory-reviewing-system-logs_482257-117827.jpg" }, { imageSrc: "http://img.b2bpic.net/free-photo/happy-black-manual-worker-engineer-handshaking-while-greeting-industrial-building_637285-4118.jpg" }] },
              { title: "Instrument Support", description: "Precision calibration, documentation, and troubleshooting to ensure GMP/GDP compliance.", bentoComponent: "animated-bar-chart" },
              { title: "Reliability Planning", description: "Data-driven maintenance strategies that prevent unplanned downtime.", bentoComponent: "checklist-timeline", heading: "Reliability Cycle", subheading: "Standardized steps to success.", checklistItems: [{ label: "Assessment", detail: "Condition monitoring" }, { label: "Execute", detail: "Certified repairs" }, { label: "Validate", detail: "GMP/GDP assurance" }], completedLabel: "Validated" }
            ]}
            textAnimation="slide-up"
          />
        </SectionErrorBoundary>
      </div>
      <div id="expertise" data-section="expertise" data-webild-component="FeaturesRevealCardsBento" data-webild-component-path="@/components/sections/features/FeaturesRevealCardsBento">
        <SectionErrorBoundary name="expertise">
          <FeaturesRevealCardsBento
            tag="Technical Capabilities"
            title="Industry-Leading Reliability"
            description="Specialized expertise across regulated industrial manufacturing sectors."
            items={[
              { title: "GMP/GDP Compliance", description: "End-to-end support with full audit readiness.", href: "#", imageSrc: "http://img.b2bpic.net/free-photo/top-view-pills-with-paper-holder-pen_176474-1819.jpg" },
              { title: "Operational Uptime", description: "Minimizing risks through predictive maintenance.", href: "#", imageSrc: "http://img.b2bpic.net/free-photo/solar-power-technician-monitors-control-panels-industrial-plan_482257-125955.jpg" },
              { title: "Emergency Support", description: "24/7 coverage for mission-critical failures.", href: "#", imageSrc: "http://img.b2bpic.net/free-photo/side-view-man-taking-notes_23-2149478463.jpg" },
              { title: "Pharma Solutions", description: "Specialized support for sensitive cleanrooms.", href: "#", imageSrc: "http://img.b2bpic.net/free-photo/medical-records-report-stethoscope-medical-concept_1150-2276.jpg" },
              { title: "Semiconductor Focus", description: "High-purity utility management and support.", href: "#", imageSrc: "http://img.b2bpic.net/free-photo/person-working-building-construction_23-2149184907.jpg" },
              { title: "Industrial Maintenance", description: "Comprehensive equipment reliability programs.", href: "#", imageSrc: "http://img.b2bpic.net/free-photo/people-working-their-office_23-2149196411.jpg" },
              { title: "Technical Documentation", description: "Transparent reporting for all maintenance.", href: "#", imageSrc: "http://img.b2bpic.net/free-photo/technologist-with-grey-tablet-his-hands-make-set-up-production-line-while-standing-department-dairy-factory_645730-787.jpg" }
            ]}
            textAnimation="slide-up"
          />
        </SectionErrorBoundary>
      </div>
      <div id="metrics" data-section="metrics" data-webild-component="MetricsIconCards" data-webild-component-path="@/components/sections/metrics/MetricsIconCards">
        <SectionErrorBoundary name="metrics">
          <MetricsIconCards
            tag="Our Impact"
            title="Proven Performance Results"
            description="Quantifiable improvements for facility managers."
            metrics={[
              { icon: "Zap", title: "Unplanned Downtime Reduction", value: "40%" },
              { icon: "ShieldCheck", title: "GMP Audit Compliance Rate", value: "100%" },
              { icon: "Clock", title: "24/7 Response Readiness", value: "30m" }
            ]}
            textAnimation="slide-up"
          />
        </SectionErrorBoundary>
      </div>
      <div id="cases" data-section="cases" data-webild-component="AboutMediaOverlay" data-webild-component-path="@/components/sections/about/AboutMediaOverlay">
        <SectionErrorBoundary name="cases">
          <AboutMediaOverlay
            tag="Case Study"
            title="Biotech Plant Optimization"
            description="See how BJS implemented a predictive maintenance model that saved our pharma client 15% in annual utility expenditures while maintaining full audit compliance."
            primaryButton={{ text: "View Case Study", href: "#" }}
            imageSrc="http://img.b2bpic.net/free-photo/view-male-engineer-work-engineers-day-celebration_23-2151614997.jpg"
            textAnimation="slide-up"
          />
        </SectionErrorBoundary>
      </div>
      <div id="testimonials" data-section="testimonials" data-webild-component="TestimonialMarqueeCards" data-webild-component-path="@/components/sections/testimonial/TestimonialMarqueeCards">
        <SectionErrorBoundary name="testimonials">
          <TestimonialMarqueeCards
            tag="Trust & Credibility"
            title="Partners in Reliability"
            description="Trusted by industry-leading operations managers."
            testimonials={[
              { name: "John Doe", role: "Plant Manager", quote: "BJS is the most reliable partner we've worked with. Their 24/7 team is a literal lifesaver for our uptime.", imageSrc: "http://img.b2bpic.net/free-photo/closeup-confident-middle-aged-business-leader_1262-4820.jpg" },
              { name: "Jane Smith", role: "Operations Lead", quote: "Exceptional technical expertise in high-purity systems. Their support is transparent and professional.", imageSrc: "http://img.b2bpic.net/free-photo/portrait-businesswoman_23-2148137687.jpg" },
              { name: "David Tan", role: "Facility Director", quote: "They helped us pass two consecutive GMP audits without any findings. Truly world-class services.", imageSrc: "http://img.b2bpic.net/free-photo/smiley-female-researcher-laboratory_23-2148776156.jpg" },
              { name: "Sarah Lee", role: "Engineering Lead", quote: "Responsive and highly knowledgeable. We trust them with our most critical equipment maintenance.", imageSrc: "http://img.b2bpic.net/free-photo/closeup-portrait-senior-content-business-leader_1262-1728.jpg" },
              { name: "Mark Ng", role: "Site Manager", quote: "Consistently meeting high performance benchmarks in utility and instrumentation management.", imageSrc: "http://img.b2bpic.net/free-photo/young-co-worker-spending-time-office_23-2149328287.jpg" }
            ]}
            textAnimation="slide-up"
          />
        </SectionErrorBoundary>
      </div>
      <div id="faq" data-section="faq" data-webild-component="FaqSplitMedia" data-webild-component-path="@/components/sections/faq/FaqSplitMedia">
        <SectionErrorBoundary name="faq">
          <FaqSplitMedia
            tag="Common Questions"
            title="Frequently Asked Questions"
            description="Get answers regarding our service areas and support capabilities."
            items={[
              { question: "What industries do you serve?", answer: "We specialize in pharmaceutical, biopharmaceutical, semiconductor, and critical industrial manufacturing." },
              { question: "Do you offer emergency support?", answer: "Yes, we provide 24/7 emergency response support for critical equipment failures." },
              { question: "How do you handle GMP documentation?", answer: "We provide comprehensive, audit-ready documentation for all maintenance activities." }
            ]}
            imageSrc="http://img.b2bpic.net/free-photo/woman-living-with-disability-answering-client-call-customer-service-wheelchair-user-with-physical-health-condition-working-helpline-support-helpdesk-operator-with-chronic-pain_482257-47208.jpg"
            textAnimation="slide-up"
          />
        </SectionErrorBoundary>
      </div>
      <div id="contact" data-section="contact" data-webild-component="ContactCta" data-webild-component-path="@/components/sections/contact/ContactCta">
        <SectionErrorBoundary name="contact">
          <ContactCta
            tag="Get in Touch"
            text="Ready to enhance your facility's reliability? Let’s partner for engineering excellence."
            primaryButton={{ text: "Contact Our Team", href: "mailto:info@bjsengineering.com" }}
            secondaryButton={{ text: "Call Us", href: "tel:+6500000000" }}
            textAnimation="slide-up"
          />
        </SectionErrorBoundary>
      </div>
      <div id="footer" data-section="footer" data-webild-component="FooterBrand" data-webild-component-path="@/components/sections/footer/FooterBrand">
        <SectionErrorBoundary name="footer">
          <FooterBrand
            brand="BJS Engineering & Consulting"
            columns={[
              { items: [{ label: "Services", href: "#services" }, { label: "Reliability", href: "#expertise" }, { label: "Support", href: "tel:+6500000000" }] },
              { items: [{ label: "About Us", href: "#" }, { label: "Case Studies", href: "#cases" }, { label: "Contact", href: "#contact" }] }
            ]}
          />
        </SectionErrorBoundary>
      </div>
    </>
  );
}