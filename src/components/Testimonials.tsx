import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Dr. Priya Sharma',
      role: 'College Administrator',
      company: 'Sri Krishna Engineering College',
      content: 'Inovations made tracking our college buses easy and reliable! Parents are happier, students feel safer, and we have complete visibility into our fleet operations.',
      rating: 5,
      avatar: 'PS'
    },
    {
      name: 'Anita Desai',
      role: 'Parent',
      company: 'Mother of 2 students',
      content: 'The alerts and live map are super helpful. I feel safe knowing exactly where the bus is and when it will arrive. No more waiting in uncertainty!',
      rating: 5,
      avatar: 'AD'
    },
    {
      name: 'Rajesh Menon',
      role: 'Logistics Manager',
      company: 'Swift Transport Solutions',
      content: 'Our fleet efficiency improved by 30% with Inovations\' dashboard. The real-time tracking and route optimization features are game-changers for our business.',
      rating: 5,
      avatar: 'RM'
    },
    {
      name: 'Suresh Patel',
      role: 'Vehicle Owner',
      company: 'Personal User',
      content: 'I installed the GPS device in my car and now I have complete peace of mind. The geofencing alerts notify me instantly if my vehicle moves without authorization.',
      rating: 5,
      avatar: 'SP'
    }
  ];

  return (
  <section className="py-20 bg-white dark:bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-dark dark:text-white mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-secondary-light dark:text-gray-300 max-w-3xl mx-auto">
            Trusted by thousands across India for reliable GPS tracking
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white dark:bg-secondary-light rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <Quote className="w-8 h-8 text-primary mb-3" />

              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                {testimonial.content}
              </p>

              <div className="flex items-center gap-3 pt-4 border-t dark:border-gray-700">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center text-dark font-bold">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</div>
                  <div className="text-xs text-primary">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-white dark:bg-secondary-light rounded-full px-6 py-3 shadow-lg">
            <div className="flex -space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-full border-2 border-white dark:border-secondary-light"></div>
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-full border-2 border-white dark:border-secondary-light"></div>
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-full border-2 border-white dark:border-secondary-light"></div>
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-full border-2 border-white dark:border-secondary-light flex items-center justify-center text-dark text-xs font-bold">
                +500
              </div>
            </div>
            <span className="text-gray-700 dark:text-white font-semibold ml-2">Trusted by 500+ clients across India</span>
          </div>
        </div>
      </div>
    </section>
  );
}
