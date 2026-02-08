const FOOTER_LINKS = {
  'Our offerings': ['Job Bootcamp', 'Code 360', 'Professional Certifications', 'Student Certifications'],
  'Community': ['10X Club', 'Student Chapters', 'Hire from us'],
  'Company': ['Coding Ninjas', 'Careers', 'Privacy policy', 'Terms & conditions', 'Pricing & refund policy', 'Bug bounty', 'Review', 'Press release'],
};

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div>
            <h4 className="font-semibold text-white mb-4">Contact us</h4>
            <p className="text-orange-400 font-medium">1800-123-3598</p>
            <p className="mt-1">contact@codingninjas.com</p>
          </div>
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-orange-400 transition">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-slate-700 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm">Copyright © Sunrise Mentors Pvt. Ltd.</p>
          <p className="text-sm">We are an approved training partner of NSDC under their scheme for market led fee-based services</p>
        </div>
      </div>
    </footer>
  );
}
