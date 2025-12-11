import { FaTruckMoving, FaHardHat, FaUsersCog, FaShippingFast } from "react-icons/fa";

export default function Services() {
  const services = [
    {
      title: "Transport Services",
      icon: <FaTruckMoving size={40} />,
      desc: "Reliable and efficient transport solutions for all types of industrial and commercial needs.",
    },
    {
      title: "Heavy Equipment Rental",
      icon: <FaHardHat size={40} />,
      desc: "Rent top-quality JCBs, excavators, loaders, cranes, and other heavy machinery at affordable rates.",
    },
    {
      title: "Manpower Supply",
      icon: <FaUsersCog size={40} />,
      desc: "Skilled and semi-skilled workforce for construction, logistics, and industrial projects.",
    },
    {
      title: "Logistics Solutions",
      icon: <FaShippingFast size={40} />,
      desc: "Smart logistics management with smooth operations, safe delivery, and real-time coordination.",
    },
  ];

  return (
    <section className="w-full py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
          Our Services
        </h2>

        <p className="text-gray-600 text-center mt-2 mb-12">
          Professional and reliable solutions to take your business forward.
        </p>

        {/* Services Grid */}
        <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-2xl transition cursor-pointer"
            >
              {/* Icon */}
              <div className="text-[#4DB7FF] mb-5 flex justify-center">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-800 text-center group-hover:text-[#4DB7FF] transition">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-center mt-3">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
