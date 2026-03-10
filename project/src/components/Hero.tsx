import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center">
        <div className="mb-8 animate-fade-in">
          <div className="inline-block p-1 mb-6 rounded-full bg-gradient-to-r from-blue-500 to-teal-400">
            <div className="px-6 py-2 rounded-full bg-slate-900">
              <span className="text-sm font-medium bg-gradient-to-r from-blue-400 to-teal-300 bg-clip-text text-transparent">
                Full Stack Developer
              </span>
            </div>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
          Purushottam naidu Reddi
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          Building elegant solutions with modern technologies. Specialized in creating
          scalable web applications from concept to deployment.
        </p>

        <div className="flex gap-6 justify-center mb-12">
          <a
            href="https://github.com/purushottam31"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-white text-slate-900 rounded-lg font-medium hover:bg-gray-100 transition-all hover:scale-105 shadow-lg"
          >
            <Github size={20} />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/purushottamnaidu-reddi"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all hover:scale-105 shadow-lg"
          >
            <Linkedin size={20} />
            LinkedIn
          </a>
          <a
            href="mailto:purushottamnaidureddi@gmail.com"
            className="flex items-center gap-2 px-6 py-3 bg-slate-800 text-white rounded-lg font-medium hover:bg-slate-700 transition-all hover:scale-105 border border-slate-600 shadow-lg"
          >
            <Mail size={20} />
            Contact
          </a>
        </div>

        <div className="animate-bounce">
          <ArrowDown className="mx-auto text-gray-400" size={32} />
        </div>
      </div>
    </section>
  );
}
