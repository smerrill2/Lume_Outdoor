'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  // Auto-hide the header on scroll-down (reveal on scroll-up) only on the lighting form page
  const autoHideOnScroll = pathname === '/light_service_form';

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    {
      name: 'Services',
      href: '/services',
      isDropdown: true,
      dropdownItems: [
        { name: 'Residential Landscape', href: '/services/residential-landscape' },
        { name: 'Commercial Lighting', href: '/services/commercial-lighting' },
        { name: 'Pathway Lighting', href: '/services/pathway-lighting' },
        { name: 'Security Lighting', href: '/services/security-lighting' },
        { name: 'Deck & Patio', href: '/services/deck-patio' },
        { name: 'Architectural Lighting', href: '/services/architectural' },
        { name: 'Pool & Water Features', href: '/services/pool-water' },
        { name: 'Repair & Maintenance', href: '/services/landscape-lighting-repair' }
      ]
    },
    { name: 'Blog', href: '/blog' },
    { name: 'Our Work', href: '#previous-work' },
    { name: 'Service Area', href: '#service-area' },
    { name: 'Contact', href: '#contact' }
  ];
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  // On the homepage the hero has its own solid CTA, so the header CTA stays outlined until the hero scrolls away
  const [isPastHomeHero, setIsPastHomeHero] = useState(pathname !== '/');
  const headerRef = useRef(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50);

      if (pathname === '/') {
        const heroSection = document.querySelector('section');
        const headerHeight = headerRef.current?.offsetHeight ?? 80;
        setIsPastHomeHero(heroSection ? heroSection.getBoundingClientRect().bottom <= headerHeight : true);
      } else {
        setIsPastHomeHero(true);
      }

      if (autoHideOnScroll) {
        // Hide once we've scrolled down past the header, reveal as soon as we scroll up
        if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
          setIsHidden(true);
        } else if (currentScrollY < lastScrollY.current) {
          setIsHidden(false);
        }
      } else {
        setIsHidden(false);
      }
      lastScrollY.current = currentScrollY;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [autoHideOnScroll, pathname]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    if (href.startsWith('/')) {
      router.push(href);
      return;
    }

    if (href.startsWith('#')) {
      if (window.location.pathname !== '/') {
        router.push(`/${href}`);
        return;
      }
      
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <header 
        ref={headerRef} 
        className={`fixed top-0 left-0 w-full z-50 isolation-isolate will-change-transform transition-all duration-300 ${
          isHidden && !isMobileMenuOpen
            ? '[transform:translateY(-100%)]'
            : '[transform:translateZ(0)]'
        } ${
          isScrolled
            ? 'bg-black/20 backdrop-blur-md border-b border-white/10 shadow-lg'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-[77px]">
            {/* Logo */}
            <Link href="/" className="relative z-10 flex h-full flex-shrink-0 items-center">
              <Image
                src="/lume-logo-white.svg"
                alt="Lume Outdoor Lighting Logo"
                width={930}
                height={346}
                priority
                unoptimized
                className="h-auto w-[96px] cursor-pointer object-contain transition-opacity hover:opacity-80 sm:w-[112px] md:w-[132px]"
              />
            </Link>

            {/* Desktop Navigation & CTA - Grouped and aligned right */}
            <div className="hidden lg:flex items-center justify-end flex-1 ml-8">
              <nav className="flex items-center justify-center space-x-8">
                {navItems.map((item, index) => {
                  if (item.isDropdown) {
                    return (
                      <div key={item.name} className="relative group py-4">
                        <button
                          className="text-white hover:text-orange-500 transition-colors font-light flex items-center"
                          onClick={(e) => handleNavClick(e, item.href)}
                        >
                          {item.name}
                          <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </button>
                        <div className="absolute top-full left-1/2 -translate-x-1/2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 pointer-events-none group-hover:pointer-events-auto">
                          <div className="py-1">
                            {item.dropdownItems.map(dropdownItem => (
                              <Link
                                key={dropdownItem.name}
                                href={dropdownItem.href}
                                className="text-neutral-700 block px-4 py-2 text-sm hover:bg-neutral-100"
                                onClick={(e) => handleNavClick(e, dropdownItem.href)}
                              >
                                {dropdownItem.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  }
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="text-white hover:text-orange-500 transition-colors font-light"
                      onClick={(e) => handleNavClick(e, item.href)}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
              
              <button
                type="button"
                className={`ml-8 inline-flex items-center h-10 px-5 rounded-sm border text-sm font-medium tracking-wide text-white transition-colors duration-300 ${
                  isPastHomeHero
                    ? 'bg-orange-500 border-orange-500 hover:bg-orange-600 hover:border-orange-600'
                    : 'bg-transparent border-orange-400 hover:bg-orange-500 hover:border-orange-500'
                }`}
                onClick={() => { if (typeof window.gtag_report_lead_start === 'function') window.gtag_report_lead_start('navbar_desktop'); router.push('/consultation'); }}
              >
                Schedule a Consultation
              </button>
            </div>

            {/* Mobile Menu Button - Always on the right */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden relative z-10 flex items-center justify-center w-12 h-12 text-white hover:bg-white/10 rounded-full transition-colors"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? 
                <X className="w-6 h-6" /> : 
                <Menu className="w-6 h-6" />
              }
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu - Only shown on mobile */}
      <div
        className={`lg:hidden fixed inset-0 bg-neutral-950/95 backdrop-blur-md z-40 transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="h-full flex flex-col justify-center items-center pt-16">
          <nav className="text-center">
            <ul className="space-y-6">
              {navItems.map((item, index) => (
                <li 
                  key={item.name}
                >
                  <Link
                    href={item.href}
                    className="text-white text-2xl font-light hover:text-orange-500 transition-colors block py-2"
                    onClick={(e) => handleNavClick(e, item.href)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div 
            className="mt-12"
          >
            <button
              type="button"
              className="inline-flex items-center h-12 px-7 rounded-sm bg-orange-500 hover:bg-orange-600 text-white font-medium tracking-wide transition-colors duration-300"
              onClick={() => { if (typeof window.gtag_report_lead_start === 'function') window.gtag_report_lead_start('navbar_mobile'); router.push('/consultation'); }}
            >
              Schedule a Consultation
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
