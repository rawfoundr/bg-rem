import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToSection = (id: string) => {
    if (location.pathname === '/') {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(`/#${id}`);
    }
  };


  return (
    <footer className="border-t border-white/5 bg-black/40 backdrop-blur-md py-16 px-6 relative mt-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/Logo.png"
                alt="BG Rem Logo"
                className="w-6 h-6 object-contain rounded-sm"
              />
              <span className="font-sans font-bold tracking-tight text-white">
                BG <span className="text-white/60 font-light">Rem</span>
              </span>
            </div>
            <p className="text-xs text-white/40 leading-relaxed max-w-[200px]">
              Luxurious client-side AI image segmentation with liquid-glass user experience.
            </p>
          </div>

          {/* Column 1: Company */}
          <div>
            <h4 className="text-xs font-semibold text-white/80 uppercase tracking-widest mb-4">Company</h4>
            <ul className="space-y-2 text-xs text-white/40">
              <li><button onClick={() => scrollToSection('features')} className="hover:text-white transition-colors duration-200">About</button></li>
              <li><Link to="/contact" className="hover:text-white transition-colors duration-200">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 2: Resources */}
          <div>
            <h4 className="text-xs font-semibold text-white/80 uppercase tracking-widest mb-4">Resources</h4>
            <ul className="space-y-2 text-xs text-white/40">
              <li><button onClick={() => scrollToSection('pricing')} className="hover:text-white transition-colors duration-200">Pricing</button></li>
              <li><button onClick={() => scrollToSection('faq')} className="hover:text-white transition-colors duration-200">FAQ</button></li>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div>
            <h4 className="text-xs font-semibold text-white/80 uppercase tracking-widest mb-4">Legal</h4>
            <ul className="space-y-2 text-xs text-white/40">
              <li><Link to="/privacy" className="hover:text-white transition-colors duration-200">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors duration-200">Terms & Conditions</Link></li>
              <li><Link to="/refund" className="hover:text-white transition-colors duration-200">Refund & Cancellation</Link></li>
              <li><Link to="/shipping" className="hover:text-white transition-colors duration-200">Shipping & Delivery</Link></li>
            </ul>
          </div>
        </div>

        <hr className="border-white/5 mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-white/35">
            © 2026 BG Rem. All rights reserved.
          </span>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 text-white/40 hover:text-white hover:bg-white/5 rounded-full transition-all duration-200"
              title="Twitter"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 text-white/40 hover:text-white hover:bg-white/5 rounded-full transition-all duration-200"
              title="GitHub"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 text-white/40 hover:text-white hover:bg-white/5 rounded-full transition-all duration-200"
              title="LinkedIn"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
              </svg>
            </a>
            <a
              href="mailto:contact@bgrem.ai"
              className="p-2 text-white/40 hover:text-white hover:bg-white/5 rounded-full transition-all duration-200"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
