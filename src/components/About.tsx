import { Shield, Zap, Target, GraduationCap } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-secondary relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 right-10 w-64 h-64 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/20 border border-primary/50 text-primary rounded-full text-sm font-bold">
            Who We Are
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-secondary dark:text-white mb-4">
            About Inovations
          </h2>
          <p className="text-xl text-gray-800 dark:text-gray-400 max-w-3xl mx-auto">
            Revolutionizing the way India tracks vehicles using GPS and IoT technology
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="bg-primary/10 border-l-4 border-primary p-6 rounded-lg mb-6 hover:bg-primary/20 transition-all duration-300">
              <p className="text-lg text-gray-800 dark:text-gray-300 leading-relaxed">
                At Inovations, we believe in safety through technology. Our GPS tracking devices and intuitive software dashboards bring vehicles, routes, and alerts right to your fingertips — so you always stay in control.
              </p>
            </div>
            <p className="text-lg text-gray-800 dark:text-gray-300 leading-relaxed mb-8">
              Based in India, we specialize in IoT-based GPS devices combined with powerful mobile applications and web dashboards for a complete, all-in-one tracking ecosystem. Whether you're a parent tracking your child's school bus, a college managing student transportation, a business overseeing a fleet, or an individual protecting your personal vehicle, Inovations delivers reliability, accuracy, and peace of mind.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4 bg-white dark:bg-secondary-light/50 p-6 rounded-xl border border-primary/20 hover:border-primary hover:scale-105 transition-all duration-300 group">
                <div className="bg-primary p-3 rounded-lg shadow-lg shadow-primary/50 group-hover:shadow-primary/70 transition-all">
                  <Shield className="w-6 h-6 text-dark" />
                </div>
                <div>
                  <h3 className="font-bold text-secondary dark:text-white mb-1 text-lg">Innovation</h3>
                  <p className="text-gray-800 dark:text-gray-400">Cutting-edge GPS and IoT technology for accurate tracking</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white dark:bg-secondary-light/50 p-6 rounded-xl border border-primary/20 hover:border-primary hover:scale-105 transition-all duration-300 group">
                <div className="bg-primary p-3 rounded-lg shadow-lg shadow-primary/50 group-hover:shadow-primary/70 transition-all">
                  <Zap className="w-6 h-6 text-dark" />
                </div>
                <div>
                  <h3 className="font-bold text-secondary dark:text-white mb-1 text-lg">Reliability</h3>
                  <p className="text-gray-800 dark:text-gray-400">99.9% uptime with 24/7 support and monitoring</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white dark:bg-secondary-light/50 p-6 rounded-xl border border-primary/20 hover:border-primary hover:scale-105 transition-all duration-300 group">
                <div className="bg-primary p-3 rounded-lg shadow-lg shadow-primary/50 group-hover:shadow-primary/70 transition-all">
                  <Target className="w-6 h-6 text-dark" />
                </div>
                <div>
                  <h3 className="font-bold text-secondary dark:text-white mb-1 text-lg">Accuracy</h3>
                  <p className="text-gray-800 dark:text-gray-400">Real-time data accuracy you can trust</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-primary/10 border-2 border-primary/30 rounded-3xl p-8 hover:border-primary transition-all duration-500">
              <div className="bg-gradient-to-br from-primary to-primary-dark text-dark p-8 rounded-2xl mb-6 hover:scale-105 transition-transform duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <GraduationCap className="w-12 h-12" />
                  <div>
                    <div className="text-4xl font-bold">100+</div>
                    <div className="text-sm opacity-90">Educational Institutions</div>
                  </div>
                </div>
                <p className="text-sm opacity-90">Trusted by colleges and schools across Tamil Nadu for safe student transportation</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white dark:bg-secondary-light border border-primary/20 rounded-xl p-4 text-center hover:scale-110 hover:border-primary transition-all duration-300">
                  <div className="text-3xl font-bold text-primary mb-1">24/7</div>
                  <div className="text-sm text-gray-800 dark:text-gray-400">Support</div>
                </div>

                <div className="bg-white dark:bg-secondary-light border border-primary/20 rounded-xl p-4 text-center hover:scale-110 hover:border-primary transition-all duration-300">
                  <div className="text-3xl font-bold text-primary mb-1">10k+</div>
                  <div className="text-sm text-gray-800 dark:text-gray-400">Vehicles</div>
                </div>

                <div className="bg-white dark:bg-secondary-light border border-primary/20 rounded-xl p-4 text-center hover:scale-110 hover:border-primary transition-all duration-300">
                  <div className="text-3xl font-bold text-primary mb-1">99.9%</div>
                  <div className="text-sm text-gray-800 dark:text-gray-400">Uptime</div>
                </div>

                <div className="bg-white dark:bg-secondary-light border border-primary/20 rounded-xl p-4 text-center hover:scale-110 hover:border-primary transition-all duration-300">
                  <div className="text-3xl font-bold text-primary mb-1">500+</div>
                  <div className="text-sm text-gray-800 dark:text-gray-400">Happy Clients</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
