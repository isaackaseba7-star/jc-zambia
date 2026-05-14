import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  PhoneCall, 
  MapPin, 
  Clock, 
  Wrench, 
  Droplet, 
  ShieldCheck, 
  ThumbsUp, 
  Menu, 
  X, 
  ChevronRight,
  MessageCircle,
  Truck,
  CheckCircle2,
  Star,
  Activity,
  ShowerHead,
  Wrench as WrenchIcon,
  Send,
  Calendar,
  ArrowRight
} from 'lucide-react';
import ChatWidget from './components/ChatWidget';

const phoneNumber = "097 5490261";
const whatsappNumber = "260975490261";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg py-2' : 'bg-white/95 py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-brand-blue p-2 rounded-lg">
              <Wrench className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-display font-bold text-xl text-brand-blue leading-tight">JC Zambia</h1>
              <p className="text-xs text-brand-orange font-semibold tracking-wider">MOBILE PLUMBING SERVICES</p>
            </div>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-gray-700 hover:text-brand-orange font-medium transition-colors">About</a>
            <a href="#services" className="text-gray-700 hover:text-brand-orange font-medium transition-colors">Services</a>
            <a href="#reviews" className="text-gray-700 hover:text-brand-orange font-medium transition-colors">Reviews</a>
            <a href="tel:0975490261" className="flex items-center gap-2 bg-brand-orange hover:bg-brand-orange-hover text-white px-6 py-2.5 rounded-full font-bold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              <PhoneCall className="w-4 h-4" />
              {phoneNumber}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 p-2">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100"
        >
          <div className="px-4 py-6 flex flex-col gap-4">
            <a href="#about" onClick={() => setIsOpen(false)} className="text-gray-800 font-medium text-lg">About Us</a>
            <a href="#services" onClick={() => setIsOpen(false)} className="text-gray-800 font-medium text-lg">Our Services</a>
            <a href="#reviews" onClick={() => setIsOpen(false)} className="text-gray-800 font-medium text-lg">Reviews</a>
            <a href="tel:0975490261" className="flex items-center justify-center gap-2 bg-brand-orange text-white px-6 py-3 rounded-full font-bold mt-2">
              <PhoneCall className="w-5 h-5" />
              Call Now
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-brand-blue">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gray-900/70 z-10" />
        <img 
          src="https://i.ibb.co/PvP3YYCQ/pexels-sonny-29248902.jpg" 
          alt="Broken leaking pipe" 
          className="w-full h-full object-cover object-center"
        />
      </div>
      
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 md:mt-20">
        <div className="max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-orange/20 text-brand-orange border border-brand-orange/30 mb-6 backdrop-blur-sm"
          >
            <Clock className="w-4 h-4" />
            <span className="font-semibold text-sm">Open 24 Hours in Lusaka</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold text-white leading-tight mb-6"
          >
            Fast & Reliable <span className="text-brand-orange">Plumbing Services</span> in Lusaka
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-gray-200 mb-8 max-w-xl leading-relaxed"
          >
            24/7 Emergency Plumbing – We Fix It Right the First Time. From simple leaks to complex installations, our expert team is ready to help.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href="tel:0975490261" className="inline-flex items-center justify-center gap-2 bg-brand-orange hover:bg-brand-orange-hover text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-orange-500/25">
              <PhoneCall className="w-5 h-5" />
              Call Now
            </a>
            <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-brand-blue px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg">
              <MessageCircle className="w-5 h-5 text-green-500" />
              Request Service
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
    { icon: Clock, text: "24/7 Emergency" },
    { icon: Truck, text: "Fast Response" },
    { icon: ShieldCheck, text: "Trusted Local" },
    { icon: ThumbsUp, text: "Affordable Pricing" },
  ];

  return (
    <div className="bg-white border-b border-gray-100 shadow-sm relative z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8">
          {items.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center justify-center text-center gap-3 p-4 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <div className="bg-blue-50 text-brand-blue p-3 rounded-full">
                <item.icon className="w-6 h-6" />
              </div>
              <span className="font-semibold text-gray-800">{item.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl relative">
              <img 
                src="https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&q=80&w=1200" 
                alt="Plumbing work in progress" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/80 to-transparent" />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-brand-orange text-white p-8 rounded-2xl shadow-xl hidden md:block">
              <div className="text-4xl font-bold mb-1">5.0<Star className="inline w-6 h-6 ml-1 fill-current" /></div>
              <div className="font-medium text-orange-100">Customer Satisfaction</div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="text-brand-orange font-bold tracking-wider uppercase mb-2">About Us</h4>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-blue mb-6">
              Lusaka's Most Trusted Plumbing Team
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At JC Zambia Mobile Plumbing Services, we pride ourselves on delivering top-tier plumbing solutions to homes and businesses across Lusaka. With a dedicated team of skilled professionals, we handle everything from minor repairs to major installations with precision and care.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We understand that plumbing emergencies don't wait for business hours. That's why we operate 24/7, guaranteeing a rapid medical-level response to protect your property from water damage.
            </p>
            
            <ul className="space-y-4 mb-8">
              {[
                "Available 24 hours a day, 7 days a week",
                "Fully equipped mobile units for fast fixes",
                "Transparent, upfront pricing with no hidden fees",
                "Highly experienced and courteous technicians"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-800 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            
            <a href="tel:0975490261" className="inline-flex items-center gap-2 bg-brand-blue hover:bg-brand-blue-light text-white px-6 py-3 rounded-full font-bold transition-colors">
              Speak to a Plumber Now
              <ChevronRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    { icon: Activity, title: "Emergency Plumbing", desc: "Rapid response to burst pipes, severe leaks, and flooding emergencies. We arrive fast." },
    { icon: Droplet, title: "Leak Detection", desc: "Advanced tools to locate and fix hidden water leaks before they cause major property damage." },
    { icon: ShowerHead, title: "Bathroom & Toilet", desc: "Repairs and new installations for showers, bathtubs, sinks, and clogged toilets." },
    { icon: Activity, title: "Drain Cleaning", desc: "Professional clearing of stubborn blockages in sinks, showers, and main sewer lines." },
    { icon: WrenchIcon, title: "Pipe Repairs", desc: "Durable repairs and full replacements for old, corroded, or damaged piping systems." },
    { icon: Droplet, title: "Water Systems", desc: "Installation and maintenance of geysers, water tanks, and booster pumps." },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h4 className="text-brand-orange font-bold tracking-wider uppercase mb-2">Our Services</h4>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-blue mb-6">
            Comprehensive Plumbing Solutions
          </h2>
          <p className="text-lg text-gray-600">
            No job is too big or too small. From routine maintenance to complex installations, our experts are equipped to handle it all.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:bg-white hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 text-brand-blue group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300">
                <service.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { num: "01", title: "Call or Request", desc: "Contact us via phone or WhatsApp 24/7 with your plumbing issue." },
    { num: "02", title: "Fast Arrival", desc: "Our skilled technician is dispatched immediately to your Lusaka location." },
    { num: "03", title: "Problem Fixed", desc: "We diagnose and repair the issue efficiently, leaving your space clean." },
  ];

  return (
    <section className="py-20 bg-brand-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">How It Works</h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">Getting your plumbing problems fixed is simple and hassle-free.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-[40px] left-[15%] right-[15%] h-[2px] bg-white/20" />
          
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 bg-brand-orange rounded-full flex items-center justify-center text-3xl font-display font-bold shadow-lg shadow-orange-500/20 mb-6 border-4 border-brand-blue">
                {step.num}
              </div>
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-blue-100 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BeforeAfterGallery() {
  const projects = [
    {
      title: "Under-Sink Pipe Burst",
      desc: "Emergency repair of a severe burst pipe under the sink, causing extensive flooding.",
      beforeImg: "https://i.ibb.co/DDWTrkr1/pexels-kindelmedia-8488035.jpg",
      afterImg: "https://i.ibb.co/Lzj360Vv/pexels-dxaxoxfz-12142829.jpg"
    },
    {
      title: "Toilet & Bathroom Fixing",
      desc: "Replaced an outdated, leaking toilet system with modern, efficient fixtures.",
      beforeImg: "https://i.ibb.co/twtNBw1p/anna-elgebrant-rekstad-DO0-IWh0v-Ezk-unsplash.jpg",
      afterImg: "https://i.ibb.co/yBW7XGwv/alex-tyson-Gw4-Jwhv-pf-I-unsplash.jpg"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h4 className="text-brand-orange font-bold tracking-wider uppercase mb-2">Our Work Results</h4>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-blue mb-6">
            Before & After Transformations
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See the difference our professional plumbing services make. We turn disasters into perfectly functioning systems.
          </p>
        </div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 rounded-3xl p-6 md:p-8 flex flex-col xl:flex-row items-center gap-8 shadow-sm border border-gray-100"
            >
              <div className="xl:w-1/3 text-center xl:text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{project.title}</h3>
                <p className="text-gray-600 leading-relaxed max-w-md mx-auto xl:mx-0">
                  {project.desc}
                </p>
              </div>
              
              <div className="xl:w-2/3 flex flex-col md:flex-row items-center justify-center gap-4 w-full">
                <div className="relative w-full md:w-1/2 aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border-2 border-red-500/20 group">
                  <img src={project.beforeImg} alt={`Before ${project.title}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-1.5 font-bold text-sm rounded-full shadow-md backdrop-blur-sm tracking-wider">
                    BEFORE
                  </div>
                  <div className="absolute inset-0 bg-red-900/10 pointer-events-none"></div>
                </div>
                
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-white shadow-xl z-10 -my-6 md:my-0 md:-mx-8 shrink-0 border-2 border-gray-100 hidden md:flex">
                  <ArrowRight className="w-6 h-6 text-gray-400" />
                </div>
                
                <div className="md:hidden flex items-center justify-center p-2 mb-2">
                   <ArrowRight className="w-6 h-6 text-gray-400 rotate-90" />
                </div>

                <div className="relative w-full md:w-1/2 aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border-2 border-green-500/20 group">
                  <img src={project.afterImg} alt={`After ${project.title}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-1.5 font-bold text-sm rounded-full shadow-md backdrop-blur-sm tracking-wider">
                    AFTER
                  </div>
                  <div className="absolute inset-0 bg-green-900/10 pointer-events-none"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    { name: "Joshua Chenda", text: "Great service, very fast and professional! Came to fix a burst pipe in the middle of the night. Highly recommended.", stars: 5 },
    { name: "Sarah M.", text: "The team from JC Zambia fixed our geyser issue in under an hour. Fair pricing and excellent workmanship.", stars: 5 },
    { name: "David K.", text: "Reliable and honest plumbers. I've used them twice for different rental properties in Lusaka and they always deliver.", stars: 5 },
  ];

  return (
    <section id="reviews" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h4 className="text-brand-orange font-bold tracking-wider uppercase mb-2">Testimonials</h4>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-blue mb-6">
            What Our Clients Say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(review.stars)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-brand-orange text-brand-orange" />
                ))}
              </div>
              <p className="text-gray-600 italic mb-6 leading-relaxed">"{review.text}"</p>
              <h4 className="font-bold text-gray-900">– {review.name}</h4>
              
              <div className="absolute top-6 right-8 opacity-5">
                <MessageCircle className="w-16 h-16" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceArea() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-blue rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          <div className="p-12 md:p-16 flex-1 text-white flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Serving All of Lusaka</h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              We provide fast, reliable plumbing services to homes and businesses across Lusaka and surrounding areas. Our mobile units are fully stocked to solve your problems on the first visit.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-brand-blue-light/50 p-4 rounded-xl backdrop-blur-sm border border-white/10">
                <MapPin className="w-6 h-6 text-brand-orange shrink-0" />
                <span className="font-semibold">Lusaka, Zambia</span>
              </div>
              <div className="flex justify-between   bg-brand-blue-light/50 p-4 rounded-xl backdrop-blur-sm border border-white/10">
                 <div className="flex items-center gap-4">
                  <MapPin className="w-6 h-6 text-brand-orange shrink-0" />
                  <span className="font-semibold">Kabanana Road, Lusaka 00000</span>
                 </div>
                 <a href="https://maps.google.com/?q=M852+8V+Lusaka" target="_blank" rel="noreferrer" className="text-brand-orange hover:text-white underline font-semibold transition-colors">
                    Get Directions
                 </a>
              </div>
            </div>
          </div>
          <div className="md:w-[45%] h-64 md:h-min-[400px] md:h-auto bg-gray-200 relative">
             <iframe 
                src="https://maps.google.com/maps?q=Kabanana%20Road,%20Lusaka,%20Zambia&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '400px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Business Location"
                className="w-full h-full"
             ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

function BookingSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `*New Booking Request!*
    
*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Email:* ${formData.email || 'N/A'}
*Service:* ${formData.service}

*Message/Issue Details:*
${formData.message}
`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    }, 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="booking" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-0 bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          
          <div className="md:w-5/12 bg-brand-blue p-8 lg:p-12 text-white flex flex-col justify-center relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-10">
               <Calendar className="w-32 h-32" />
             </div>
             <h3 className="text-3xl font-display font-bold mb-4 relative z-10">Book a Service</h3>
             <p className="text-blue-100 mb-8 relative z-10 leading-relaxed font-medium">
               Need a plumber right away? Fill out the form with your details and the service you require. Our team will get back to you immediately.
             </p>
             <div className="space-y-6 relative z-10">
               <div className="flex items-center gap-4">
                 <div className="bg-brand-orange w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-lg shadow-brand-orange/30">
                   <PhoneCall className="w-5 h-5 text-white" />
                 </div>
                 <div>
                   <p className="text-sm text-blue-200">Emergency Line</p>
                   <p className="font-bold text-lg">{phoneNumber}</p>
                 </div>
               </div>
                <div className="flex items-center gap-4">
                 <div className="bg-brand-orange w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-lg shadow-brand-orange/30">
                   <Clock className="w-5 h-5 text-white" />
                 </div>
                 <div>
                   <p className="text-sm text-blue-200">Working Hours</p>
                   <p className="font-bold text-lg">24/7 Available</p>
                 </div>
               </div>
             </div>
          </div>

          <div className="md:w-7/12 p-8 lg:p-12">
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12"
              >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-500 mb-2 shadow-sm">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Request Sent Successfully!</h3>
                <p className="text-gray-600 max-w-md">Thank you for reaching out. A master plumber from our team will contact you shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-bold text-gray-700">Full Name *</label>
                    <input 
                      type="text" 
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all placeholder:text-gray-400 text-gray-900 bg-gray-50/50"
                      placeholder="e.g. John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-bold text-gray-700">Phone Number *</label>
                    <input 
                      type="tel" 
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all placeholder:text-gray-400 text-gray-900 bg-gray-50/50"
                      placeholder="e.g. 097 1234567"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-bold text-gray-700">Email Address (Optional)</label>
                    <input 
                      type="email" 
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all placeholder:text-gray-400 text-gray-900 bg-gray-50/50"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="service" className="text-sm font-bold text-gray-700">Service Required *</label>
                    <select 
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all text-gray-900 bg-gray-50/50 appearance-none"
                    >
                      <option value="" disabled>Select a service...</option>
                      <option value="Emergency Plumbing">Emergency Plumbing</option>
                      <option value="Pipe Repairs">Pipe Repairs & Installation</option>
                      <option value="Drain Cleaning">Drain Cleaning</option>
                      <option value="Leak Detection">Leak Detection</option>
                      <option value="Bathroom Repairs">Toilet & Bathroom Repairs</option>
                      <option value="Water System">Water System Installation</option>
                      <option value="Other">Other Issues</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-bold text-gray-700">Message / Issue Description *</label>
                  <textarea 
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all placeholder:text-gray-400 text-gray-900 resize-none bg-gray-50/50"
                    placeholder="Describe your plumbing problem..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-md hover:shadow-green-500/25 group"
                >
                  <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Book via WhatsApp
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-brand-orange relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80')] mix-blend-overlay opacity-10 bg-cover bg-center" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-8">
          Need a Plumber Now?<br/> Call Us 24/7!
        </h2>
        <p className="text-xl text-orange-100 mb-10 max-w-2xl mx-auto font-medium">
          Whether it's a massive leak or a clogged drain, we're ready to fix it fast. Quality workmanship guaranteed.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a href="tel:0975490261" className="inline-flex items-center justify-center gap-3 bg-white text-brand-blue px-8 py-5 rounded-full font-bold text-xl hover:bg-gray-50 transition-all shadow-xl hover:scale-105">
            <PhoneCall className="w-6 h-6 text-brand-orange" />
            {phoneNumber}
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-brand-orange p-1.5 rounded-md">
                <Wrench className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-display font-bold text-xl text-white leading-tight">JC Zambia</h1>
                <p className="text-[10px] text-brand-orange font-bold tracking-wider">MOBILE PLUMBING SERVICES</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6 max-w-sm leading-relaxed">
              Fast, reliable, and professional plumbing services across Lusaka. Available 24 hours a day for all your emergency needs.
            </p>
            <div className="flex gap-4">
              {/* Social placeholders */}
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-brand-orange transition-colors">
                <span className="sr-only">Facebook</span>
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.891h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-brand-orange transition-colors">
                <span className="sr-only">Instagram</span>
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 truncate">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="hover:text-brand-orange transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-brand-orange transition-colors">Our Services</a></li>
              <li><a href="#reviews" className="hover:text-brand-orange transition-colors">Testimonials</a></li>
              <li><a href="tel:0975490261" className="hover:text-brand-orange transition-colors">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="leading-snug">Kabanana Road,<br/>Lusaka 00000, Zambia</span>
              </li>
              <li className="flex items-center gap-3">
                <PhoneCall className="w-5 h-5 text-brand-orange shrink-0" />
                <a href="tel:0975490261" className="hover:text-brand-orange transition-colors">{phoneNumber}</a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-brand-orange shrink-0" />
                <span>Open 24 Hours, 7 Days</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-16 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} JC Zambia Mobile Plumbing Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a 
      href={`https://wa.me/${whatsappNumber}?text=Hi%2C%20I%20would%20like%20to%20make%20a%20booking%20inquiry.`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 left-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
      aria-label="Book on WhatsApp"
    >
        <span className="absolute left-full ml-4 bg-white text-gray-900 text-sm font-bold py-2 px-4 rounded-xl shadow-lg border border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Book via WhatsApp
        </span>
      <MessageCircle className="w-8 h-8" />
    </a>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Navbar />
      <Hero />
      <TrustBar />
      <About />
      <Services />
      <HowItWorks />
      <BeforeAfterGallery />
      <Testimonials />
      <ServiceArea />
      <BookingSection />
      <CTASection />
      <Footer />
      <FloatingWhatsApp />
      <ChatWidget />
    </div>
  );
}
