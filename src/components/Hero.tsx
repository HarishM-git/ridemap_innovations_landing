import { ArrowRight, Play, GraduationCap, Bus } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-24 pb-16 bg-white dark:bg-gradient-to-br from-dark via-secondary to-secondary-light overflow-hidden relative">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-primary/20 border border-primary/50 text-primary rounded-full text-sm font-bold animate-bounce-slow">
              <GraduationCap className="w-5 h-5" />
              Trusted by 100+ Educational Institutions
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-secondary dark:text-white mb-6 leading-tight">
              Track. Monitor.{' '}
              <span className="text-primary animate-pulse-slow">
                Move Smart
              </span>
              {' '}— with Inovations.
            </h1>
            <p className="text-xl text-gray-800 dark:text-gray-300 mb-8 leading-relaxed">
              Experience real-time GPS tracking with instant alerts, live maps, and intelligent fleet management. Specialized solutions for colleges, schools, and businesses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <button className="bg-primary text-dark px-8 py-4 rounded-lg hover:bg-primary-dark transition-all shadow-xl shadow-primary/50 hover:shadow-primary/70 flex items-center justify-center gap-2 group font-bold text-lg hover:scale-105 duration-300">
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="bg-transparent text-primary px-8 py-4 rounded-lg hover:bg-primary/10 transition-all border-2 border-primary flex items-center justify-center gap-2 font-bold text-lg hover:scale-105 duration-300"
              >
                <Play className="w-5 h-5" />
                Learn More
              </button>
            </div>
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto lg:mx-0">
              <div className="bg-white dark:bg-secondary-light/50 backdrop-blur-sm border border-primary/30 rounded-xl p-6 hover:scale-110 transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/50">
                <div className="sm:text-3xl font-bold text-primary mb-2 text-1xl  ">10,000+</div>
                <div className="text-gray-800 dark:text-gray-400 sm:text-xl text-sm">Active Vehicles</div>
              </div>
              <div className="bg-white dark:bg-secondary-light/50 backdrop-blur-sm border border-primary/30 rounded-xl p-6 hover:scale-110 transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/50">
                <div className="sm:text-3xl font-bold text-primary mb-2 text-1xl ">100+</div>
                <div className="text-gray-800 dark:text-gray-400 sm:text-xl text-sm">Colleges</div>
              </div>
              <div className="bg-white dark:bg-secondary-light/50 backdrop-blur-sm border border-primary/30 rounded-xl p-6 hover:scale-110 transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/50">
                <div className="sm:text-3xl font-bold text-primary mb-2 text-1xl ">99.9%</div>
                <div className="text-gray-800 dark:text-gray-400 sm:text-xl text-sm">Uptime</div>
              </div>
            </div>
          </div>

          <div className="flex-1 relative">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-dark rounded-3xl blur-3xl opacity-30 animate-pulse"></div>
              <div className="relative bg-white dark:bg-secondary-light border-2 border-primary/30 rounded-3xl shadow-2xl p-8">
                <div className="aspect-video bg-gradient-to-br from-dark to-secondary rounded-2xl flex items-center justify-center overflow-hidden relative">
                  <svg className="w-full h-full" viewBox="0 0 400 300">
                    <defs>
                      <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" style={{ stopColor: '#a7e92f', stopOpacity: 0.3 }} />
                        <stop offset="50%" style={{ stopColor: '#a7e92f', stopOpacity: 0.8 }} />
                        <stop offset="100%" style={{ stopColor: '#a7e92f', stopOpacity: 0.3 }} />
                      </linearGradient>
                    </defs>

                    <path
                      d="M 50,150 Q 100,100 150,150 T 250,150 T 350,150"
                      stroke="url(#routeGradient)"
                      strokeWidth="4"
                      fill="none"
                      strokeDasharray="5,5"
                      className="animate-pulse"
                    />

                    <g className="animate-float">
                      <circle cx="50" cy="150" r="12" fill="#a7e92f" opacity="0.3" />
                      <circle cx="50" cy="150" r="8" fill="#a7e92f" />
                    </g>

                    <g className="animate-float" style={{ animationDelay: '0.3s' }}>
                      <circle cx="150" cy="150" r="12" fill="#a7e92f" opacity="0.3" />
                      <circle cx="150" cy="150" r="8" fill="#a7e92f" />
                    </g>

                    <g className="animate-float" style={{ animationDelay: '0.6s' }}>
                      <circle cx="250" cy="150" r="12" fill="#a7e92f" opacity="0.3" />
                      <circle cx="250" cy="150" r="8" fill="#a7e92f" />
                    </g>

                    <g className="animate-float" style={{ animationDelay: '0.9s' }}>
                      <circle cx="350" cy="150" r="12" fill="#a7e92f" opacity="0.3" />
                      <circle cx="350" cy="150" r="8" fill="#a7e92f" />
                    </g>

                    <g transform="translate(200, 150)">
                      <rect x="-25" y="-18" width="50" height="36" rx="6" fill="#a7e92f" />
                      <rect x="-20" y="-12" width="40" height="10" rx="3" fill="#1f242c" />
                      <circle cx="-10" cy="18" r="5" fill="#151a23" />
                      <circle cx="10" cy="18" r="5" fill="#151a23" />
                    </g>
                  </svg>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-primary rounded-full animate-ping"></div>
                    <div className="w-3 h-3 bg-primary rounded-full absolute"></div>
                    <span className="text-sm text-gray-800 dark:text-gray-300 ml-3">Live Tracking Active</span>
                  </div>
                  <span className="text-sm font-bold text-primary">Real-time Updates</span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-10 -right-0 bg-primary text-dark p-6 rounded-2xl shadow-2xl shadow-primary/50 animate-bounce-slow hidden lg:block">
              <div className="flex items-center gap-3">
                <Bus className="w-8 h-8" />
                <div>
                  <div className="text-2xl font-bold">247</div>
                  <div className="text-sm opacity-80">College Buses</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
