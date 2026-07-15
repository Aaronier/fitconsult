import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react';
import logo from '@/assets/logo.png';

// lucide-react doesn't include brand icons, so WhatsApp is a small inline SVG
function WhatsAppIcon({ size = 16, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.2h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.55-3.7 8.25-8.24 8.25zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.71-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.12.17 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.23-.17-.48-.29z"/>
    </svg>
  );
}

export default function Footer() {
  return <footer className="bg-secondary text-secondary-foreground border-t mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="mb-4">
              <img src={logo} alt="FiT Consult" className="h-14 w-auto" />
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              Professional consulting services in Finance, Software Development, and Management to help your business thrive.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <nav className="space-y-2">
              <Link to="/finance" className="block text-sm opacity-80 hover:opacity-100 transition-opacity">
                Finance & Tax
              </Link>
              <Link to="/software" className="block text-sm opacity-80 hover:opacity-100 transition-opacity">
                Software & IT
              </Link>
              <Link to="/management" className="block text-sm opacity-80 hover:opacity-100 transition-opacity">
                Management Consultancy
              </Link>
              <Link to="/request-form" className="block text-sm opacity-80 hover:opacity-100 transition-opacity">
                Request Form
              </Link>
              <Link to="/recruitment" className="block text-sm opacity-80 hover:opacity-100 transition-opacity">
                Recruitment
              </Link>
            </nav>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm opacity-80">
                <Mail size={16} />
                <a href="mailto:info@fitconsult.online" className="hover:opacity-100 hover:underline transition-opacity">
                  info@fitconsult.online
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm opacity-80">
                <WhatsAppIcon size={16} />
                <a
                  href="https://wa.me/233261876021"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-100 hover:underline transition-opacity"
                >
                  +233 26 187 6021
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm opacity-80">
                <MapPin size={16} />
                <span>Masher St., Accra, Ghana</span>
              </div>
              <div className="flex items-center gap-2 text-sm opacity-80">
                <WhatsAppIcon size={16} />
                <a
                  href="https://wa.me/491786106303"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-100 hover:underline transition-opacity"
                >
                  +49 178 6106303
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm opacity-80">
                <MapPin size={16} />
                <span>Einsteinstrasse 25D, 52134 Herzogenrath, Germany</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <nav className="space-y-2">
              <Link to="/privacy" className="block text-sm opacity-80 hover:opacity-100 transition-opacity">
                Privacy Policy
              </Link>
              <Link to="/terms" className="block text-sm opacity-80 hover:opacity-100 transition-opacity">
                Terms of Service
              </Link>
            </nav>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm opacity-70">
          <p>&copy; {new Date().getFullYear()} FitConsult. All rights reserved.</p>
        </div>
      </div>
    </footer>;
}
