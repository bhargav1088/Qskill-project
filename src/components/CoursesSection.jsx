import { useState } from 'react';

const WORKING_COURSES = [
  { title: 'PG Certification in Data Analytics with GenAI', org: 'IIT Mandi - TIH', type: 'Certification with IIT', duration: '6 months', badge: null },
  { title: 'Professional Certification in Data Analytics with GenAI', org: 'IITM Pravartak, TIH IIT Madras', type: 'Certification with IIT', duration: '6 months', badge: null },
  { title: 'Professional Certification in Data Analytics with GenAI', org: 'Vishlesan i-hub, IIT Patna', type: 'Certification with IIT', duration: '6 months', badge: 'Enrolment closed' },
  { title: 'PG Certification in Data Analytics with GenAI', org: 'E&ICT Academy, IIT Guwahati', type: 'Certification with IIT', duration: '6 months', badge: 'Enrolment closed' },
  { title: 'Data Analytics Job Bootcamp with GenAI', org: 'Coding Ninjas', type: 'Job bootcamp', duration: '6 months', badge: null },
  { title: 'Advanced Certification in GenAI & Multi Agent Systems', org: 'Coding Ninjas', type: 'Certification', duration: '6 months', badge: null },
  { title: 'Advanced Certification in GenAI & Multi Agent Systems', org: 'IBM Certification', type: 'Certification', duration: '6 months', badge: null },
  { title: 'PG Certification in GenAI and Multi-Agent Systems', org: 'IIT Mandi - TIH', type: "Certification with IIT's", duration: '6 months', badge: null },
  { title: 'Advanced Certification in GenAI for Non-Tech Professionals', org: 'IITM Pravartak, TIH IIT Madras', type: "Certification with IIT's", duration: '6 months', badge: 'Enrolment closed' },
  { title: 'Software Development Job Bootcamp with GenAI', org: 'Coding Ninjas', type: 'Job bootcamp', duration: '6 months', badge: null },
  { title: 'Data Science Job Bootcamp with GenAI', org: 'Coding Ninjas', type: 'Job bootcamp', duration: '9 months', badge: null },
];

const STUDENT_COURSES = [
  { title: 'Training & Internship Certification in Data Analytics with GenAI', org: 'IIT Mandi - TIH', type: 'Certification with IIT', duration: '6 months', badge: null },
  { title: 'Training and Internship Certification in Data Analytics with GenAI', org: 'Vishlesan i-hub, IIT Patna', type: 'Certification with IIT', duration: '6 months', badge: 'Enrolment closed' },
  { title: 'Advanced Certification in GenAI and Multi-Agent Systems', org: 'IIT Mandi - TIH', type: 'Certification with IIT', duration: '6 months', badge: null },
  { title: 'Advanced Certification in Software Development with GenAI + DSA', org: 'IITM Pravartak, TIH IIT Madras', type: 'Certification with IIT', duration: '9 months', badge: null },
  { title: 'Advanced Certification in Data Structures and Algorithms', org: 'IITM Pravartak, TIH IIT Madras', type: 'Certification with IIT', duration: '4 months', badge: null },
];

const FILTERS_WORKING = ['All', 'Data Analytics', 'Generative AI', 'Software Development', 'Data Science'];
const FILTERS_STUDENT = ['All', 'Data Analytics', 'Generative AI', 'Software Development', 'Data Structures and Algorithms'];

function CourseCard({ course }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg hover:border-orange-200 transition group">
      <div className="h-2 bg-gradient-to-r from-orange-400 to-orange-600" />
      <div className="p-5">
        {course.badge && (
          <span className="inline-block text-xs font-medium text-amber-700 bg-amber-100 px-2 py-1 rounded mb-2">
            {course.badge}
          </span>
        )}
        <h3 className="font-semibold text-gray-900 group-hover:text-orange-600 transition line-clamp-2">{course.title}</h3>
        <p className="text-sm text-gray-500 mt-1">{course.org}</p>
        <div className="flex items-center gap-2 mt-3">
          <span className="text-xs font-medium text-orange-600">{course.type}</span>
          <span className="text-gray-300">•</span>
          <span className="text-xs text-gray-500">{course.duration}</span>
        </div>
      </div>
    </div>
  );
}

export default function CoursesSection() {
  const [audience, setAudience] = useState('working');
  const [filter, setFilter] = useState('All');

  const courses = audience === 'working' ? WORKING_COURSES : STUDENT_COURSES;
  const filters = audience === 'working' ? FILTERS_WORKING : FILTERS_STUDENT;

  return (
    <section id="courses" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">OUR COURSES</h2>
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button
            onClick={() => setAudience('working')}
            className={`px-5 py-2.5 rounded-lg font-medium transition ${
              audience === 'working' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            For working professionals
          </button>
          <button
            onClick={() => setAudience('student')}
            className={`px-5 py-2.5 rounded-lg font-medium transition ${
              audience === 'student' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            For College Students
          </button>
        </div>
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                filter === f ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {courses.map((course, i) => (
            <CourseCard key={i} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}
