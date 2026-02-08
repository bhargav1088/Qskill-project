const STAGES = [
  {
    title: 'Learn',
    desc: 'Experience seamless learning with problem solving modules, leaderboard and awards.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    title: 'Excel',
    desc: 'Track your skill level and make meaningful progress for you to grow',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    title: 'Standout',
    desc: 'Standout to recruiters, showcase ratings, get feedback and interview insights.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
];

export default function LearningModel() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">
          A 3-stage learning model to turn you into a Coding Ninja
        </h2>
        <div className="grid md:grid-cols-3 gap-10 mt-14">
          {STAGES.map((stage, i) => (
            <div key={i} className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-orange-100 text-orange-500 mb-4">
                {stage.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900">{stage.title}</h3>
              <p className="text-gray-600 mt-2">{stage.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
