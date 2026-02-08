const TABS = ['CS/IT', 'Service to product', 'Non-CS/IT', 'Tier 2/3 college'];
const LOGOS = ['Google', 'Microsoft', 'Amazon', 'Meta', 'Apple', 'Netflix', 'Adobe', 'Flipkart', 'Paytm', 'Swiggy', 'Ola', 'Zomato'];

export default function PlacementSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Our Ninjas at top tech companies</h2>
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {TABS.map((tab) => (
            <button
              key={tab}
              className="px-4 py-2 rounded-full text-sm font-medium bg-gray-100 text-gray-700 hover:bg-orange-100 hover:text-orange-700 transition"
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {LOGOS.map((name) => (
            <div
              key={name}
              className="h-20 rounded-xl border border-gray-200 flex items-center justify-center font-semibold text-gray-500 bg-gray-50 hover:border-orange-200 hover:bg-orange-50/50 transition"
            >
              {name}
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download placement report
          </button>
        </div>
      </div>
    </section>
  );
}
