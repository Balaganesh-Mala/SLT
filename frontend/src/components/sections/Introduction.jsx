import Logo from "../../assets/images/logo.jpg";

export default function Introduction() {
  return (
    <section className="w-full py-20 bg-gray-50 relative overflow-hidden">

      {/* Soft Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#4DB7FF]/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-[#F8C537]/10 blur-[120px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE - TEXT */}
        <div className="bg-white/60 backdrop-blur-xl border border-gray-200 p-8 rounded-2xl shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Who We Are
          </h2>

          <p className="text-gray-700 mt-4 leading-relaxed">
            SLT (Swift Liger Transport) is a leading provider of logistics,
            transport, heavy equipment rentals, and industrial support services.
            With a commitment to reliability, safety, and world-class standards,
            we deliver powerful solutions that move industries forward.
          </p>

          <p className="text-gray-700 mt-4 leading-relaxed">
            From JCB machinery and heavy vehicles to manpower supply and
            specialized logistics, SLT is built on excellence, precision, and
            trust. Our mission is simple — fast delivery, smarter movement, and
            real results for our clients.
          </p>

          <button className="mt-6 px-7 py-3 bg-[#4DB7FF] text-black font-semibold rounded-lg hover:bg-[#38a3e0] transition shadow-lg">
            Learn More
          </button>
        </div>

        {/* RIGHT SIDE - IMAGE */}
        <div className="relative">
          <img
            src={Logo}
            alt="Company Overview"
            className="rounded-2xl shadow-xl border border-gray-200"
          />

          {/* Small Glass Badge */}
          <div className="absolute -bottom-6 -left-6 bg-white/60 backdrop-blur-lg border border-gray-200 px-6 py-3 rounded-xl shadow-lg">
            <p className="text-gray-900 font-semibold text-lg">
              10+ Years of Excellence
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
