import { Bus, Truck, Car, Bell, Cpu, GraduationCap } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: GraduationCap,
      title: 'College & School Bus Tracking',
      description: 'Comprehensive solution for educational institutions. Track all buses in real-time, manage multiple routes, and provide parents with live updates and peace of mind.',
      color: 'from-primary to-primary-dark',
      featured: true
    },
    {
      icon: Bus,
      title: 'Student Safety Monitoring',
      description: 'Parents and students can track live bus location, view estimated arrival times, receive delay alerts, and get instant notifications for route changes.',
      color: 'from-primary/90 to-primary'
    },
    {
      icon: Truck,
      title: 'Fleet Management',
      description: 'Real-time tracking, route optimization, driver monitoring, fuel management, and performance analytics for businesses and logistics companies.',
      color: 'from-primary/80 to-primary'
    },
    {
      icon: Car,
      title: 'Personal Vehicle Tracking',
      description: 'Protect your vehicle with 24×7 tracking, geofencing alerts, movement notifications, and theft prevention features.',
      color: 'from-primary/70 to-primary'
    },
    {
      icon: Bell,
      title: 'Smart Alerts & Notifications',
      description: 'Get instant alerts for overspeeding, route deviations, unauthorized stops, maintenance reminders, and emergency situations.',
      color: 'from-primary/60 to-primary'
    },
    {
      icon: Cpu,
      title: 'Hardware Integration',
      description: 'Professional GPS device installation with SIM connectivity for accurate, continuous updates and tamper-proof mounting.',
      color: 'from-primary/50 to-primary'
    }
  ];

  return (
    <section id="services" className="py-20 bg-white dark:bg-dark relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/20 border border-primary/50 text-primary rounded-full text-sm font-bold animate-pulse-slow">
            Our Solutions
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-secondary dark:text-white mb-4">
            What We Offer
          </h2>
          <p className="text-xl text-gray-800 dark:text-gray-400 max-w-3xl mx-auto">
            Comprehensive tracking solutions tailored for educational institutions and businesses
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`bg-white dark:bg-secondary-light border-2 rounded-2xl p-8 transition-all duration-500 hover:-translate-y-4 group ${
                  service.featured
                    ? 'border-primary shadow-2xl shadow-primary/50 lg:col-span-3 lg:flex lg:items-center lg:gap-8'
                    : 'border-primary/20 hover:border-primary hover:shadow-xl hover:shadow-primary/30'
                }`}
              >
                <div className={service.featured ? 'lg:flex-shrink-0' : ''}>
                  <div className={`bg-gradient-to-br ${service.color} ${service.featured ? 'w-24 h-24' : 'w-16 h-16'} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-primary/50`}>
                    <Icon className={`${service.featured ? 'w-12 h-12' : 'w-8 h-8'} text-dark`} />
                  </div>
                </div>
                <div className={service.featured ? 'lg:flex-1' : ''}>
                  {service.featured && (
                    <div className="inline-block mb-2 px-3 py-1 bg-primary text-dark rounded-full text-xs font-bold">
                      MOST POPULAR
                    </div>
                  )}
                  <h3 className={`${service.featured ? 'text-2xl' : 'text-xl'} font-bold text-secondary dark:text-white mb-3 group-hover:text-primary transition-colors`}>
                    {service.title}
                  </h3>
                  <p className="text-gray-800 dark:text-gray-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-primary/20 to-primary/10 border-2 border-primary/30 rounded-3xl p-12 text-center hover:border-primary transition-all duration-500">
          <h3 className="text-3xl font-bold text-secondary dark:text-white mb-4">
            Specialized Solutions for Educational Institutions
          </h3>
          <p className="text-xl text-gray-800 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
            We understand the unique needs of colleges and schools. Our platform is designed specifically to ensure student safety, provide transparency to parents, and give administrators complete control.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="bg-primary text-dark px-8 py-4 rounded-lg hover:bg-primary-dark transition-all font-bold shadow-xl shadow-primary/50 hover:shadow-primary/70 hover:scale-105 duration-300">
              Request Demo for Your Institution
            </button>
            <button className="bg-transparent text-primary px-8 py-4 rounded-lg hover:bg-primary/10 transition-all border-2 border-primary font-bold hover:scale-105 duration-300">
              Download Brochure
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
