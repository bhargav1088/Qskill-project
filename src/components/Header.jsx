import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'For working professionals', href: '#courses' },
    { label: 'For College Students', href: '#courses' },
  ];

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-[60] bg-orange-500 text-white text-center py-2 px-4 text-sm font-medium">
        <a href="#courses" className="hover:underline">Become AI ready — check our AI courses</a>
      </div>
    <header className="fixed top-10 left-0 right-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="#" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900">Coding Ninjas</span>
            <span className="hidden sm:inline text-xs font-medium text-orange-500 bg-orange-50 px-2 py-0.5 rounded">AI ready</span>
          </a>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-orange-500 transition"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#courses"
              className="text-sm font-semibold text-orange-500 hover:text-orange-600"
            >
              Domain
            </a>
          </nav>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block py-2 text-gray-600 hover:text-orange-500"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
    </>
  );
}
