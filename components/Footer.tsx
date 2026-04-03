const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 px-5 mt-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10">
        
        {/* Brand Section */}
        <div className="col-span-1 md:col-span-1">
          <h4 className="text-2xl font-bold mb-4 text-green-400">EcoSafe Bharat</h4>
          <p className="text-gray-400 text-sm leading-relaxed">
            Dedicated to environmental conservation and animal welfare through digital awareness and action-oriented reporting.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold mb-4 text-lg border-b border-gray-700 pb-2">Resources</h4>
          <ul className="text-gray-400 space-y-2 text-sm">
            <li className="hover:text-green-400 cursor-pointer transition">Plantation Guide</li>
            <li className="hover:text-green-400 cursor-pointer transition">Animal First Aid</li>
            <li className="hover:text-green-400 cursor-pointer transition">Environmental Laws</li>
            <li className="hover:text-green-400 cursor-pointer transition">Success Stories</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-bold mb-4 text-lg border-b border-gray-700 pb-2">Take Action</h4>
          <ul className="text-gray-400 space-y-2 text-sm">
            <li className="hover:text-red-400 cursor-pointer transition">Report Cruelty</li>
            <li className="hover:text-green-400 cursor-pointer transition">Volunteer with Us</li>
            <li className="hover:text-green-400 cursor-pointer transition">Donate for Trees</li>
            <li className="hover:text-green-400 cursor-pointer transition">Partner NGOs</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-bold mb-4 text-lg border-b border-gray-700 pb-2">Contact Us</h4>
          <div className="text-gray-400 text-sm space-y-2">
            <p>Email: <span className="text-green-400 font-medium">support@ecosafe.org</span></p>
            <p>Phone: +91 98765 43210</p>
            <div className="flex gap-4 mt-4">
               {/* Social Media Placeholder Icons */}
               <span className="cursor-pointer hover:text-white">FB</span>
               <span className="cursor-pointer hover:text-white">IG</span>
               <span className="cursor-pointer hover:text-white">TW</span>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mt-12 pt-8 border-t border-gray-800 text-gray-500 text-xs tracking-widest">
        © 2026 ECOSAFE BHARAT FOUNDATION. ALL RIGHTS RESERVED.
      </div>
    </footer>
  );
};

export default Footer;