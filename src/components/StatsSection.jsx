const STATS = [
  { value: '10 years of', sub: 'transforming', sub2: 'tech careers' },
  { value: '1.5 Lac+ learners', sub: 'cracked dream roles at top tech companies' },
  { value: '1,400 Alumni in MAANG', sub: '& more in 103/111 Unicorns' },
  { value: '1 Cr+ highest CTC', sub: 'after completing the course' },
  { value: '128% average hike', sub: 'via our placement cell' },
];

export default function StatsSection() {
  return (
    <section className="py-16 lg:py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-center">
          {STATS.map((stat, i) => (
            <div key={i} className="space-y-2">
              <p className="text-2xl lg:text-3xl font-bold text-orange-400">{stat.value}</p>
              {stat.sub && <p className="text-slate-300 text-sm">{stat.sub}</p>}
              {stat.sub2 && <p className="text-slate-300 text-sm">{stat.sub2}</p>}
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <a href="#courses" className="inline-flex items-center gap-2 text-orange-400 font-semibold hover:text-orange-300 transition">
            Explore offerings
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
