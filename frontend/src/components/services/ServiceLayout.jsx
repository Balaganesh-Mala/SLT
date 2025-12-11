export default function ServiceLayout({ title, subtitle, image, features }) {
  return (
    <section className="w-full py-16 bg-gray-50">
      {/* Top Banner */}
      <div
        className="w-full h-[40vh] bg-cover bg-center rounded-xl max-w-7xl mx-auto"
        style={{ backgroundImage: `url(${image})` || ""}}
      >
        <div className="w-full h-full bg-black/50 flex items-center justify-center rounded-xl">
          <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
            {title}
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 grid md:grid-cols-2 gap-12">
        
        {/* Left Text Section */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">{subtitle}</h2>

          <ul className="mt-6 space-y-4">
            {features.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-gray-700"
              >
                <span className="text-[#4DB7FF] text-lg mt-1">✔</span>
                {item}
              </li>
            ))}
          </ul>

          <a
            href="/contact"
            className="inline-block mt-8 px-8 py-3 bg-[#4DB7FF] text-black font-semibold rounded-lg hover:bg-[#38a3e0] transition shadow-lg"
          >
            Request a Quote
          </a>
        </div>

        {/* Right Image */}
        <div>
          <img
            src={image}
            alt={title}
            className="rounded-xl shadow-xl border border-gray-200"
          />
        </div>

      </div>
    </section>
  );
}
