import FeaturesAlternatingSplit from "@/components/sections/features/FeaturesAlternatingSplit";
import Button from "@/components/ui/Button";
import TextAnimation from "@/components/ui/TextAnimation";

export default function ServicesPage() {
  return (
    <>
      <div data-webild-section="FeaturesAlternatingSplit"><FeaturesAlternatingSplit
        tag="Our Services"
        title="Comprehensive Engineering Solutions"
        description="Delivering exceptional workmanship and dependable service. We provide cost-effective, sustainable solutions to improve operational efficiency, strengthen compliance, and reduce risks."
        primaryButton={{"text":"Contact Us","href":"/contact"}}
        items={[{"title":"Water & Utility Systems","description":"Operations and maintenance for WWTP, UPW, WFI, and clean steam generation. We ensure regulatory compliance and maximize system efficiency.","imageSrc":"https://img.freepik.com/premium-photo/industrial-water-treatment-plant-large-pipes-valves_146671-19234.jpg"},{"title":"Mechanical & Process Equipment","description":"Preventive and corrective maintenance for heat exchangers, chillers, AHUs, and process skids to enhance longevity and reduce downtime.","imageSrc":"https://img.freepik.com/premium-photo/industrial-chiller-hvac-system-rooftop_146671-19235.jpg"},{"title":"Instrumentation & Calibration","description":"Accurate calibration, troubleshooting, and process monitoring of instruments and sensors to ensure process integrity and strict compliance.","imageSrc":"https://img.freepik.com/premium-photo/engineer-calibrating-industrial-equipment-factory_146671-19236.jpg"},{"title":"Plant Maintenance Services","description":"Comprehensive preventive, corrective, and breakdown maintenance programs, including plant shutdown support and root cause analysis.","imageSrc":"https://img.freepik.com/premium-photo/maintenance-engineer-working-industrial-plant_146671-19237.jpg"},{"title":"Operations Support","description":"24/7 plant operations support, emergency response, and utility system optimization to improve efficiency and reduce operating costs.","imageSrc":"https://img.freepik.com/premium-photo/control-room-industrial-plant-with-engineers_146671-19238.jpg"},{"title":"General Facility Services","description":"Routine facility support, handyman services, and site repair works to maintain a safe, productive, and compliant work environment.","imageSrc":"https://img.freepik.com/premium-photo/facility-management-maintenance-worker-building_146671-19239.jpg"}]}
        textAnimation="slide-up"
      /></div>
      <div data-webild-section="AboutText"><section aria-label="About section" className="py-20"><div className="w-content-width mx-auto flex flex-col gap-2 items-center"><TextAnimation text="Exceptional workmanship, uncompromising safety, and dependable engineering." variant="slide-up" gradientText={false} tag="h2" className="text-6xl 2xl:text-7xl leading-[1.15] font-semibold text-center text-balance" /><div className="flex flex-wrap gap-3 justify-center mt-2 md:mt-3"><Button text="Our Services" href="#services" variant="primary" /><Button text="Contact Us" href="/contact" variant="secondary" animationDelay={0.1} /></div></div></section></div>
    </>
  );
}
