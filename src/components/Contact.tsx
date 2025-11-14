import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-gray-100 dark:bg-secondary relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/20 border border-primary/50 text-primary rounded-full text-sm font-bold">
            Contact Us
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-dark dark:text-white mb-4">
            Get in Touch with Inovations
          </h2>
          <p className="text-xl text-gray-800 dark:text-gray-400 max-w-3xl mx-auto">
            Have questions? We're here to help you get started
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <div className="bg-white dark:bg-secondary-light border-2 border-primary/30 rounded-3xl shadow-2xl p-8 hover:border-primary transition-all duration-500">
              <h3 className="text-2xl font-bold text-dark dark:text-white mb-6">Send us a message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-800 dark:text-gray-300 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-100 dark:bg-secondary border-2 border-primary/20 text-dark dark:text-white rounded-xl focus:border-primary focus:ring-0 transition-all hover:border-primary/40"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-800 dark:text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-100 dark:bg-secondary border-2 border-primary/20 text-dark dark:text-white rounded-xl focus:border-primary focus:ring-0 transition-all hover:border-primary/40"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-800 dark:text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-gray-100 dark:bg-secondary border-2 border-primary/20 text-dark dark:text-white rounded-xl focus:border-primary focus:ring-0 transition-all resize-none hover:border-primary/40"
                    placeholder="Tell us how we can help you..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-dark py-4 rounded-xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/50 hover:shadow-primary/70 font-bold flex items-center justify-center gap-2 hover:scale-105 duration-300"
                >
                  Send Message
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white dark:bg-secondary-light border-2 border-primary/20 rounded-2xl p-6 hover:border-primary hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:scale-105">
              <div className="flex items-start gap-4">
                <div className="bg-primary p-3 rounded-xl shadow-lg shadow-primary/50">
                  <Mail className="w-6 h-6 text-dark" />
                </div>
                <div>
                  <h4 className="font-bold text-dark dark:text-white mb-1">Email Us</h4>
                  <p className="text-gray-800 dark:text-gray-400 mb-2">For general inquiries</p>
                  <a href="mailto:jaijat07@gmail.com" className="text-primary hover:text-primary-dark font-semibold transition-colors">
                    jaijat07@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-secondary-light border-2 border-primary/20 rounded-2xl p-6 hover:border-primary hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:scale-105">
              <div className="flex items-start gap-4">
                <div className="bg-primary p-3 rounded-xl shadow-lg shadow-primary/50">
                  <Phone className="w-6 h-6 text-dark" />
                </div>
                <div>
                  <h4 className="font-bold text-dark dark:text-white mb-1">Call Us</h4>
                  <p className="text-gray-800 dark:text-gray-400 mb-2">Monday to Saturday, 9 AM - 6 PM</p>
                  <div className="space-y-1">
                    <a href="tel:+919600914308" className="block text-primary hover:text-primary-dark font-semibold transition-colors">
                      +91-9600914308
                    </a>
                    <a href="tel:04522489098" className="block text-primary hover:text-primary-dark font-semibold transition-colors">
                      0452-2489098
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-secondary-light border-2 border-primary/20 rounded-2xl p-6 hover:border-primary hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:scale-105">
              <div className="flex items-start gap-4">
                <div className="bg-primary p-3 rounded-xl shadow-lg shadow-primary/50">
                  <MapPin className="w-6 h-6 text-dark" />
                </div>
                <div>
                  <h4 className="font-bold text-dark dark:text-white mb-1">Visit Us</h4>
                  <p className="text-gray-800 dark:text-gray-400 mb-2">Our office location</p>
                  <p className="text-gray-800 dark:text-gray-300">
                    Plot No: A-45/2<br />
                    Madurai Automobile Co-operative Industrial Estate<br />
                    Kappalur, Madurai - 625008<br />
                    Tamil Nadu, India
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-secondary-light border-2 border-primary/20 rounded-2xl p-6 hover:border-primary hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:scale-105">
              <div className="flex items-start gap-4">
                <div className="bg-primary p-3 rounded-xl shadow-lg shadow-primary/50">
                  <Clock className="w-6 h-6 text-dark" />
                </div>
                <div>
                  <h4 className="font-bold text-dark dark:text-white mb-1">Support Hours</h4>
                  <p className="text-gray-800 dark:text-gray-400 mb-2">We're here to help</p>
                  <div className="text-gray-800 dark:text-gray-300">
                    <p>Monday - Friday: 9:00 AM - 7:00 PM</p>
                    <p>Saturday: 10:00 AM - 5:00 PM</p>
                    <p className="text-primary font-semibold mt-1">24/7 Emergency Support Available</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary to-primary-dark rounded-2xl p-6 text-dark shadow-2xl shadow-primary/50 hover:scale-105 transition-transform duration-300">
              <h4 className="font-bold text-xl mb-2">Need Immediate Assistance?</h4>
              <p className="opacity-90 mb-4">
                Our support team is ready to help you with any questions or concerns.
              </p>
              <button className="bg-dark text-primary px-6 py-3 rounded-lg hover:bg-secondary transition-all font-semibold">
                Start Live Chat
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 max-w-6xl mx-auto">
          <div className="bg-white dark:bg-secondary-light border-2 border-primary/30 rounded-3xl shadow-2xl overflow-hidden hover:border-primary transition-all duration-500">
            <div className="aspect-video bg-dark">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.9177!2d78.0833!3d9.9333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwNTYnMDAuMCJOIDc4wrAwNScwMC4wIkU!!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Inovations Office Location - Madurai"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
