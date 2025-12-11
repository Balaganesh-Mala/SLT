import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full bg-gray-100 pt-16 pb-6 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-12">

        {/* Company Info */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img 
              src="/assets/logo.png" 
              alt="SLT Logo" 
              className="w-12 h-12 object-contain" 
            />
            <h3 className="text-xl font-bold text-gray-900">
              SLT Transport
            </h3>
          </div>

          <p className="text-gray-600 leading-relaxed">
            SLT (Swift Liger Transport) provides reliable logistics, heavy equipment rentals,
            manpower supply, and complete industrial solutions with a commitment to excellence.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-700">
            <li><a href="/" className="hover:text-[#4DB7FF] transition">Home</a></li>
            <li><a href="/services" className="hover:text-[#4DB7FF] transition">Services</a></li>
            <li><a href="/blog" className="hover:text-[#4DB7FF] transition">Blog</a></li>
            <li><a href="/contact" className="hover:text-[#4DB7FF] transition">Contact</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Our Services</h4>
          <ul className="space-y-2 text-gray-700">
            <li><a href="/services/transport" className="hover:text-[#4DB7FF] transition">Transport Services</a></li>
            <li><a href="/services/equipment" className="hover:text-[#4DB7FF] transition">Heavy Equipment Rental</a></li>
            <li><a href="/services/manpower" className="hover:text-[#4DB7FF] transition">Manpower Supply</a></li>
            <li><a href="/services/logistics" className="hover:text-[#4DB7FF] transition">Logistics Solutions</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Contact Us</h4>

          <div className="flex items-center gap-3 text-gray-700 mb-3">
            <FaPhoneAlt className="text-[#4DB7FF]" />
            <span>+91 98765 43210</span>
          </div>

          <div className="flex items-center gap-3 text-gray-700 mb-3">
            <FaEnvelope className="text-[#4DB7FF]" />
            <span>contact@sltservices.com</span>
          </div>

          <div className="flex items-start gap-3 text-gray-700">
            <FaMapMarkerAlt className="text-[#4DB7FF] mt-1" />
            <span>
              SLT Transport Yard,<br />
              Industrial Area, Anantapur, Andhra Pradesh
            </span>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="w-full text-center mt-12 pt-6 border-t border-gray-300">
        <p className="text-gray-600 text-sm">
          © {new Date().getFullYear()} <strong>SLT Swift Liger Transport</strong> — All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
