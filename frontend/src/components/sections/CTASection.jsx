export default function CTASection() {
  return (
    <section className="w-full py-16 relative overflow-hidden bg-white mt-10">

      {/* Soft Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-20 w-80 h-80 bg-[#4DB7FF]/15 blur-[130px] rounded-full"></div>
        <div className="absolute bottom-10 right-20 w-80 h-80 bg-[#F8C537]/20 blur-[130px] rounded-full"></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Need a Reliable Transport or Equipment Partner?
        </h2>

        {/* Subtitle */}
        <p className="text-gray-600 mt-4 leading-relaxed max-w-2xl mx-auto">
          Get fast, professional support for logistics, heavy machinery rentals, manpower supply, 
          and full-service project solutions. We're ready to assist you.
        </p>

        {/* CTA Button */}
        <div className="mt-8 flex justify-center">
          <a
            href="/contact"
            className="px-10 py-4 bg-[#4DB7FF] text-black font-semibold rounded-xl 
                      hover:bg-[#38a3e0] transition shadow-xl text-lg"
          >
            Request a Quote
          </a>
        </div>
      </div>

    </section>
  );
}
