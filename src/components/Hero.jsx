import React, { useEffect, useRef } from "react";
import gsap from "gsap";

// Avatar images (using placeholder faces from UI Avatars for demo)
const avatars = [
  "https://i.pravatar.cc/40?img=1",
  "https://i.pravatar.cc/40?img=2",
  "https://i.pravatar.cc/40?img=3",
];

// Headline text split into three lines
const HEADLINE_LINE1 = "Gateway to Streamline";
const HEADLINE_LINE2 = "Your Billing and";
const HEADLINE_LINE3 = "Reporting Process";

const Hero = () => {
  // Refs for animated elements
  const trustBadgeRef = useRef(null);
  const headlineContainerRef = useRef(null);
  const headlineCharsRef = useRef([]);
  const subheadingRef = useRef(null);
  const ctaButtonRef = useRef(null);
  const mockupImageRef = useRef(null);
  const avatarRefs = useRef([]);

  useEffect(() => {
    // Create a single GSAP context for all animations
    const ctx = gsap.context(() => {
      // Set initial states
      gsap.set(trustBadgeRef.current, { opacity: 0, y: -20 });
      // Set initial state for each character - hidden
      gsap.set(headlineCharsRef.current, { opacity: 0 });
      gsap.set(subheadingRef.current, { opacity: 0, y: 30 });
      gsap.set(ctaButtonRef.current, { opacity: 0, scale: 0.9 });
      gsap.set(mockupImageRef.current, { opacity: 0, y: 50 });
      gsap.set(avatarRefs.current, { opacity: 0, scale: 0.8 });

      // Master timeline for entrance animations
      const tl = gsap.timeline();
      
      // Trust badge entrance
      tl.to(trustBadgeRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "back.out(0.7)",
      });
      
      // Avatars staggered entrance
      tl.to(avatarRefs.current, {
        opacity: 1,
        scale: 1,
        stagger: 0.08,
        duration: 0.4,
        ease: "back.out(0.6)",
      }, "-=0.2");
      
      // Typewriter effect for headline - characters reveal sequentially
      tl.to(headlineCharsRef.current, {
        opacity: 1,
        stagger: {
          each: 0.025,
          from: "start",
        },
        duration: 0.08,
        ease: "linear",
      }, "-=0.1");
      
      // Subheading entrance
      tl.to(subheadingRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
      }, "-=0.3");
      
      // CTA button entrance
      tl.to(ctaButtonRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.4,
        ease: "back.out(0.5)",
      }, "-=0.2");
      
      // Mockup image entrance
      tl.to(mockupImageRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power2.out",
      }, "-=0.1");
    });

    // Cleanup
    return () => ctx.revert();
  }, []);

  // Helper function to render a line of text with character spans
  const renderLine = (text, lineIndex, startIndex) => {
    const chars = text.split("");
    return (
      <div key={lineIndex} className="leading-tight">
        {chars.map((char, charIndex) => {
          const isSpace = char === " ";
          const globalIndex = startIndex + charIndex;
          return (
            <span
              key={globalIndex}
              ref={(el) => {
                if (el) headlineCharsRef.current[globalIndex] = el;
              }}
              style={{ 
                opacity: 0,
                whiteSpace: isSpace ? "normal" : "pre",
                display: "inline-block",
              }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          );
        })}
      </div>
    );
  };

  // Render all three lines with proper character indexing
  const renderHeadlineWithCharacters = () => {
    let currentIndex = 0;
    const lines = [HEADLINE_LINE1, HEADLINE_LINE2, HEADLINE_LINE3];
    
    return lines.map((line, idx) => {
      const lineElement = renderLine(line, idx, currentIndex);
      currentIndex += line.length;
      return lineElement;
    });
  };

  // Hover animation for CTA button
  const handleCtaHover = () => {
    gsap.to(ctaButtonRef.current, {
      scale: 1.05,
      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
      duration: 0.2,
      ease: "power1.out",
      overwrite: true,
    });
  };

  const handleCtaHoverOut = () => {
    gsap.to(ctaButtonRef.current, {
      scale: 1,
      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
      duration: 0.2,
      ease: "power1.out",
      overwrite: true,
    });
  };

  // Subtle floating animation for mockup (continuous)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(mockupImageRef.current, {
        y: "+=15",
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="min-h-screen bg-white flex flex-col items-center justify-center px-4 pb-20 text-center overflow-hidden">
      {/* Trust Badge */}
      <div
        ref={trustBadgeRef}
        className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 shadow-sm mb-8"
      >
        {/* Overlapping avatars */}
        <div className="flex -space-x-2">
          {avatars.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`User ${i + 1}`}
              ref={(el) => (avatarRefs.current[i] = el)}
              className="w-7 h-7 rounded-full border-2 border-white object-cover"
            />
          ))}
        </div>
        <span className="text-sm text-gray-600 font-medium whitespace-nowrap">
          Trusted by Many Users
        </span>
      </div>

      {/* Headline with typewriter animation - three lines */}
      <h1
        ref={headlineContainerRef}
        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight tracking-tight max-w-4xl mb-6"
      >
        {renderHeadlineWithCharacters()}
      </h1>

      {/* Subheading */}
      <p
        ref={subheadingRef}
        className="text-base sm:text-lg text-gray-500 max-w-xl mb-10 leading-relaxed"
      >
        Innovative software solutions tailored to your business needs, driving
        growth and success.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-8 sm:mb-10">
        <button
          ref={ctaButtonRef}
          className="bg-[#305728] text-white font-semibold text-base px-8 py-4 rounded-full shadow-md hover:shadow-lg"
          onMouseEnter={handleCtaHover}
          onMouseLeave={handleCtaHoverOut}
        >
          Get In Touch
        </button>
      </div>

      {/* Responsive Mockup Image Container */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="relative w-full">
          <img
         
            src="/images/mockup.png"
            alt="Product Mockup"
            className="w-full h-[350px] object-contain"
            style={{
              maxWidth: '100%',
              height: 'auto',
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;