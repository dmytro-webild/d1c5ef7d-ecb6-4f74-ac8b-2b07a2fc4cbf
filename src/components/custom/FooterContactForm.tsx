import Input from "@/components/ui/Input";
import Label from "@/components/ui/Label";
import Textarea from "@/components/ui/Textarea";

export default function FooterContactForm() {
  return (
    <footer className="w-full py-12 bg-[#051c48] text-white">
      <div className="w-content-width mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column */}
        <div className="flex flex-col justify-between">
          <div>
            <h2 className="text-4xl font-serif mb-4 leading-tight">Talk to Our Engineering Experts</h2>
            <p className="text-base text-blue-100 mb-8 max-w-md">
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
          <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
            <div className="flex items-center gap-4">
              <Label htmlFor="fullName" className="text-white w-1/3 text-sm">Full Name <span className="text-red-500">*</span></Label>
              <Input id="fullName" placeholder="Full Name" className="w-2/3 bg-[#0f2960] border-[#1e3a75] text-white placeholder:text-blue-200/50 h-10" />
            </div>
            
            <div className="flex items-center gap-4">
              <Label htmlFor="email" className="text-white w-1/3 text-sm">Email Address <span className="text-red-500">*</span></Label>
              <Input id="email" type="email" placeholder="Email Address" className="w-2/3 bg-[#0f2960] border-[#1e3a75] text-white placeholder:text-blue-200/50 h-10" />
            </div>

            <div className="flex items-center gap-4">
              <Label htmlFor="phone" className="text-white w-1/3 text-sm">Phone Number <span className="text-red-500">*</span></Label>
              <Input id="phone" type="tel" placeholder="Phone Number" className="w-2/3 bg-[#0f2960] border-[#1e3a75] text-white placeholder:text-blue-200/50 h-10" />
            </div>
            
            <div className="flex items-center gap-4">
              <Label htmlFor="company" className="text-white w-1/3 text-sm">Company <span className="text-red-500">*</span></Label>
              <Input id="company" placeholder="Company" className="w-2/3 bg-[#0f2960] border-[#1e3a75] text-white placeholder:text-blue-200/50 h-10" />
            </div>

            <div className="flex items-center gap-4">
              <Label htmlFor="jobTitle" className="text-white w-1/3 text-sm">Job Title <span className="text-red-500">*</span></Label>
              <Input id="jobTitle" placeholder="Job Title" className="w-2/3 bg-[#0f2960] border-[#1e3a75] text-white placeholder:text-blue-200/50 h-10" />
            </div>

            <div className="flex items-start gap-4">
              <Label htmlFor="description" className="text-white w-1/3 text-sm pt-2">Description <span className="text-red-500">*</span></Label>
              <Textarea id="description" placeholder="Describe your needs" className="w-2/3 bg-[#0f2960] border-[#1e3a75] text-white placeholder:text-blue-200/50 min-h-[80px]" />
            </div>

            <div className="flex justify-end pt-2">
              <button type="submit" className="w-2/3 bg-white text-[#051c48] hover:bg-gray-100 font-semibold py-2.5 px-6 rounded-md transition-colors">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="w-content-width mx-auto mt-12 pt-6 border-t border-[#1e3a75] flex flex-col md:flex-row justify-between items-center text-sm text-blue-200">
        <p>© 2026 BJS Engineering &amp; Consulting PTE LTD. All rights reserved.</p>
        <div className="flex gap-8 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors underline decoration-blue-200/30 underline-offset-4">Website by Kym Marketing</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service and Privacy</a>
        </div>
      </div>
    </footer>
  );
}
