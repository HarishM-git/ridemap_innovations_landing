import { Check, Sparkles } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: 'Basic Plan',
      subtitle: 'For Individuals',
      price: '299',
      period: 'month',
      description: 'Perfect for personal vehicle tracking',
      features: [
        '1 Vehicle tracking',
        'Real-time GPS location',
        'Basic alerts & notifications',
        'Mobile app access',
        'Route history (30 days)',
        'Email support'
      ],
      highlighted: false,
      buttonText: 'Get Started',
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Institutional Plan',
      subtitle: 'For Schools & Colleges',
      price: '999',
      period: 'month',
      description: 'Ideal for educational institutions',
      features: [
        'Up to 10 vehicles',
        'Advanced GPS tracking',
        'Custom alerts & geofencing',
        'Mobile & web dashboard',
        'Unlimited route history',
        'Driver monitoring',
        'Parent app access',
        'Priority support',
        'Monthly reports'
      ],
      highlighted: true,
      buttonText: 'Most Popular',
      color: 'from-cyan-500 to-blue-600'
    },
    {
      name: 'Enterprise Plan',
      subtitle: 'For Large Fleets',
      price: 'Custom',
      period: 'pricing',
      description: 'Built for businesses & logistics',
      features: [
        'Unlimited vehicles',
        'Advanced fleet management',
        'Custom integrations',
        'API access',
        'Dedicated account manager',
        'Custom reporting & analytics',
        'White-label options',
        '24/7 phone support',
        'SLA guarantee'
      ],
      highlighted: false,
      buttonText: 'Contact Sales',
      color: 'from-blue-600 to-blue-700'
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-gray-100 dark:bg-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-dark dark:text-white mb-4">
            Flexible Plans for Every Need
          </h2>
          <p className="text-xl text-secondary-light dark:text-gray-300 max-w-3xl mx-auto">
            Choose the perfect plan for your tracking requirements
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-3xl p-8 transition-all ${
                  plan.highlighted
                    ? 'bg-gradient-to-br from-primary to-primary-dark text-dark shadow-2xl scale-105 md:scale-110 z-10'
                    : 'bg-white dark:bg-secondary dark:border-secondary-light border-2 border-gray-100 hover:border-primary-dark hover:shadow-xl'
                }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1 shadow-lg">
                    <Sparkles className="w-4 h-4" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className={`text-2xl font-bold mb-1 ${plan.highlighted ? 'text-dark' : 'text-gray-900 dark:text-white'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm ${plan.highlighted ? 'text-dark' : 'text-gray-600 dark:text-gray-300'}`}>
                  {plan.subtitle}
                </p>
              </div>

                <div className="text-center mb-6">
                <div className="flex items-start justify-center gap-1">
                  <span className={`text-3xl font-bold ${plan.highlighted ? 'text-dark' : 'text-gray-900'}`}>
                    ₹
                  </span>
                  <span className={`text-5xl font-bold ${plan.highlighted ? 'text-dark' : 'text-gray-900'}`}>
                    {plan.price}
                  </span>
                </div>
                <p className={`text-sm mt-2 ${plan.highlighted ? 'text-dark' : 'text-gray-600 dark:text-gray-300'}`}>
                  per {plan.period}
                </p>
              </div>

              <p className={`text-center mb-6 ${plan.highlighted ? 'text-dark' : 'text-gray-600 dark:text-gray-300'}`}>
                {plan.description}
              </p>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                    <div className={`rounded-full p-1 flex-shrink-0 ${
                      plan.highlighted ? 'bg-dark bg-opacity-20' : 'bg-blue-100 dark:bg-secondary'
                    }`}>
                      <Check className={`w-4 h-4 ${plan.highlighted ? 'text-white' : 'text-blue-600 dark:text-white'}`} />
                    </div>
                    <span className={`text-sm ${plan.highlighted ? 'text-dark' : 'text-gray-700 dark:text-gray-300'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-xl font-semibold transition-all ${
                  plan.highlighted
                    ? 'bg-dark text-primary hover:bg-gray-800'
                    : 'bg-gradient-to-r from-primary to-primary-dark text-dark hover:from-primary-dark hover:to-primary shadow-lg'
                }`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            All plans include GPS hardware installation and SIM connectivity
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Prices are in Indian Rupees (INR) • No hidden fees • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
