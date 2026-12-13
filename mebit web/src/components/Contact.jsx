import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter, CheckCircle, AlertCircle } from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';
import SectionHeader from './ui/SectionHeader';

const iconMap = { Github, Linkedin, Twitter, Mail };

function ContactInfoItem({ icon: Icon, label, value, href }) {
  const content = (
    <div className="flex items-start gap-4 group">
      <div className="w-11 h-11 rounded-xl bg-primary-500/15 border border-primary-500/25
                      flex items-center justify-center shrink-0 group-hover:bg-primary-500/25 transition-colors">
        <Icon size={18} className="text-primary-400" />
      </div>
      <div>
        <p className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">{label}</p>
        <p className="text-slate-200 font-medium">{value}</p>
      </div>
    </div>
  );
  return href ? <a href={href}>{content}</a> : <div>{content}</div>;
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // 'sending' | 'success' | 'error'
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = 'Name is required';
    if (!form.email.trim())   e.email   = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email address';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setStatus('sending');
    // Simulate async submission — replace with your backend / EmailJS / Formspree endpoint
    await new Promise(r => setTimeout(r, 1800));
    setStatus('success');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="section-padding bg-dark-800 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 blur-3xl rounded-full" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-cyan/5 blur-3xl rounded-full" />

      <div className="container-max relative z-10">
        <SectionHeader
          badge="Get In Touch"
          title="Contact"
          highlight="Me"
          subtitle="Have a project in mind or just want to say hi? My inbox is always open."
        />

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left – Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Contact details */}
            <div className="glass-card p-6 space-y-5">
              <ContactInfoItem icon={Mail} label="Email" value={personalInfo.email} href={`mailto:${personalInfo.email}`} />
              <ContactInfoItem icon={Phone} label="Phone" value={personalInfo.phone} href={`tel:${personalInfo.phone}`} />
              <ContactInfoItem icon={MapPin} label="Location" value={personalInfo.location} />
            </div>

            {/* Social links */}
            <div className="glass-card p-6">
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Follow Me</h4>
              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map(link => {
                  const Icon = iconMap[link.icon];
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl glass-card text-slate-400
                                 hover:text-primary-400 hover:border-primary-500/40 transition-all duration-200
                                 text-sm font-medium"
                    >
                      {Icon && <Icon size={16} />}
                      {link.name}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Availability */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-3 h-3 rounded-full bg-accent-emerald animate-pulse" />
                <span className="font-semibold text-white">Available for Work</span>
              </div>
              <p className="text-sm text-slate-400">
                I'm currently open to new freelance projects and full-time opportunities. 
                Response time is usually within 24 hours.
              </p>
            </div>
          </motion.div>

          {/* Right – Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-10 flex flex-col items-center text-center h-full justify-center gap-4"
              >
                <CheckCircle size={56} className="text-accent-emerald" />
                <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                <p className="text-slate-400 max-w-sm">
                  Thanks for reaching out, {form.name || 'friend'}! I'll get back to you within 24 hours.
                </p>
                <button onClick={() => setStatus(null)} className="btn-outline mt-2">
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="glass-card p-6 sm:p-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className={`w-full px-4 py-3 rounded-xl bg-dark-700 border text-slate-100 placeholder-slate-500
                                  focus:outline-none focus:ring-2 focus:ring-primary-500/40 transition-all text-sm
                                  ${errors.name ? 'border-rose-500/60' : 'border-dark-500/60 focus:border-primary-500/60'}`}
                    />
                    {errors.name && <p className="text-rose-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className={`w-full px-4 py-3 rounded-xl bg-dark-700 border text-slate-100 placeholder-slate-500
                                  focus:outline-none focus:ring-2 focus:ring-primary-500/40 transition-all text-sm
                                  ${errors.email ? 'border-rose-500/60' : 'border-dark-500/60 focus:border-primary-500/60'}`}
                    />
                    {errors.email && <p className="text-rose-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.email}</p>}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Project Collaboration / Job Opportunity / General Enquiry"
                    className={`w-full px-4 py-3 rounded-xl bg-dark-700 border text-slate-100 placeholder-slate-500
                                focus:outline-none focus:ring-2 focus:ring-primary-500/40 transition-all text-sm
                                ${errors.subject ? 'border-rose-500/60' : 'border-dark-500/60 focus:border-primary-500/60'}`}
                  />
                  {errors.subject && <p className="text-rose-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.subject}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Message *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={6}
                    placeholder="Tell me about your project, timeline, and budget..."
                    className={`w-full px-4 py-3 rounded-xl bg-dark-700 border text-slate-100 placeholder-slate-500
                                focus:outline-none focus:ring-2 focus:ring-primary-500/40 transition-all text-sm resize-none
                                ${errors.message ? 'border-rose-500/60' : 'border-dark-500/60 focus:border-primary-500/60'}`}
                  />
                  {errors.message && <p className="text-rose-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
