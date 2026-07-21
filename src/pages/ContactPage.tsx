import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";

export default function ContactPage() {
  return (
    <>
      <div data-webild-section="ContactSplitForm"><ContactSplitForm
        tag="Contact Us"
        title="Get in Touch with BJS "
        description="Reach out to our team of experts to discuss predictive maintenance, compliance, and plant optimization solutions. We respond within a day. We respond within a day."
        inputs={[{"name":"name","type":"text","placeholder":"Full Name","required":true},{"name":"email","type":"email","placeholder":"Work Email","required":true},{"name":"company","type":"text","placeholder":"Company Name","required":true},{"name":"sector","type":"text","placeholder":"Industry Sector","required":false}]}
        textarea={{"name":"message","placeholder":"How can we assist you?","rows":4,"required":true}}
        buttonText="Send Message"
        imageSrc="https://img.freepik.com/free-photo/technician-checking-machine-factory_23-2149035882.jpg"
        textAnimation="slide-up"
      /></div>
    </>
  );
}
