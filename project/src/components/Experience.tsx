import { Briefcase, Calendar } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      title: 'Senior Full Stack Developer',
      company: 'TechCorp Solutions',
      period: '2022 - Present',
      description: 'Leading development of enterprise web applications, mentoring junior developers, and architecting scalable solutions for Fortune 500 clients.',
      achievements: [
        'Architected microservices platform serving 2M+ users',
        'Reduced API response time by 60% through optimization',
        'Led team of 5 developers in agile environment'
      ]
    },
    {
      title: 'Full Stack Developer',
      company: 'Digital Innovations Inc',
      period: '2020 - 2022',
      description: 'Built and maintained multiple client-facing applications using modern web technologies and cloud infrastructure.',
      achievements: [
        'Developed 15+ web applications from concept to deployment',
        'Implemented CI/CD pipelines reducing deployment time by 75%',
        'Improved code quality through comprehensive testing strategies'
      ]
    },
    {
      title: 'Frontend Developer',
      company: 'StartUp Ventures',
      period: '2019 - 2020',
      description: 'Created responsive, user-friendly interfaces for SaaS products with focus on performance and accessibility.',
      achievements: [
        'Built reusable component library used across 10+ projects',
        'Achieved 95+ Lighthouse scores on all applications',
        'Collaborated with UX team to improve user engagement by 40%'
      ]
    },
    {
      title: 'Junior Web Developer',
      company: 'WebDev Agency',
      period: '2018 - 2019',
      description: 'Developed and maintained client websites, learned full stack development practices, and contributed to team projects.',
      achievements: [
        'Successfully delivered 20+ client projects on time',
        'Mastered React, Node.js, and modern development workflows',
        'Received "Rising Star" award for exceptional performance'
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Work Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-teal-400 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            My professional journey in software development
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-teal-400"></div>

          {experiences.map((exp, index) => (
            <div key={index} className="relative pl-20 pb-12 last:pb-0">
              <div className="absolute left-5 top-0 w-7 h-7 bg-white rounded-full border-4 border-blue-500 shadow-lg"></div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 hover:shadow-xl transition-all">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-1">
                      {exp.title}
                    </h3>
                    <div className="flex items-center gap-2 text-blue-600 font-medium">
                      <Briefcase size={16} />
                      <span>{exp.company}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 bg-slate-100 px-3 py-1 rounded-full">
                    <Calendar size={16} />
                    <span className="text-sm font-medium">{exp.period}</span>
                  </div>
                </div>

                <p className="text-gray-700 mb-4 leading-relaxed">
                  {exp.description}
                </p>

                <div className="space-y-2">
                  <p className="text-sm font-semibold text-slate-900">Key Achievements:</p>
                  <ul className="space-y-1">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className="flex items-start gap-2 text-gray-600">
                        <span className="text-teal-500 mt-1.5">▪</span>
                        <span className="text-sm leading-relaxed">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
