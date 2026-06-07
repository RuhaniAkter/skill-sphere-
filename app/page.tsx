import Navbar from "./Components/Navbar";
import Banner from "./Components/Banner";
import Footer from "./Components/Footer";

const courses = [
  {
    id: 1,
    title: "Next.js 15 Masterclass",
    description:
      "Learn production-ready Next.js from scratch with clean architecture.",
    price: "$49",
    tag: "Web Development",
  },
  {
    id: 2,
    title: "Tailwind CSS UI Design",
    description:
      "Master utility-first CSS to build beautiful, responsive interfaces.",
    price: "$29",
    tag: "UI/UX Design",
  },
  {
    id: 3,
    title: "React Modern Fundamentals",
    description:
      "Deep dive into React 19 core concept and advanced state hooks.",
    price: "$39",
    tag: "Frontend",
  },
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col !bg-orange-50 !text-black">
      {/* 1. ন্যাভবার */}
      <Navbar />

      {/* 2. আলাদা করা ব্যানার সেকশন */}
      <Banner />

      {/* 3. কোর্স কার্ড গ্রিড সেকশন */}
      <section className="max-w-6xl mx-auto px-6 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl shadow-md border border-orange-100 p-6 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300"
            >
              <div>
                <span className="bg-orange-50 text-orange-600 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {course.tag}
                </span>
                <h3 className="text-xl font-bold text-gray-800 mt-4 mb-2">
                  {course.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {course.description}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-orange-50 pt-4 mt-auto">
                <span className="text-2xl font-black text-gray-900">
                  {course.price}
                </span>
                <button className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-5 py-2 rounded-xl transition-all transform active:scale-95 shadow-sm">
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. ফুটার */}
      <Footer />
    </main>
  );
}
