export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-orange-100 py-12 px-6 mt-auto">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold text-orange-600 tracking-wide">
            SkillSphere
          </h2>
          <p className="text-sm text-gray-500 mt-2 max-w-xs mx-auto md:mx-0">
            Empowering your future with industry-ready skills and modern
            technology.
          </p>
        </div>

        {/* Quick Links Section */}
        <div className="flex flex-col gap-2 text-sm font-medium text-gray-600">
          <p className="text-gray-400 uppercase tracking-wider text-xs font-bold mb-1">
            Explore
          </p>
          <div className="flex justify-center md:justify-start gap-6">
            <a href="#" className="hover:text-orange-500 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-orange-500 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-orange-500 transition-colors">
              Contact Support
            </a>
          </div>
        </div>

        {/* Newsletter/Social Connect Section */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <p className="text-gray-400 uppercase tracking-wider text-xs font-bold">
            Connect With Us
          </p>
          <div className="flex gap-4 text-sm font-semibold">
            <a
              href="#"
              className="bg-orange-50 text-orange-600 px-4 py-2 rounded-full hover:bg-orange-500 hover:text-white transition-all shadow-sm"
            >
              Facebook
            </a>
            <a
              href="#"
              className="bg-orange-50 text-orange-600 px-4 py-2 rounded-full hover:bg-orange-500 hover:text-white transition-all shadow-sm"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="max-w-6xl mx-auto border-t border-orange-50 mt-10 pt-6 text-center text-xs text-gray-400">
        <p>© {new Date().getFullYear()} SkillSphere. All rights reserved.</p>
      </div>
    </footer>
  );
}
