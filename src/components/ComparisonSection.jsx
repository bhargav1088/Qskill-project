const ROWS = [
  { feature: 'Structured + problem solving based', cn: true, other: false },
  { feature: 'Fastest 1:1 doubt support', cn: true, other: false },
  { feature: 'Integrated prep platform', cn: true, other: false },
  { feature: 'Profiles highlighted on Naukri', cn: true, other: false },
];

export default function ComparisonSection() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-2">The Coding Ninjas advantage</h2>
        <p className="text-center text-gray-600 mb-10">Your dream role, faster and with confidence!</p>
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Free resources</th>
                <th className="text-center py-4 px-6 font-semibold text-orange-600">Coding Ninjas</th>
                <th className="text-center py-4 px-6 font-semibold text-gray-500">Other courses</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => (
                <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-6 text-gray-700">{row.feature}</td>
                  <td className="py-4 px-6 text-center">
                    {row.cn ? (
                      <span className="inline-flex w-8 h-8 rounded-full bg-green-100 items-center justify-center">
                        <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </span>
                    ) : (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-center">
                    {row.other ? (
                      <span className="inline-flex w-8 h-8 rounded-full bg-green-100 items-center justify-center">
                        <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </span>
                    ) : (
                      <span className="inline-flex w-8 h-8 rounded-full bg-gray-100 items-center justify-center">
                        <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-center text-gray-500 text-sm mt-6">Others → Average role, under-confident</p>
        <div className="text-center mt-6">
          <a href="#courses" className="inline-flex items-center gap-2 text-orange-500 font-semibold hover:text-orange-600 transition">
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
