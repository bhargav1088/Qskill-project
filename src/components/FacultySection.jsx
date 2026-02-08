const FACULTY = [
  { name: 'Ankush Singla', role: 'Co-Founder & Instructor', topics: 'Basics of C++ with DSA, Data Science & ML, Competitive Programming' },
  { name: 'Parikh Jain', role: 'Instructor & Founding Member', topics: 'Basics of Python with DSA, Competitive Programming, Product Companies Interview Prep' },
  { name: 'Nidhi Agarwal', role: 'Founding member & Product Manager', topics: 'Basics of C++ with DSA, Data Science & ML, Data Analytics Course' },
  { name: 'Manisha Khattar', role: 'Instructor & Founding Member', topics: 'Basics of Java with DSA, Product Companies Interview Prep' },
  { name: 'Soham Mukherjee', role: 'Instructor', topics: 'Competitive Programming, Basics of Python with DSA' },
  { name: 'Falak Chandni', role: 'Instructor', topics: 'MERN Stack, Advanced Front End Web Development - React.js' },
];

export default function FacultySection() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Faculty that brings out the best in you</h2>
        <p className="text-center text-gray-600 mb-12">Stanford/IIT/MAANG faculty • Fastest 1:1 doubt support • Placement assistance</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FACULTY.map((person, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg hover:border-orange-200 transition">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  {person.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{person.name}</h3>
                  <p className="text-sm text-orange-600 font-medium">{person.role}</p>
                  <p className="text-sm text-gray-600 mt-2">Teaches: {person.topics}</p>
                  <a href="#" className="inline-flex items-center gap-1 text-sm font-medium text-orange-500 mt-2 hover:text-orange-600">
                    LinkedIn profile
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
