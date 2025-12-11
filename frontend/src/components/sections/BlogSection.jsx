import random1 from "../../assets/images/random1.jpg";
import random2 from "../../assets/images/random2.jpg";
import random3 from "../../assets/images/random3.jpg";

export default function BlogSection() {
  const blogs = [
    {
      id: 1,
      title: "How JCB Machines Improve Construction Efficiency",
      desc: "Learn how modern JCB equipment accelerates workflow and reduces operational costs.",
      image: `${random1}`,
      link: "/blog/jcb-efficiency",
    },
    {
      id: 2,
      title: "Top 5 Transport Tips for Heavy Machinery",
      desc: "Essential safety and logistics strategies for transporting heavy machinery effectively.",
      image: `${random2}`,
      link: "/blog/transport-tips",
    },
    {
      id: 3,
      title: "Why Skilled Manpower Matters in Modern Projects",
      desc: "Understand the value of trained professionals in delivering high-quality results.",
      image: `${random3}`,
      link: "/blog/manpower-importance",
    },
  ];

  return (
    <section className="w-full py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
          Latest Blog Posts
        </h2>

        <p className="text-gray-600 text-center mt-2 mb-12">
          Insights and updates from logistics, transport, and heavy equipment industries.
        </p>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-10">
          {blogs.map((blog) => (
            <a
              key={blog.id}
              href={blog.link}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden 
                         hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group"
            >
              {/* Blog Image */}
              <div className="h-56 overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              {/* Blog Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-[#4DB7FF] transition">
                  {blog.title}
                </h3>

                <p className="text-gray-600 mt-3 text-sm leading-relaxed">
                  {blog.desc}
                </p>

                <span className="text-[#4DB7FF] font-semibold mt-4 inline-block hover:underline">
                  Read More →
                </span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
