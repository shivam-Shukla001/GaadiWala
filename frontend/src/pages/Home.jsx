import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Zap, Star, Car, Users, HeartPulse, Package, Key } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const services = [
    {
      title: 'Ride',
      desc: 'Book a premium cab for your daily commute.',
      icon: <Car size={32} />,
      link: '/search',
      color: 'bg-blue-50 text-blue-600',
      borderColor: 'border-blue-100 hover:border-blue-300'
    },
    {
      title: 'Group Travel',
      desc: 'Mass booking for events and tours.',
      icon: <Users size={32} />,
      link: '/mass-booking',
      color: 'bg-indigo-50 text-indigo-600',
      borderColor: 'border-indigo-100 hover:border-indigo-300'
    },
    {
      title: 'Ambulance',
      desc: '24/7 fast emergency transport service.',
      icon: <HeartPulse size={32} />,
      link: '/ambulance',
      color: 'bg-red-50 text-red-600',
      borderColor: 'border-red-100 hover:border-red-300'
    },
    {
      title: 'Goods',
      desc: 'Reliable logistics and cargo moving.',
      icon: <Package size={32} />,
      link: '/search?category=goods',
      color: 'bg-amber-50 text-amber-600',
      borderColor: 'border-amber-100 hover:border-amber-300'
    },
    {
      title: 'Rental',
      desc: 'Self-drive cars for your weekend getaways.',
      icon: <Key size={32} />,
      link: '/search?category=rental',
      color: 'bg-emerald-50 text-emerald-600',
      borderColor: 'border-emerald-100 hover:border-emerald-300'
    }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-zinc-900 text-white pb-20 pt-32 lg:pb-32 lg:pt-48">
        {/* Background gradient effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-[1000px] h-[1000px] rounded-full bg-zinc-800/50 blur-3xl opacity-50 mix-blend-screen pointer-events-none"></div>
          <div className="absolute -bottom-1/2 -left-1/4 w-[800px] h-[800px] rounded-full bg-zinc-800/30 blur-3xl opacity-50 mix-blend-screen pointer-events-none"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight">
              One app for all your <span className="text-zinc-400">mobility</span> needs.
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              From everyday rides and emergency ambulances to logistics and mass travel, GaadiWala is your ultimate transportation partner.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Section (Cards floating over hero) */}
      <section className="relative -mt-16 z-20 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link to={service.link} className={`block h-full bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border transition-all duration-300 hover:-translate-y-2 ${service.borderColor}`}>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${service.color}`}>
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900 mb-2">{service.title}</h3>
                  <p className="text-zinc-500 text-sm">{service.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">Why choose GaadiWala</h2>
            <p className="text-zinc-500 max-w-2xl mx-auto">Experience a seamless, secure, and premium vehicle booking platform designed for your convenience.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {/* Feature 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-zinc-50 flex items-center justify-center mb-6 text-zinc-900 shadow-sm border border-zinc-100">
                <ShieldCheck size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 mb-3">Verified Partners</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                Every vehicle and driver undergoes a stringent verification process to ensure authenticity and peace of mind.
              </p>
            </div>
            
            {/* Feature 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-zinc-50 flex items-center justify-center mb-6 text-zinc-900 shadow-sm border border-zinc-100">
                <Zap size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 mb-3">Instant Booking</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                Connect directly with nearest drivers and ambulances instantly through our smart routing system.
              </p>
            </div>
            
            {/* Feature 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-zinc-50 flex items-center justify-center mb-6 text-zinc-900 shadow-sm border border-zinc-100">
                <Star size={32} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 mb-3">Premium Support</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                Our dedicated concierge team is available around the clock to assist you with your journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-zinc-50 py-24 border-y border-zinc-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-zinc-900 mb-6">Ready for your next journey?</h2>
          <p className="text-lg text-zinc-500 mb-10">Join thousands of satisfied users who trust GaadiWala.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/register" 
              className="inline-flex items-center justify-center px-8 py-4 bg-zinc-900 text-white rounded-full font-semibold hover:bg-zinc-800 transition-colors shadow-lg shadow-zinc-200"
            >
              Create an Account
            </Link>
            <Link 
              to="/vehicles/new" 
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-zinc-900 border border-zinc-200 rounded-full font-semibold hover:bg-zinc-50 transition-colors shadow-sm"
            >
              Become a Partner
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
