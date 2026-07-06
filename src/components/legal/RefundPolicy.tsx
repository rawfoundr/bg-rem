import React, { useEffect } from 'react';
import { RefreshCw, FileQuestion, HelpCircle, CheckCircle, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';

export const RefundPolicy: React.FC = () => {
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
          <span className="text-white/80">Refund & Cancellation</span>
        </div>

        {/* Header Section */}
        <div className="text-left mb-12 border-b border-white/10 pb-8">
          <div className="inline-flex items-center gap-2 bg-white/[0.03] border border-white/10 px-3.5 py-1.5 rounded-full text-white/70 text-xs font-semibold mb-4 uppercase tracking-wider">
            <RefreshCw className="w-3.5 h-3.5" />
            Billing Compliance
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Refund & Cancellation Policy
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
              <HelpCircle className="w-5 h-5 text-white/60" />
              1. Overview
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              At <strong>{companyName}</strong>, we strive to offer high-quality AI background removal utilities. We want our subscribers to feel confident in their purchases. This Cancellation and Refund Policy describes terms and eligibility for cancelling active subscriptions and requesting refunds.
            </p>
          </section>

          {/* Cancellation Terms */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <FileQuestion className="w-5 h-5 text-white/60" />
              2. Cancellation Policy
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              You can cancel your subscription at any time. When you cancel, your premium features remain available until the conclusion of the active billing cycle.
            </p>
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 text-sm text-white/60 space-y-3 leading-relaxed">
              <p className="font-semibold text-white">How to Cancel your Plan:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-white/55">
                <li>Send a cancellation request from your registered email address to <a href={`mailto:${supportEmail}`} className="text-white hover:underline">{supportEmail}</a>.</li>
                <li>Your request will be processed, and subscription status updated within 24-48 working hours.</li>
                <li>No cancellation fees apply.</li>
              </ul>
            </div>
          </section>

          {/* Refund Terms */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-white/60" />
              3. Refund Eligibility & Rules
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              Because BG Rem provides digital software accessible instantly upon payment, we maintain standard guidelines to determine refund eligibility:
            </p>
            <ul className="list-disc pl-5 space-y-3 text-sm text-white/50 leading-relaxed">
              <li>
                <strong>7-Day Trial Window:</strong> You are eligible to request a full refund within <strong>7 days</strong> of your initial upgrade payment.
                Refund requests made after 7 days from the initial transaction date are not eligible.
              </li>
              <li>
                <strong>Fair Use Limitation:</strong> To prevent exploitation of our API credits, refunds are only issued if the account has processed <strong>fewer than 5 images</strong> in total since the upgrade.
              </li>
              <li>
                <strong>Subsequent Renewals:</strong> Renewal charges are non-refundable. We advise submitting cancellation requests at least 3 business days before your renewal billing date to avoid automated charges.
              </li>
            </ul>
          </section>

          {/* Refund Processing Timeline */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-white/60" />
              4. Refund Processing & Timeline
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              Once we receive your refund application:
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-white/50 leading-relaxed">
              <li>Our billing support team verifies payment details and fair use compliance constraints within <strong>24-48 working hours</strong>.</li>
              <li>Approved refunds are submitted directly to our payment partner, <strong>Razorpay</strong>.</li>
              <li>Refund credits are transferred back to the customer's original payment method (bank account, UPI, credit/debit card, or wallet).</li>
              <li>In accordance with Razorpay standards, the credit typically appears on your account statement within <strong>5 to 7 working days</strong> from the approval confirmation date.</li>
            </ol>
          </section>

          {/* Governing Law / Disputes */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Scale className="w-5 h-5 text-white/60" />
              5. Dispute Resolutions
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              If you experience payment failure, duplicate deductions, or have not received your approved refund within the designated timeline, please do not file chargebacks before contacting us. Email us at <a href={`mailto:${supportEmail}`} className="text-white hover:underline">{supportEmail}</a> with your Razorpay transaction ID, and we will prioritize resolving your case.
            </p>
          </section>

          {/* Contact Details */}
          <section className="space-y-4 border-t border-white/10 pt-8">
            <h2 className="text-lg font-bold text-white">6. Billing Support Contact</h2>
            <p className="text-sm text-white/50 leading-relaxed">
              For cancellations, refund claims, and invoice requests, please reach out to us at:
            </p>
            <div className="grid md:grid-cols-2 gap-4 text-xs text-white/65 mt-2 bg-white/[0.01] border border-white/5 rounded-2xl p-6">
              <div>
                <p className="font-semibold text-white/90">Billing Support:</p>
                <p className="mt-1.5">Email: <a href={`mailto:${supportEmail}`} className="text-white hover:underline">{supportEmail}</a></p>
                {supportPhone && <p className="mt-1">Phone: {supportPhone}</p>}
              </div>
              <div>
                <p className="font-semibold text-white/90">Merchant Office:</p>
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
