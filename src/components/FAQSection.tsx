import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'Is BG Rem free?',
      answer: 'Yes! We offer 5 free high-definition background removals every single month. No credit card is required to use your free tier.',
    },
    {
      question: 'Which image formats are supported?',
      answer: 'We support all standard image formats, including PNG, JPG, JPEG, and WebP. The output is always delivered as a transparent high-quality PNG.',
    },
    {
      question: 'Is my uploaded image secure?',
      answer: 'Absolutely. Security is our top priority. The entire AI background removal process runs directly inside your web browser using WebAssembly. Your images never leave your local device, ensuring 100% privacy and confidentiality.',
    },
    {
      question: 'How long are uploaded images stored?',
      answer: 'Because processing is run entirely client-side, we never upload your images to any server. Images remain in your browser memory during the session and are cleared when you close the tab. If you enable history, session data is stored safely in your browser local storage.',
    },
    {
      question: 'Can I use BG Rem for commercial work?',
      answer: 'Yes, background removals processed on our Pro or Custom plans are fully cleared and licensed for commercial use. Free tier images can be used for personal use.',
    },
    {
      question: 'What happens after my free monthly credits are used?',
      answer: 'Once you use your 5 free monthly credits, you can upgrade to the Pro plan for unlimited removals, or wait until your credits reset at the start of the next calendar month.',
    },
    {
      question: 'Will the image quality remain unchanged?',
      answer: 'Yes, BG Rem preserves the original resolution and pixel quality of your photo. The AI only masks out the background pixels and keeps the foreground subject at 100% of its native clarity.',
    },
    {
      question: 'Do I need to install any software?',
      answer: 'No installation is required. BG Rem is a fully browser-based SaaS application that works on any modern desktop, laptop, tablet, or smartphone immediately.',
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6">
        {/* Title */}
        <div className="text-center mb-16">
          <span className="bg-white/[0.04] border border-white/10 text-white/50 text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mt-4 font-sans">
            Got questions? We have answers
          </h2>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="liquid-glass border border-white/5 hover:border-white/10 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 text-sm font-semibold text-white/80 hover:text-white transition-colors duration-200"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-white/30" />
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-white/40 flex-shrink-0"
                  >
                    <ChevronDown className="w-4.5 h-4.5" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-5 pt-0 text-xs md:text-sm text-white/50 leading-relaxed pl-10 border-t border-white/5 mt-1">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
