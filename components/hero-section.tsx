'use client';

import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const fullText = 'I am a Developer';

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayText(fullText.slice(0, index + 1));
        index++;
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden parallax"
      style={{
        backgroundImage: 'url(/hero-bg.jpg)',
        backgroundAttachment: 'fixed',
        transform: `translateY(${scrollY * 0.5}px)`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/60" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 md:px-8 max-w-4xl mx-auto">
        <div className="mb-8 animate-float">
          <div className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-cyan-400 to-primary text-glow animate-fade-in-scale">
            {displayText}
          </div>
        </div>

        <p className="text-lg md:text-2xl text-foreground/80 mb-12 animate-slide-up font-light">
          Web Development Engineer and Manager with 19+ years of experience in front-end and back-end development, website integration, SEO, and digital platform implementation. Leading cross-functional teams to build scalable web solutions.
        </p>

        <div className="flex gap-6 justify-center mb-16 flex-wrap animate-slide-up">
          <button
            onClick={() => {
              const element = document.querySelector('#experience');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 glow-border"
          >
            Explore My Work
          </button>
          <button
            onClick={() => {
              const element = document.querySelector('#contact');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all duration-300"
          >
            Get in Touch
          </button>
        </div>

        {/* Scroll Indicator */}
        <div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
          style={{
            opacity: Math.max(0, 1 - scrollY / 300),
          }}
        >
          <ChevronDown className="w-8 h-8 text-primary" />
        </div>
      </div>
    </section>
  );
}
