import { FaShieldAlt, FaClock, FaTools, FaUserTie } from "react-icons/fa";

export default function WhyChooseUs() {
  const reasons = [
    {
      title: "Trusted & Reliable Service",
      icon: <FaShieldAlt size={38} />,
      desc: "We deliver safe, consistent, and transparent service for every project, big or small.",
    },
    {
      title: "On-Time Delivery",
      icon: <FaClock size={38} />,
      desc: "Our experienced logistics and transport team ensures fast and timely operations.",
    },
    {
      title: "Modern Machinery",
      icon: <FaTools size={38} />,
      desc: "From JCBs to cranes, we provide high-quality, well-maintained heavy equipment.",
    },
    {
      title: "Professional Team",
      icon: <FaUserTie size={38} />,
      desc: "Our skilled workforce ensures precision, safety, and satisfaction every time.",
    },
  ];

  return (
    <section className="w-full py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
          Why Choose Us
        </h2>

        <p className="text-gray-600 text-center mt-2 mb-12">
          Delivering excellence through commitment, quality, and reliability.
        </p>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-10">
          {reasons.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 border border-gray-200 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              {/* Icon */}
              <div className="text-[#4DB7FF] mb-6 flex justify-center">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-900 text-center group-hover:text-[#4DB7FF] transition">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-center mt-3 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
