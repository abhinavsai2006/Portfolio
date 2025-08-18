'use client';
import { useState, useRef } from 'react';
import emailjs from 'emailjs-com';
import { motion, useScroll, useTransform } from 'framer-motion';
import Magnetic from '../ui/Magnetic';
import SectionIcon from '../ui/SectionIcon';
import ThreeDText from '../ui/ThreeDText';

// Social media contact info
const contactMethods = [
  {
    icon: 'email',
    title: 'Email',
    value: 'abhinavsaimadapati@gmail.com',
    link: 'mailto:abhinavsaimadapati@gmail.com',
    color: 'from-primary-500 to-indigo-600'
  },
  {
    icon: 'github',
    title: 'GitHub',
    value: 'abhinavsai2006',
    link: 'https://github.com/abhinavsai2006',
    color: 'from-gray-800 to-gray-600'
  },
  {
    icon: 'linkedin',
    title: 'LinkedIn',
    value: 'madapati-abhinav-sai',
    link: 'https://linkedin.com/in/madapati-abhinav-sai',
    color: 'from-secondary-500 to-emerald-600'
  },
];

const Contact = () => {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  
  // Form field focus states
  const [focusedField, setFocusedField] = useState<string | null>(null);
  
  // Reference for parallax effect
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    
    emailjs.sendForm(
      'demo_service_id',        // Replace with your EmailJS Service ID
      'demo_template_id',       // Replace with your EmailJS Template ID
      e.target as HTMLFormElement,
      'demo_user_id'            // Replace with your EmailJS User ID
    )
    .then(() => {
      setStatus("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
      setSending(false);
      
      // Clear success message after 5 seconds
      setTimeout(() => setStatus(""), 5000);
    })
    .catch(() => {
      setStatus("Failed to send message. Please try again.");
      setSending(false);
    });
  };

  return (
    <section ref={sectionRef} className="relative py-20 px-6 overflow-hidden">
      {/* Background elements */}
      <motion.div 
        className="absolute -z-10 top-20 left-10 w-72 h-72 bg-primary-500/10 rounded-full filter blur-3xl"
        style={{ y: y1 }}
      />
      <motion.div 
        className="absolute -z-10 bottom-20 right-10 w-96 h-96 bg-accent-500/10 rounded-full filter blur-3xl"
        style={{ y: y2 }}
      />
      
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.22 }}
            className="mb-4"
          >
            <Magnetic>
              <span className="px-4 py-1 border border-primary-500/30 rounded-full text-sm font-medium text-primary-500 dark:text-primary-300 backdrop-blur-sm">
                Let&rsquo;s Connect
              </span>
            </Magnetic>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.22, delay: 0.04 }}
          >
            <ThreeDText 
              text="Get In Touch" 
              className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text animate mb-4" 
            />
          </motion.div>
          
          <motion.p
            className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300 text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.22, delay: 0.06 }}
          >
            Have a project in mind or want to collaborate? I&rsquo;d love to hear from you.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact options */}
          <motion.div 
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.28 }}
          >
            {contactMethods.map((method, index) => (
              <motion.a
                key={method.title}
                href={method.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.22, delay: 0.04 + (index * 0.03) }}
              >
                <Magnetic>
                  <div className="glass-card p-6 rounded-xl hover-lift hover-glow">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${method.color} flex items-center justify-center text-white text-xl`}>
                        <SectionIcon name={method.icon} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">{method.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400">{method.value}</p>
                      </div>
                    </div>
                  </div>
                </Magnetic>
              </motion.a>
            ))}
            
            {/* Additional contact info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.22, delay: 0.1 }}
              className="glass-card p-6 rounded-xl mt-8"
            >
              <h3 className="text-lg font-bold mb-2 gradient-text">Available For</h3>
              <div className="flex flex-wrap gap-2">
                {['Freelance', 'Full-time', 'Collaboration', 'Consultation'].map((item) => (
                  <span 
                    key={item}
                    className="px-3 py-1 text-sm bg-white/10 dark:bg-black/10 rounded-full border border-white/20 dark:border-white/5"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact form with enhanced effects */}
          <motion.div 
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.28 }}
          >
            <form
              onSubmit={sendEmail}
              className="glass-card p-8 rounded-2xl relative overflow-hidden"
            >
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-accent-500/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>
              
              <div className="relative z-10 space-y-6">
                {/* Name input */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.22, delay: 0.02 }}
                  className="relative"
                >
                  <input 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    required 
                    className={`w-full p-4 rounded-lg bg-white/20 dark:bg-black/20 border ${
                      focusedField === "name" 
                        ? "border-primary-500" 
                        : "border-white/20 dark:border-white/10"
                    } focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all duration-300`} 
                  />
                  {focusedField === "name" && (
                    <motion.div 
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500"
                      layoutId="inputHighlight"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.13 }}
                    />
                  )}
                </motion.div>
                
                {/* Email input */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.22, delay: 0.04 }}
                  className="relative"
                >
                  <input 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    type="email" 
                    placeholder="Your email"
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    required 
                    className={`w-full p-4 rounded-lg bg-white/20 dark:bg-black/20 border ${
                      focusedField === "email" 
                        ? "border-primary-500" 
                        : "border-white/20 dark:border-white/10"
                    } focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all duration-300`} 
                  />
                  {focusedField === "email" && (
                    <motion.div 
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500"
                      layoutId="inputHighlight"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.13 }}
                    />
                  )}
                </motion.div>
                
                {/* Message textarea */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.22, delay: 0.06 }}
                  className="relative"
                >
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message"
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    required 
                    className={`w-full p-4 rounded-lg bg-white/20 dark:bg-black/20 border ${
                      focusedField === "message" 
                        ? "border-primary-500" 
                        : "border-white/20 dark:border-white/10"
                    } focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all duration-300 h-40`}
                  />
                  {focusedField === "message" && (
                    <motion.div 
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500"
                      layoutId="inputHighlight"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.13 }}
                    />
                  )}
                </motion.div>
                
                {/* Submit button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.22, delay: 0.08 }}
                >
                  <Magnetic>
                    <button 
                      type="submit"
                      disabled={sending}
                      className="w-full bg-gradient-to-r from-primary-500 via-primary-600 to-accent-600 text-white py-4 px-6 rounded-lg font-bold shadow-lg hover-lift hover-glow transition-all duration-300 relative overflow-hidden gradient-border"
                    >
                      {sending ? (
                        <span className="flex items-center justify-center gap-2">
                          <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                          Sending...
                        </span>
                      ) : (
                        "Send Message"
                      )}
                      
                      {/* Hover effect */}
                      <div className="absolute inset-0 bg-white opacity-0 hover:opacity-10 transition-opacity duration-300"></div>
                    </button>
                  </Magnetic>
                </motion.div>
                
                {/* Status message */}
                {status && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`text-center py-2 px-4 rounded-lg ${
                      status.includes("success") 
                        ? "bg-green-500/10 text-green-500" 
                        : "bg-red-500/10 text-red-500"
                    }`}
                  >
                    {status}
                  </motion.div>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
