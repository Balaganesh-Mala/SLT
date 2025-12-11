import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX, FiChevronDown } from "react-icons/fi";
import Logo from "../../assets/images/logo.jpg";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);

  const servicesList = [
    { name: "Transport Services", path: "/services/transport" },
    { name: "Heavy Equipment Rental", path: "/services/equipment" },
    { name: "Manpower Supply", path: "/services/manpower" },
    { name: "Logistics Solutions", path: "/services/logistics" },
  ];

  return (
    <nav className="w-full fixed top-0 left-0 z-50 backdrop-blur-lg bg-[#0A0F18]/60 border-b border-white/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* LOGO SECTION */}
        <Link to="/" className="flex items-center">
          <img src={Logo} alt="SLT Logo" className="w-20 h-18 object-contain" />
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8 text-white">
          <Link to="/" className="hover:text-[#4DB7FF] transition">
            Home
          </Link>

          {/* SERVICES DROPDOWN */}
          <div
            className="relative cursor-pointer"
            onMouseEnter={() => setServiceOpen(true)}
            onMouseLeave={() => setServiceOpen(false)}
          >
            <div className="flex items-center gap-1 hover:text-[#4DB7FF] transition">
              <span>Services</span>
              <FiChevronDown size={18} />
            </div>

            {serviceOpen && (
              <div className="absolute top-8 left-0 bg-[#0A0F18]/80 backdrop-blur-xl border border-white/20 rounded-lg shadow-lg p-3 w-56">
                {servicesList.map((service) => (
                  <Link
                    key={service.name}
                    to={service.path}
                    className="block px-3 py-2 rounded-md hover:bg-white/10 hover:text-[#4DB7FF] transition"
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/blog" className="hover:text-[#4DB7FF] transition">
            Blog
          </Link>
          <Link to="/contact" className="hover:text-[#4DB7FF] transition">
            Contact
          </Link>

          {/* CTA BUTTON */}
          <Link
            to="/rent"
            className="bg-[#F8C537] text-black font-semibold px-5 py-2 rounded-md hover:bg-[#d9a002] transition"
          >
            Rent Now
          </Link>
        </div>

        {/* MOBILE MENU ICON */}
        <button
          className="md:hidden text-3xl text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-[#0A0F18]/95 backdrop-blur-xl border-t border-white/10">
          <div className="px-6 py-4 flex flex-col gap-4 text-white">
            <Link to="/" onClick={() => setOpen(false)}>
              Home
            </Link>

            {/* MOBILE DROPDOWN */}
            <div>
              <button
                onClick={() => setServiceOpen(!serviceOpen)}
                className="w-full flex items-center justify-between text-left"
              >
                Services <FiChevronDown />
              </button>

              {serviceOpen && (
                <div className="mt-2 pl-4 flex flex-col gap-2">
                  {servicesList.map((service) => (
                    <Link
                      key={service.name}
                      to={service.path}
                      onClick={() => setOpen(false)}
                      className="hover:text-[#4DB7FF] transition"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/blog" onClick={() => setOpen(false)}>
              Blog
            </Link>
            <Link to="/contact" onClick={() => setOpen(false)}>
              Contact
            </Link>

            <Link
              to="/rent"
              onClick={() => setOpen(false)}
              className="bg-[#F8C537] text-black font-semibold text-center px-5 py-2 rounded-md hover:bg-[#d9a002] transition"
            >
              Rent Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
