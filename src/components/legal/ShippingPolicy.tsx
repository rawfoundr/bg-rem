import React, { useEffect } from 'react';
import { Send, Zap, ShieldCheck, Mail, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ShippingPolicy: React.FC = () => {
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
          <span className="text-white/80">Shipping & Delivery</span>
        </div>

        {/* Header Section */}
        <div className="text-left mb-12 border-b border-white/10 pb-8">
          <div className="inline-flex items-center gap-2 bg-white/[0.03] border border-white/10 px-3.5 py-1.5 rounded-full text-white/70 text-xs font-semibold mb-4 uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            Digital Delivery
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Shipping & Delivery Policy
          </h1>
          <p className="text-sm text-white/40">
            Last Updated: July 6, 2026
          </p>
        </div>

        {/* Content Card */}
        <div className="liquid-glass border border-white/5 rounded-3xl p-8 md:p-10 space-y-8 bg-black/40 backdrop-blur-xl">
          {/* Overview */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-white/60" />
              1. Digital Delivery Model
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              <strong>{companyName}</strong> is a digital service utility. We do not manufacture, package, inventory, or ship any physical goods. Therefore, standard physical postage, courier services, custom duties, and freight shipping terms do not apply to your usage.
            </p>
          </section>

          {/* Delivery Timeline */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-white/60" />
              2. Delivery Timeline & Provisioning
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              All premium feature access upgrades are provisioned digitally and automatically:
            </p>
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 text-sm text-white/60 space-y-4 leading-relaxed">
              <div>
                <p className="font-semibold text-white flex items-center gap-1.5">
                  <Send className="w-4 h-4 text-white/70" />
                  Instant Activation:
                </p>
                <p className="mt-1 text-white/50">
                  Upon successful payment completion through the <strong>Razorpay</strong> payment gateway, your premium Pro benefits are activated instantly on your session client. The system priority queue and high-definition download access are configured immediately.
                </p>
              </div>
              <div>
                <p className="font-semibold text-white flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-white/70" />
                  Transaction Confirmation:
                </p>
                <p className="mt-1 text-white/50">
                  A receipt and transaction invoice detail will be automatically sent to the email address you entered during the Razorpay checkout process. This email confirmation is sent immediately upon transaction validation.
                </p>
              </div>
            </div>
          </section>

          {/* Delays or Errors */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-white/60" />
              3. Processing Delays or Transaction Failure
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              In rare instances, internet connection interruptions, payment gateway verification lags, or API timeouts might delay automatic account upgrades. If your account is not upgraded to the Pro plan within <strong>15 minutes</strong> of a successful debit:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-white/50 leading-relaxed">
              <li>Check your network connection and reload the page.</li>
              <li>Verify if you received an email invoice from Razorpay.</li>
              <li>Reach out to our customer support email at <a href={`mailto:${supportEmail}`} className="text-white hover:underline">{supportEmail}</a> with your payment transaction number. We will manually inspect and activate your account benefits within 12 hours.</li>
            </ul>
          </section>

          {/* Customer Support Contact */}
          <section className="space-y-4 border-t border-white/10 pt-8">
            <h2 className="text-lg font-bold text-white">4. Shipping & Delivery Queries</h2>
            <p className="text-sm text-white/50 leading-relaxed">
              For any issues regarding receipt delivery, transaction queries, or activation failures, contact us at:
            </p>
            <div className="grid md:grid-cols-2 gap-4 text-xs text-white/65 mt-2 bg-white/[0.01] border border-white/5 rounded-2xl p-6">
              <div>
                <p className="font-semibold text-white/90">Technical Support:</p>
                <p className="mt-1.5">Email: <a href={`mailto:${supportEmail}`} className="text-white hover:underline">{supportEmail}</a></p>
                {supportPhone && <p className="mt-1">Phone: {supportPhone}</p>}
              </div>
              <div>
                <p className="font-semibold text-white/90">Registered Address:</p>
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
