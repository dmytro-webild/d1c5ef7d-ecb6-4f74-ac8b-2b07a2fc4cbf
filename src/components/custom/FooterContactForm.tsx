import Input from "@/components/ui/Input";
import Label from "@/components/ui/Label";
import Textarea from "@/components/ui/Textarea";

export default function FooterContactForm() {
  return (
    <footer className="w-full py-12 bg-[#051c48] text-white">
      <div className="w-content-width mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Left Column */}
        <div className="flex flex-col justify-start">
          <div>
            <h2 className="text-4xl lg:text-5xl font-serif mb-4 leading-tight">Talk to Our Engineering Experts</h2>
            <p className="text-base lg:text-lg text-blue-100 mb-8 max-w-md">
              Arrange a session with our experts to explore how BJS Engineering can assist you in addressing your facility and operational challenges.
            </p>
          </div>
          
          <div>
            <p className="text-blue-100 mb-3 max-w-md">
              BJS Engineering &amp; Consulting is the leading firm empowering excellence through diverse expertise:
            </p>
            <ul className="list-disc list-inside text-blue-100 space-y-1">
              <li>Utility Systems</li>
              <li>Equipment Maintenance</li>
              <li>Instrumentation Support</li>
            </ul>
          </div>
        </div>

        {/* Right Column - Form */}
        <div className="bg-transparent">
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-1">
              <Label htmlFor="fullName" className="text-white text-sm">Full Name <span className="text-red-500">*</span></Label>
              <Input id="fullName" placeholder="Full Name" className="bg-[#0f2960] border-[#1e3a75] text-white placeholder:text-blue-200/50" />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label htmlFor="email" className="text-white text-sm">Email Address <span className="text-red-500">*</span></Label>
                <Input id="email" type="email" placeholder="Email Address" className="bg-[#0f2960] border-[#1e3a75] text-white placeholder:text-blue-200/50" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="phone" className="text-white text-sm">Phone Number <span className="text-red-500">*</span></Label>
                <Input id="phone" type="tel" placeholder="Phone Number" className="bg-[#0f2960] border-[#1e3a75] text-white placeholder:text-blue-200/50" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label htmlFor="company" className="text-white text-sm">Company <span className="text-red-500">*</span></Label>
                <Input id="company" placeholder="Company" className="bg-[#0f2960] border-[#1e3a75] text-white placeholder:text-blue-200/50" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="jobTitle" className="text-white text-sm">Job Title <span className="text-red-500">*</span></Label>
                <Input id="jobTitle" placeholder="Job Title" className="bg-[#0f2960] border-[#1e3a75] text-white placeholder:text-blue-200/50" />
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="description" className="text-white text-sm">Description <span className="text-red-500">*</span></Label>
              <Textarea id="description" placeholder="Describe your needs" className="bg-[#0f2960] border-[#1e3a75] text-white placeholder:text-blue-200/50 min-h-[80px]" />
            </div>

            <button type="submit" className="w-full bg-white text-[#051c48] hover:bg-gray-100 py-3 text-base font-semibold rounded-md transition-colors mt-2">
              Send Message
            </button>
          </form>
        </div>
      </div>
      
      <div className="w-content-width mx-auto mt-12 pt-6 border-t border-[#1e3a75] flex flex-col md:flex-row justify-between items-center text-sm text-blue-200">
        <p>© 2026 BJS Engineering &amp; Consulting PTE LTD. All rights reserved.</p>
        <div className="flex gap-8 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors underline underline-offset-4">Website by Kym Marketing</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service and Privacy</a>
        </div>
      </div>
    </footer>
  );
}
