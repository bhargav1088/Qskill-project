const HEADLINES = [
  'Coding Ninjas Unconventional Approach Upskills 1L Students, Yields 2.2x Salary Increase',
  'Sustainable development through upskilling: India\'s engineering renaissance',
  'Women in tech earn 7% more than men on average but men snag the highest salaries',
  'Tech grads sign up for \'bootcamps\' to be more employable',
  'Young professionals must embrace continuous upskilling in the age of AI',
  'Generative AI courses in hot demand as more Indians flock to upskilling platforms',
];

export default function FeaturedSection() {
  return (
    <section className="py-16 lg:py-24 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Coding Ninjas in spotlight</h2>
        <p className="text-center text-gray-600 mb-10">Featured in</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {HEADLINES.map((headline, i) => (
            <a
              key={i}
              href="#"
              className="block p-4 rounded-xl border border-gray-200 hover:border-orange-200 hover:bg-orange-50/50 transition"
            >
              <p className="text-gray-700 text-sm font-medium leading-snug">{headline}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
