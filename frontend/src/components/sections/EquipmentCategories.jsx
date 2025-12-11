import random4 from "../../assets/images/random4.jpg";
import random5 from "../../assets/images/random5.jpg";
import random6 from "../../assets/images/random6.jpg";

export default function EquipmentCategories() {
  const categories = [
    {
      name: "Cranes",
      image: `${random4}`,
    },
    {
      name: "Earthmoving Equipment",
      image: `${random5}`,
    },
    {
      name: "Material Handling",
      image: `${random6}`,
    },
    {
      name: "Portable Cabins",
      image: `${random4}`,
    },
  ];

  return (
    <section className="w-full py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
          Equipment Categories
        </h2>

        <p className="text-gray-600 text-center mt-2 mb-12">
          Explore our wide range of industrial and construction equipment.
        </p>

        {/* Category Grid */}
        <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-8">
          {categories.map((item, index) => (
            <div
              key={index}
              className="group rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-2xl transition cursor-pointer bg-white"
            >
              {/* Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              {/* Name */}
              <div className="p-5 text-center">
                <h3 className="text-xl font-semibold text-gray-800 group-hover:text-[#4DB7FF] transition">
                  {item.name}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
