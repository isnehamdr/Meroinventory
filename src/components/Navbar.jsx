import { useState, useRef, useEffect } from "react";
import gsap from "gsap";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);
  const overlayRef = useRef(null);
  const menuPanelRef = useRef(null);
  const logoRef = useRef(null);
  const link1Ref = useRef(null);
  const link2Ref = useRef(null);
  const link3Ref = useRef(null);
  const ctaRef = useRef(null);

  // Close mobile menu when clicking outside
  useEffect(() => {
    function handleClick(e) {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(e.target) &&
        mobileMenuOpen
      ) {
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [mobileMenuOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [mobileMenuOpen]);

  // Handle window resize - close mobile menu on desktop view
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [mobileMenuOpen]);

  // GSAP ANIMATIONS
  useEffect(() => {
    if (mobileMenuOpen) {
      // ANIMATION 1: Backdrop fades in
      gsap.to(overlayRef.current, {
        opacity: 1,
        visibility: "visible",
        duration: 0.3,
        ease: "power2.out"
      });

      // ANIMATION 2: Menu panel slides in from right
      gsap.fromTo(menuPanelRef.current,
        { x: "100%" },
        { x: "0%", duration: 0.5, ease: "back.out(0.7)" }
      );

      // ANIMATION 3: Logo fades in with slide up effect
      gsap.fromTo(logoRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, delay: 0.1 }
      );

      // ANIMATION 4: Nav links stagger in one by one
      gsap.fromTo([link1Ref.current, link2Ref.current, link3Ref.current],
        { opacity: 0, x: -20 },
        { 
          opacity: 1, 
          x: 0, 
          duration: 0.4, 
          stagger: 0.1,
          ease: "power2.out"
        }
      );

      // ANIMATION 5: CTA button fades in with scale effect
      gsap.fromTo(ctaRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.4, delay: 0.3 }
      );
      
    } else {
      // CLOSING ANIMATIONS
      if (menuPanelRef.current) {
        gsap.to(menuPanelRef.current, {
          x: "100%",
          duration: 0.4,
          ease: "power2.in"
        });
      }
      
      if (overlayRef.current) {
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 0.3,
          onComplete: () => {
            if (overlayRef.current) {
              gsap.set(overlayRef.current, { visibility: "hidden" });
            }
          }
        });
      }
    }
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/feature" },
    { label: "Contact Us", href: "/contact-us" },
  ];

  // Hover animations for desktop links
  const handleLinkHover = (e) => {
    gsap.to(e.currentTarget, {
      color: "#6c47ff",
      scale: 1.05,
      duration: 0.2
    });
  };

  const handleLinkLeave = (e) => {
    gsap.to(e.currentTarget, {
      color: "#1a1a2e",
      scale: 1,
      duration: 0.2
    });
  };

  // Hover animation for desktop CTA button
  const handleCTAHover = (e) => {
    gsap.to(e.currentTarget, {
      scale: 1.05,
      backgroundColor: "#f8f8f8",
      duration: 0.2
    });
  };

  const handleCTALeave = (e) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      backgroundColor: "#ffffff",
      duration: 0.2
    });
  };

  return (
    <>
      <nav className="bg-white sm:py-3 py-2 px-4 sm:px-5 relative z-[1000] pt-6 sm:pt-8">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-3 sm:gap-4">
          {/* LEFT SECTION: Logo + Desktop Nav Links */}
          <div className="flex items-center gap-3 sm:gap-5 bg-white rounded-full py-1.5 px-3 sm:px-5 pr-3 sm:pr-5 pl-2 sm:pl-3 shadow-[0_1px_4px_rgba(0,0,0,0.07),0_0_0_1px_rgba(0,0,0,0.05)]">
            {/* Logo */}
            <a href="/" className="flex items-center shrink-0 no-underline">
              <img
                src="/images/logo.webp"
                alt="Logo"
                className="h-10 sm:h-12 md:h-14 w-auto max-w-[80px] sm:max-w-[100px] md:max-w-[120px] object-contain"
              />
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-3 lg:gap-5">
              {navLinks.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  className="text-[14px] lg:text-[18px] font-medium text-[#1a1a2e] no-underline whitespace-nowrap tracking-[-0.2px]"
                  onMouseEnter={handleLinkHover}
                  onMouseLeave={handleLinkLeave}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Desktop CTA Button */}
            <a
              href="tel:+97761591368"
              className="hidden md:flex items-center gap-1 lg:gap-2 bg-white rounded-full py-1.5 px-3 lg:py-2 lg:px-[18px] shadow-[0_1px_4px_rgba(0,0,0,0.07),0_0_0_1px_rgba(0,0,0,0.05)] no-underline text-[#1a1a2e] font-['Inter',sans-serif] text-[14px] lg:text-[18px] font-medium whitespace-nowrap tracking-[-0.2px] shrink-0"
              onMouseEnter={handleCTAHover}
              onMouseLeave={handleCTALeave}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#6c47ff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lg:w-4 lg:h-4"
              >
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.72A2 2 0 012.18 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.16 6.16l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
              <span className="hidden sm:inline">Talk to Sales: </span>
              +977 061591368
            </a>

            {/* Mobile Menu Toggle - Always visible on mobile */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex md:hidden bg-transparent border-none cursor-pointer p-1.5 sm:p-2 rounded-lg shrink-0 items-center justify-center hover:bg-gray-100 active:bg-gray-200 transition-colors"
              aria-label="Toggle menu"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1a1a2e"
                strokeWidth="2"
                strokeLinecap="round"
                className="sm:w-6 sm:h-6"
              >
                {mobileMenuOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M3 12h18M3 6h18M3 18h18" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU - Enhanced for small screens */}
      <div
        ref={overlayRef}
        className="fixed inset-0 bg-black/50 z-[999] backdrop-blur-sm"
        style={{ opacity: 0, visibility: "hidden" }}
        onClick={() => setMobileMenuOpen(false)}
      >
        <div
          ref={menuPanelRef}
          className="fixed top-0 right-0 bottom-0 w-[85%] sm:w-[min(80%,350px)] bg-white shadow-[-2px_0_20px_rgba(0,0,0,0.1)] p-4 sm:p-6 pt-16 sm:pt-20 flex flex-col gap-4 sm:gap-5 overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button - larger touch target for mobile */}
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-3 sm:top-5 right-3 sm:right-5 bg-transparent border-none text-2xl sm:text-3xl cursor-pointer text-[#666] hover:text-[#1a1a2e] transition-colors w-12 h-12 sm:w-10 sm:h-10 flex items-center justify-center rounded-full hover:bg-gray-100"
            aria-label="Close menu"
          >
            ×
          </button>

         

          {/* Mobile Nav Links - larger touch targets */}
          <div className="flex flex-col gap-0 sm:gap-1 mt-8">
            <a
              ref={link1Ref}
              href="/"
              className="text-base sm:text-lg font-medium text-[#1a1a2e] no-underline py-3 sm:py-2.5 px-2 sm:px-0 border-b border-[#f0f0f0] hover:text-[#6c47ff] hover:pl-2 transition-all active:bg-gray-50 rounded"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </a>
            <a
              ref={link2Ref}
              href="/feature"
              className="text-base sm:text-lg font-medium text-[#1a1a2e] no-underline py-3 sm:py-2.5 px-2 sm:px-0 border-b border-[#f0f0f0] hover:text-[#6c47ff] hover:pl-2 transition-all active:bg-gray-50 rounded"
              onClick={() => setMobileMenuOpen(false)}
            >
              Features
            </a>
            <a
              ref={link3Ref}
              href="/contact-us"
              className="text-base sm:text-lg font-medium text-[#1a1a2e] no-underline py-3 sm:py-2.5 px-2 sm:px-0 border-b border-[#f0f0f0] hover:text-[#6c47ff] hover:pl-2 transition-all active:bg-gray-50 rounded"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact Us
            </a>
          </div>

          {/* CTA Button - optimized for mobile touch */}
          <a
            ref={ctaRef}
            href="tel:+97761591368"
            className="flex items-center gap-2 sm:gap-2.5 mt-3 sm:mt-2 bg-[#f3eeff] rounded-xl py-3.5 sm:py-3 px-4 sm:px-4 no-underline text-[#1a1a2e] text-[14px] sm:text-[15px] font-medium hover:bg-[#e8e0ff] active:scale-95 transition-all"
            onClick={() => setMobileMenuOpen(false)}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#6c47ff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="sm:w-[18px] sm:h-[18px]"
            >
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.72A2 2 0 012.18 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.16 6.16l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
            <span className="flex-1">Call Sales: +977 061591368</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#6c47ff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="sm:w-[18px] sm:h-[18px]"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>

          {/* Optional: Add a divider or footer text for mobile */}
          <div className="mt-auto pt-4 text-center text-xs text-gray-400">
            Tap to call or navigate
          </div>
        </div>
      </div>

      {/* Add viewport meta tag handling for better mobile responsiveness */}
      <style jsx>{`
        @media (max-width: 640px) {
          .mobile-menu-toggle {
            touch-action: manipulation;
          }
        }
      `}</style>
    </>
  );
}