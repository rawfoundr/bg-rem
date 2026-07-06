import React, { useEffect } from 'react';
import { Shield, Eye, Lock, RefreshCw, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export const PrivacyPolicy: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const companyName = import.meta.env.VITE_COMPANY_NAME || 'BG Rem Solutions';
  const supportEmail = import.meta.env.VITE_SUPPORT_EMAIL || 'contact@bgrem.ai';
  const supportPhone = import.meta.env.VITE_SUPPORT_PHONE || '+91 99000 12345';
  const supportAddress = import.meta.env.VITE_SUPPORT_ADDRESS || 'Bangalore, India';

  return (
    <div className="min-h-screen bg-black text-white/90 py-24 px-6 relative overflow-hidden font-sans">
      {/* Decorative soft glowing backdrops */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 w-[350px] h-[350px] bg-white/[0.01] blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-y-1/2 w-[400px] h-[400px] bg-white/[0.01] blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Navigation Breadcrumb */}
        <div className="mb-10 flex items-center gap-2 text-xs text-white/40">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <span className="text-white/80">Privacy Policy</span>
        </div>

        {/* Header Section */}
        <div className="text-left mb-12 border-b border-white/10 pb-8">
          <div className="inline-flex items-center gap-2 bg-white/[0.03] border border-white/10 px-3.5 py-1.5 rounded-full text-white/70 text-xs font-semibold mb-4 uppercase tracking-wider">
            <Shield className="w-3.5 h-3.5" />
            Compliance & Privacy
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Privacy Policy
          </h1>
          <p className="text-sm text-white/40">
            Last Updated: July 6, 2026
          </p>
        </div>

        {/* Content Card */}
        <div className="liquid-glass border border-white/5 rounded-3xl p-8 md:p-10 space-y-8 bg-black/40 backdrop-blur-xl">
          {/* Introduction */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Eye className="w-5 h-5 text-white/60" />
              1. Introduction
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              At <strong>{companyName}</strong> ("we," "us," or "our"), privacy is a core tenet of our design philosophy. We operate <strong>BG Rem</strong> (the "Service") to provide client-side AI image segmentation and background removal. 
            </p>
            <p className="text-sm text-white/50 leading-relaxed">
              This Privacy Policy details how we collect, use, store, and protect your personal information when you visit or interact with our website. Please review it carefully to understand our commitment to your personal privacy.
            </p>
          </section>

          {/* Information We Collect */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-white/60" />
              2. Information We Collect
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              Depending on how you use our Service, we may collect or process the following details:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-white/50 leading-relaxed">
              <li>
                <strong>Transaction & Payment Information:</strong> When you purchase the Pro plan, payments are processed securely via our payment gateway partner, <strong>Razorpay</strong>. We collect necessary details to verify payment status, which may include your name, email address, contact number, and payment reference ID. We do not store credit/debit card numbers or net-banking credentials on our servers.
              </li>
              <li>
                <strong>Customer Support Data:</strong> If you contact us via email, phone, or standard forms, we store your email address, message logs, and phone number to resolve your requests.
              </li>
              <li>
                <strong>Usage & Device Metrics:</strong> Non-personally identifiable logs including browser type, operating system version, referring pages, and interaction analytics to improve application performance.
              </li>
            </ul>
          </section>

          {/* Processing and Storage of Images */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Lock className="w-5 h-5 text-white/60" />
              3. Processing and Storage of Uploaded Images
            </h2>
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 text-sm text-white/60 space-y-3 leading-relaxed">
              <p className="font-semibold text-white">Your Image Security is Guaranteed:</p>
              <p>
                Our service is designed as a **100% Client-Side Privacy** platform by default. When processing files locally:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Your uploaded images and their resulting cutouts are processed directly in your browser using client-side WebAssembly models.</li>
                <li>They are stored locally in your browser's secure **IndexedDB** database, meaning they never touch our servers.</li>
                <li>If you trigger remote API webhooks for higher-fidelity background segments, the images are transferred securely, processed in real-time, returned directly, and discarded. We do not store or use your images for AI training.</li>
              </ul>
            </div>
          </section>

          {/* Third-Party Service Providers */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-white/60" />
              4. Third-Party Service Providers
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              We share data with trusted third parties only to facilitate transaction payments and deliver services:
            </p>
            <div className="border border-white/5 rounded-2xl p-5 space-y-3">
              <p className="text-xs font-bold text-white/80 uppercase tracking-widest">Payment Gateway Integrations</p>
              <p className="text-sm text-white/50 leading-relaxed">
                Our payment checkout operates through <strong>Razorpay</strong>. Your billing details are collected directly by Razorpay in compliance with Payment Card Industry Data Security Standards (PCI-DSS). We advise reviewing Razorpay's personal privacy terms on their checkout screens and official website.
              </p>
            </div>
          </section>

          {/* Data Security */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Lock className="w-5 h-5 text-white/60" />
              5. Data Protection & Security
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              We employ strict industry-standard administrative, physical, and electronic security safeguards (such as HTTPS encryption and secure browser storage) to prevent unauthorized access, manipulation, alteration, or disclosure of customer billing logs and emails.
            </p>
          </section>

          {/* Cookies */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-white/60" />
              6. Cookies
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              We utilize minimal session cookies and local storage tokens to preserve your interface configurations, premium plan verification state, and session settings. You can manage or disable cookies directly inside your browser settings, though doing so might affect certain subscription verification features.
            </p>
          </section>

          {/* Contact Details */}
          <section className="space-y-4 border-t border-white/10 pt-8">
            <h2 className="text-lg font-bold text-white">7. Contact Information</h2>
            <p className="text-sm text-white/50 leading-relaxed">
              For any questions regarding this Privacy Policy or data requests, please reach out to us at:
            </p>
            <div className="grid md:grid-cols-2 gap-4 text-xs text-white/65 mt-2 bg-white/[0.01] border border-white/5 rounded-2xl p-6">
              <div>
                <p className="font-semibold text-white/90">Support Channels:</p>
                <p className="mt-1.5">Email: <a href={`mailto:${supportEmail}`} className="text-white hover:underline">{supportEmail}</a></p>
                {supportPhone && <p className="mt-1">Phone: {supportPhone}</p>}
              </div>
              <div>
                <p className="font-semibold text-white/90">Merchant Address:</p>
                <p className="mt-1.5 leading-relaxed">{supportAddress}</p>
              </div>
            </div>
          </section>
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
