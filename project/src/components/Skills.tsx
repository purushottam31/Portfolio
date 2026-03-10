import { Code2, Database, Server, Palette, GitBranch, Cloud } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: Palette,
      color: 'blue',
      skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Vue.js', 'Redux']
    },
    {
      title: 'Backend',
      icon: Server,
      color: 'green',
      skills: ['Node.js', 'Express', 'Python', 'Django', 'REST APIs', 'GraphQL']
    },
    {
      title: 'Database',
      icon: Database,
      color: 'orange',
      skills: ['PostgreSQL', 'MongoDB', 'Redis', 'Supabase', 'Prisma', 'MySQL']
    },
    {
      title: 'DevOps',
      icon: Cloud,
      color: 'teal',
      skills: ['Docker', 'AWS', 'CI/CD', 'Nginx', 'GitHub Actions', 'Vercel']
    },
    {
      title: 'Version Control',
      icon: GitBranch,
      color: 'red',
      skills: ['Git', 'GitHub', 'GitLab', 'Code Review', 'Branch Strategy']
    },
    {
      title: 'Languages',
      icon: Code2,
      color: 'violet',
      skills: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'HTML/CSS', 'Bash']
    }
  ];

  const colorClasses = {
    blue: 'bg-blue-100 text-blue-700 border-blue-200',
    green: 'bg-green-100 text-green-700 border-green-200',
    orange: 'bg-orange-100 text-orange-700 border-orange-200',
    teal: 'bg-teal-100 text-teal-700 border-teal-200',
    red: 'bg-red-100 text-red-700 border-red-200',
    violet: 'bg-violet-100 text-violet-700 border-violet-200'
  };

  const iconColorClasses = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    orange: 'bg-orange-500',
    teal: 'bg-teal-500',
    red: 'bg-red-500',
    violet: 'bg-violet-500'
  };

  return (
    <section id="skills" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Technical Skills
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-teal-400 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable web applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md border border-gray-200 hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 ${iconColorClasses[category.color as keyof typeof iconColorClasses]} rounded-lg flex items-center justify-center`}>
                    <Icon className="text-white" size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className={`px-3 py-1 rounded-full text-sm font-medium border ${colorClasses[category.color as keyof typeof colorClasses]}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
