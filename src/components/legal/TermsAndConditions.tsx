import React, { useEffect } from 'react';
import { FileText, BookOpen, AlertTriangle, ShieldCheck, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';

export const TermsAndConditions: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const companyName = import.meta.env.VITE_COMPANY_NAME || 'BG Rem Solutions';
  const supportEmail = import.meta.env.VITE_SUPPORT_EMAIL || 'contact@bgrem.ai';
  const supportPhone = import.meta.env.VITE_SUPPORT_PHONE || '+91 99000 12345';
  const supportAddress = import.meta.env.VITE_SUPPORT_ADDRESS || 'Bangalore, India';
  const governingLaw = import.meta.env.VITE_GOVERNING_LAW || 'India';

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
          <span className="text-white/80">Terms & Conditions</span>
        </div>

        {/* Header Section */}
        <div className="text-left mb-12 border-b border-white/10 pb-8">
          <div className="inline-flex items-center gap-2 bg-white/[0.03] border border-white/10 px-3.5 py-1.5 rounded-full text-white/70 text-xs font-semibold mb-4 uppercase tracking-wider">
            <Scale className="w-3.5 h-3.5" />
            Terms of Service
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Terms & Conditions
          </h1>
          <p className="text-sm text-white/40">
            Last Updated: July 6, 2026
          </p>
        </div>

        {/* Content Card */}
        <div className="liquid-glass border border-white/5 rounded-3xl p-8 md:p-10 space-y-8 bg-black/40 backdrop-blur-xl">
          {/* Acceptance of Terms */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-white/60" />
              1. Acceptance of Terms
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              By accessing, browsing, or using the <strong>BG Rem</strong> website and our AI background removal services, you agree to comply with and be bound by the following Terms & Conditions. If you do not agree to all of these terms, please do not use this site or services.
            </p>
            <p className="text-sm text-white/50 leading-relaxed">
              These terms constitute a legally binding agreement between you ("User" or "you") and <strong>{companyName}</strong> ("we," "us," or "our").
            </p>
          </section>

          {/* Description of Service */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-white/60" />
              2. Description of Service
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              BG Rem provides user interface applications and AI segmentation algorithms that remove image backgrounds. We offer a Free tier (limited background removals per month) and a Pro tier (unlimited background removals, priority queue, high definition exports). The pricing plans and subscription structures are detailed under the Pricing section of the website. We reserve the right to modify, adjust, suspend, or discontinue pricing structures and features at any time without prior liability.
            </p>
          </section>

          {/* User Registration and Subscriptions */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-white/60" />
              3. Subscription Plans, Billing & Razorpay Payments
            </h2>
            <div className="border border-white/5 bg-white/[0.01] rounded-2xl p-6 space-y-4">
              <p className="text-sm text-white/70 leading-relaxed">
                By subscribing to our **Pro Plan (₹99/month)**, you authorize us to collect monthly fees. The billing terms are as follows:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-xs text-white/50 leading-relaxed">
                <li>
                  <strong>Payment Processing:</strong> All billing checkout transactions are handled securely by <strong>Razorpay</strong>. You agree to pay the fees and applicable taxes for the services using a valid payment instrument supported by Razorpay.
                </li>
                <li>
                  <strong>Billing Cycle:</strong> Subscriptions are billed on a recurring monthly cycle starting on the date you upgrade to Pro.
                </li>
                <li>
                  <strong>Price Adjustments:</strong> We reserve the right to revise our monthly pricing. Any plan rate change will be notified to you at least 14 days before the next renewal cycle.
                </li>
                <li>
                  <strong>Cancellation:</strong> You can cancel your subscription at any time by contacting our support desk or through your profile dashboard if available. Upon cancellation, your Pro plan privileges will continue until the end of your current billing period.
                </li>
              </ul>
            </div>
          </section>

          {/* Intellectual Property Rights */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-white/60" />
              4. Intellectual Property Rights
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              All branding elements, layout styling, AI code integrations, web interface assets, logos, and custom UI components are the exclusive property of <strong>{companyName}</strong>. You may not copy, reverse-engineer, frame, harvest, or commercialize our application assets without our express prior written authorization.
            </p>
            <p className="text-sm text-white/50 leading-relaxed">
              <strong>Your Content:</strong> You retain full ownership, copyrights, and intellectual property rights to the source images you upload for background removal. We claim no ownership over your original files or processed cutouts.
            </p>
          </section>

          {/* Prohibited Content & Use */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-white/60" />
              5. Prohibited Uses & Content
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              You agree to use BG Rem solely for lawful purposes. You are prohibited from uploading images that:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-white/50 leading-relaxed">
              <li>Infringe copyright, trademark, privacy rights, or other proprietary claims of third parties.</li>
              <li>Contain explicit, pornographic, defamatory, hateful, racially offensive, or harmful material.</li>
              <li>Expose our infrastructure to malicious code, viruses, malware, or excessive scraping automation.</li>
            </ul>
          </section>

          {/* Limitation of Liability */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Scale className="w-5 h-5 text-white/60" />
              6. Disclaimer & Limitation of Liability
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              The services are provided on an "as is" and "as available" basis. We make no representations or warranties regarding the absolute precision of background removals, processing speed consistency, server uptime, or error-free rendering. Under no circumstances shall <strong>{companyName}</strong> be liable for any direct, indirect, special, incidental, or consequential damages resulting from your use of or inability to use the Service.
            </p>
          </section>

          {/* Governing Law */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Scale className="w-5 h-5 text-white/60" />
              7. Governing Law
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              These Terms & Conditions shall be governed by, interpreted, and construed in accordance with the laws of <strong>{governingLaw}</strong>. Any legal action, dispute, or proceedings arising out of this agreement shall be subject to the exclusive jurisdiction of the competent courts located in the region of our registered address.
            </p>
          </section>

          {/* Contact Details */}
          <section className="space-y-4 border-t border-white/10 pt-8">
            <h2 className="text-lg font-bold text-white">8. Support & Contact Details</h2>
            <p className="text-sm text-white/50 leading-relaxed">
              If you have any doubts, feedback, or complaints regarding these Terms, please reach out to us at:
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
