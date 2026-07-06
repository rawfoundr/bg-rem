import React, { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ContactUs: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const companyName = import.meta.env.VITE_COMPANY_NAME || 'BG Rem Solutions';
  const supportEmail = import.meta.env.VITE_SUPPORT_EMAIL || 'contact@bgrem.ai';
  const supportPhone = import.meta.env.VITE_SUPPORT_PHONE || '+91 99000 12345';
  const supportAddress = import.meta.env.VITE_SUPPORT_ADDRESS || 'Bangalore, India';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate contact form submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-black text-white/90 py-24 px-6 relative overflow-hidden font-sans">
      {/* Decorative soft glowing backdrops */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 w-[350px] h-[350px] bg-white/[0.01] blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-y-1/2 w-[400px] h-[400px] bg-white/[0.01] blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Navigation Breadcrumb */}
        <div className="mb-10 flex items-center gap-2 text-xs text-white/40">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <span className="text-white/80">Contact Us</span>
        </div>

        {/* Header Section */}
        <div className="text-left mb-12 border-b border-white/10 pb-8">
          <div className="inline-flex items-center gap-2 bg-white/[0.03] border border-white/10 px-3.5 py-1.5 rounded-full text-white/70 text-xs font-semibold mb-4 uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5" />
            Get In Touch
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Contact Us
          </h1>
          <p className="text-sm text-white/40">
            Have questions or need billing assistance? We are here to support you.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8 items-start">
          {/* Contact Details Left Side (2 cols) */}
          <div className="md:col-span-2 space-y-6">
            <div className="liquid-glass border border-white/5 rounded-3xl p-6 md:p-8 space-y-6">
              <h2 className="text-lg font-bold text-white mb-2">Office & Contact Details</h2>
              <p className="text-xs text-white/40 leading-relaxed">
                Please contact <strong>{companyName}</strong> via any of the direct support channels below. We aim to respond within 24 to 48 working hours.
              </p>

              <hr className="border-white/10" />

              <ul className="space-y-5 text-sm">
                <li className="flex gap-4">
                  <div className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-white/70 flex-shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-white/40 block">Email Support</span>
                    <a href={`mailto:${supportEmail}`} className="text-white hover:underline text-xs sm:text-sm break-all">
                      {supportEmail}
                    </a>
                  </div>
                </li>

                {supportPhone && (
                  <li className="flex gap-4">
                    <div className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-white/70 flex-shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs text-white/40 block">Phone Support</span>
                      <span className="text-white text-xs sm:text-sm font-medium">
                        {supportPhone}
                      </span>
                    </div>
                  </li>
                )}

                <li className="flex gap-4">
                  <div className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-white/70 flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-white/40 block">Registered Address</span>
                    <span className="text-white/70 text-xs sm:text-sm leading-relaxed block mt-0.5">
                      {supportAddress}
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Turnaround Time Note */}
            <div className="liquid-glass border border-white/5 rounded-2xl p-5 flex items-start gap-3 bg-white/[0.01]">
              <Clock className="w-5 h-5 text-white/40 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Turnaround SLA</h4>
                <p className="text-[11px] text-white/45 mt-1 leading-relaxed">
                  Support hours are Monday to Friday, 9:00 AM to 6:00 PM IST. Non-billing inquiries sent over weekends will be answered on the next business day.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form Right Side (3 cols) */}
          <div className="md:col-span-3 liquid-glass border border-white/5 rounded-3xl p-8">
            <h3 className="text-lg font-bold text-white mb-6">Send an Inquiry Message</h3>

            {submitted ? (
              <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-8 text-center space-y-4 animate-pulse">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mx-auto text-white">
                  <Send className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-white">Message Sent Successfully!</h4>
                <p className="text-xs text-white/40 max-w-sm mx-auto">
                  Thank you for writing to us. Our customer success team will review your ticket and reply to your email address ({formData.email}) within 24-48 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest block" htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your Name"
                      className="w-full bg-white/[0.02] border border-white/10 focus:border-white/35 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none transition-all duration-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest block" htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full bg-white/[0.02] border border-white/10 focus:border-white/35 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none transition-all duration-200"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest block" htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Billing Inquiry, Feature request, general help, etc."
                    className="w-full bg-white/[0.02] border border-white/10 focus:border-white/35 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none transition-all duration-200"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest block" htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your issue or question in detail..."
                    className="w-full bg-white/[0.02] border border-white/10 focus:border-white/35 rounded-2xl px-4 py-3 text-xs text-white focus:outline-none transition-all duration-200 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-white hover:bg-white/95 text-black font-bold text-xs tracking-wider rounded-xl transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2 shadow-lg shadow-black/30"
                >
                  <Send className="w-3.5 h-3.5" />
                  Submit Inquiry Ticket
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Back Button Footer */}
        <div className="mt-12 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.05] text-white text-xs font-semibold px-6 py-3 rounded-full transition-all duration-200 active:scale-95 shadow-md hover:scale-[1.01]"
          >
            ← Back to Home Page
          </Link>
        </div>
      </div>
    </div>
  );
};
