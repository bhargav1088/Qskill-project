import { useState } from 'react';

const stats = [
  { value: '128%', label: 'average hike via our placement cell' },
  { value: '1.5 Lac+', label: 'learners cracked top tech companies' },
  { value: '1,400+', label: 'alumni in MAANG & 103 unicorn startups' },
];

export default function Hero() {
  const [formData, setFormData] = useState({
    experience: '',
    topic: '',
    name: '',
    phone: '',
    email: '',
    consent: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  return (
    <section className="pt-36 lg:pt-40 pb-16 lg:pb-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-orange-500 mb-2">Restricted by opportunities?</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight max-w-4xl mx-auto leading-tight">
            Get the tech career you deserve. <span className="text-orange-500">Faster.</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center mb-3">
                <svg className="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
              <span className="text-sm text-gray-600 mt-1">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto">
          <p className="text-center text-lg text-gray-700 mb-6">Let's find the right course for you</p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Experience</label>
                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  required
                >
                  <option value="">Select experience</option>
                  <option value="working-tech">Working Professional - Technical Roles</option>
                  <option value="working-nontech">Working Professional - Non Technical</option>
                  <option value="college-final">College Student - Final Year</option>
                  <option value="college-other">College Student - 1st to Pre-final Year</option>
                  <option value="others">Others</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Select topic of interest</label>
                <select
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  required
                >
                  <option value="">Select your options/choices</option>
                  <option value="data-analytics">Data Analytics</option>
                  <option value="genai">Generative AI</option>
                  <option value="software-dev">Software Development</option>
                  <option value="data-science">Data Science</option>
                  <option value="dsa">Data Structures and Algorithms</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Phone"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Email"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition"
              >
                Find your course
              </button>
              <p className="text-xs text-gray-500 text-center">
                I authorise Coding Ninjas to contact me with course updates & offers via Email/SMS/Whatsapp/Call. I have read and agree to Privacy Policy & Terms of use
              </p>
            </form>
          ) : (
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 text-center">
              <p className="text-gray-600 mb-2">Just a moment, we're finding the right course for you....</p>
              <p className="text-xl font-semibold text-gray-900">Hey {formData.name || 'there'},</p>
              <p className="text-gray-700 mt-2">We've found just the course for you!</p>
              <div className="mt-6 p-4 bg-orange-50 rounded-lg border border-orange-100">
                <span className="text-xs font-medium text-orange-600 uppercase">Recommended</span>
                <h3 className="font-bold text-gray-900 mt-1">Software Development Job Bootcamp with GenAI</h3>
                <p className="text-sm text-gray-600 mt-1">Job ready AI-infused curriculum • 15+ industry ready projects • 95% placement rate</p>
                <a href="#courses" className="inline-block mt-3 text-orange-500 font-semibold text-sm">Visit course page →</a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
