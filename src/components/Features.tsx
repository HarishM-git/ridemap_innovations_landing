import { MapPin, Zap, Smartphone, Cloud, Wifi, HeadphonesIcon } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: MapPin,
      title: 'Real-time GPS Tracking',
      description: 'Track vehicles with accurate live maps and location updates'
    },
    {
      icon: Zap,
      title: 'Instant Notifications',
      description: 'Get alerts on route changes, delays, and safety events'
    },
    {
      icon: Smartphone,
      title: 'Easy-to-use Dashboards',
      description: 'Intuitive mobile and web interfaces for effortless monitoring'
    },
    {
      icon: Cloud,
      title: 'Secure Cloud Storage',
      description: 'Your data is protected with enterprise-grade security'
    },
    {
      icon: Wifi,
      title: 'Works with All Vehicles',
      description: 'Compatible with cars, buses, trucks, and two-wheelers'
    },
    {
      icon: HeadphonesIcon,
      title: '24/7 Support',
      description: 'Affordable plans with round-the-clock customer assistance'
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-100 dark:bg-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-dark dark:text-white mb-4">
            Why Choose Inovations?
          </h2>
          <p className="text-xl text-secondary-light dark:text-gray-300 max-w-3xl mx-auto">
            Built with the latest technology to deliver the best tracking experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-dark rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur"></div>
                <div className="relative bg-white dark:bg-secondary border-2 border-gray-100 dark:border-secondary-light rounded-2xl p-8 hover:border-primary-dark transition-all">
                  <div className="bg-gradient-to-br from-primary to-primary-dark w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-secondary-light dark:text-gray-300">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-primary to-primary-dark rounded-3xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">
            Experience the Power of Smart Tracking
          </h3>
          <p className="text-xl text-white mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust Inovations for their tracking needs
          </p>
          <button className="bg-white text-primary px-8 py-4 rounded-lg hover:bg-gray-100 transition-all shadow-lg font-semibold">
            Start Your Free Trial
          </button>
        </div>
      </div>
    </section>
  );
}
