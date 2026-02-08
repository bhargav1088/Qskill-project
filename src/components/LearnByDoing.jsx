export default function LearnByDoing() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Learn by doing</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Interesting projects to help you standout to recruiters
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="rounded-2xl border border-gray-200 p-6 hover:shadow-lg hover:border-orange-200 transition">
            <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="font-bold text-gray-900">Industry Expert Session</h3>
            <p className="text-gray-600 text-sm mt-2">Learn from CXOs, founders & more</p>
          </div>
          <div className="rounded-2xl border border-gray-200 p-6 hover:shadow-lg hover:border-orange-200 transition">
            <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="font-bold text-gray-900">CXO Cafe</h3>
            <p className="text-gray-600 text-sm mt-2">Exclusive insights from industry leaders</p>
          </div>
          <div className="rounded-2xl border border-gray-200 p-6 hover:shadow-lg hover:border-orange-200 transition">
            <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="font-bold text-gray-900">Tech Conference & Hackathons</h3>
            <p className="text-gray-600 text-sm mt-2">Hands on workshops, open source contributions</p>
          </div>
        </div>
        <p className="text-center text-gray-500 text-sm mt-8">Partner events with clubs from IITs, IIMs</p>
      </div>
    </section>
  );
}
