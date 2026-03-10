import { Code2, Rocket, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
             About me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-teal-400 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              I'm a passionate full stack developer with 5+ years of experience building
              web applications that solve real-world problems. I specialize in creating
              seamless user experiences backed by robust, scalable architectures.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              My approach combines clean code practices, modern design principles, and
              a deep understanding of both frontend and backend technologies. I believe
              in writing code that not only works but is maintainable and scalable.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              When I'm not coding, you'll find me contributing to open source projects,
              mentoring junior developers, or exploring the latest web technologies.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4 p-6 bg-slate-50 rounded-xl border border-slate-200 hover:border-blue-300 transition-all">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Code2 className="text-blue-600" size={24} />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Clean Code</h3>
                <p className="text-gray-600">
                  Writing maintainable, well-documented code that follows best practices
                  and industry standards.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-6 bg-slate-50 rounded-xl border border-slate-200 hover:border-teal-300 transition-all">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                  <Rocket className="text-teal-600" size={24} />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Fast Delivery</h3>
                <p className="text-gray-600">
                  Agile development approach ensuring rapid iteration and timely
                  project delivery.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-6 bg-slate-50 rounded-xl border border-slate-200 hover:border-purple-300 transition-all">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Users className="text-purple-600" size={24} />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Team Player</h3>
                <p className="text-gray-600">
                  Strong communication skills and experience collaborating with
                  cross-functional teams.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
