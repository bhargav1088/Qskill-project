const STORIES = [
  { name: 'Twisam', role: 'Full Stack Developer', quote: 'From optometrist to IT pro, thanks to Coding Ninjas. Their lessons help me excel in projects. CN transformed my journey, giving me clarity and optimization skills!', from: 'Coding Ninjas', to: 'Cogent e Private ltd', tag: 'Non tech to tech' },
  { name: 'Onkar Lapate', role: 'SDE-1', quote: 'Chose Coding Ninjas for structured, high-quality learning due to lack of support & structure. Top-notch mentors, quick TAs, and a supportive community. Best decision ever.', from: 'Coding Ninjas', to: 'Post', tag: 'Job Bootcamp' },
  { name: 'Durgesh Chaubey', role: 'SDE - 1', quote: 'Coding Ninjas exceeded my college experience. After the course, I transitioned from a consultant to an SDE-1. Exceptional faculty, including alumni from top institutions like Stanford and IIT.', from: 'Coding Ninjas', to: 'Post', tag: 'Service to product' },
];

export default function SuccessStories() {
  return (
    <section className="py-16 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Stories from people like you</h2>
        <p className="text-center text-gray-600 mb-10">Read all success stories</p>
        <div className="grid md:grid-cols-3 gap-8">
          {STORIES.map((story, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition">
              <span className="text-xs font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded">{story.tag}</span>
              <h3 className="font-bold text-gray-900 mt-3">{story.name}</h3>
              <p className="text-sm text-orange-600 font-medium">{story.role}</p>
              <p className="text-gray-600 mt-4 text-sm leading-relaxed">"{story.quote}"</p>
              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-2 text-xs text-gray-500">
                <span>{story.from}</span>
                <span>→</span>
                <span className="font-medium text-gray-700">{story.to}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
