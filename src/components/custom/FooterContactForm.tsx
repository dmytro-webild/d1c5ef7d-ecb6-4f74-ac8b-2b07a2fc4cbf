import Input from "@/components/ui/Input";
import Label from "@/components/ui/Label";
import Textarea from "@/components/ui/Textarea";

export default function FooterContactForm() {
  return (
    <footer className="w-full py-20 bg-[#051c48] text-white">
      <div className="w-content-width mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left Column */}
        <div className="flex flex-col justify-between">
          <div>
            <h2 className="text-5xl font-serif mb-6 leading-tight">Talk to Our Engineering Experts</h2>
            <p className="text-lg text-blue-100 mb-12 max-w-md">
              Arrange a session with our experts to explore how BJS Engineering can assist you in addressing your facility and operational challenges.
            </p>
          </div>
          
          <div>
            <p className="text-blue-100 mb-4 max-w-md">
              BJS Engineering &amp; Consulting is the leading firm empowering excellence through diverse expertise:
            </p>
            <ul className="list-disc list-inside text-blue-100 space-y-2">
              <li>Utility Systems</li>
              <li>Equipment Maintenance</li>
              <li>Instrumentation Support</li>
            </ul>
          </div>
        </div>

        {/* Right Column - Form */}
        <div className="bg-transparent">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-white">Full Name <span className="text-red-500">*</span></Label>
              <Input id="fullName" placeholder="Full Name" className="bg-[#0f2960] border-[#1e3a75] text-white placeholder:text-blue-200/50" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">Email Address <span className="text-red-500">*</span></Label>
                <Input id="email" type="email" placeholder="Email Address" className="bg-[#0f2960] border-[#1e3a75] text-white placeholder:text-blue-200/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-white">Phone Number <span className="text-red-500">*</span></Label>
                <Input id="phone" type="tel" placeholder="Phone Number" className="bg-[#0f2960] border-[#1e3a75] text-white placeholder:text-blue-200/50" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="company" className="text-white">Company <span className="text-red-500">*</span></Label>
                <Input id="company" placeholder="Company" className="bg-[#0f2960] border-[#1e3a75] text-white placeholder:text-blue-200/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="jobTitle" className="text-white">Job Title <span className="text-red-500">*</span></Label>
                <Input id="jobTitle" placeholder="Job Title" className="bg-[#0f2960] border-[#1e3a75] text-white placeholder:text-blue-200/50" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-white">Description <span className="text-red-500">*</span></Label>
              <Textarea id="description" placeholder="Describe your needs" className="bg-[#0f2960] border-[#1e3a75] text-white placeholder:text-blue-200/50 min-h-[120px]" />
            </div>

            <button type="submit" className="w-full bg-white text-[#051c48] hover:bg-gray-100 py-4 text-lg font-semibold rounded-md transition-colors">
              Send Message
            </button>
          </form>
        </div>
      </div>
      
      <div className="w-content-width mx-auto mt-20 pt-8 border-t border-[#1e3a75] flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-blue-200">
        <p>© 2026 BJS Engineering &amp; Consulting PTE LTD. All rights reserved.</p>
        <p className="font-bold italic underline">Website by Kyrn Marketing</p>
        <div className="flex gap-4">
          <a href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service and Privacy</a>
        </div>
      </div>
    </footer>
  );
}