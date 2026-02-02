'use client';

import { useEffect, useRef, useState } from 'react';
import { Mail, Linkedin, Github, Twitter } from 'lucide-react';

export function CTASection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const socialLinks = [
    { icon: Mail, label: 'Email', href: 'mailto:rsalbarico@gmail.com' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/rsalbarico' },
    { icon: Github, label: 'GitHub', href: 'https://github.com/rsalbarico' },
    { icon: Mail, label: 'Website', href: 'https://rsalbarico.me' },
  ];

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative min-h-screen bg-background py-24 px-4 md:px-8 flex items-center justify-center"
      style={{
        backgroundImage: 'url(/hero-bg.jpg)',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="absolute inset-0 bg-background/80" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-8 text-glow animate-fade-in-scale">
          Let's Create Something Amazing Together
        </h2>

        <p className="text-lg md:text-xl text-foreground/80 mb-12 leading-relaxed animate-slide-up font-light">
          I'm always interested in hearing about new projects and opportunities. Whether you have an idea or just want to chat, feel free to reach out!
        </p>

        <div
          className="transform transition-all duration-700 mb-16"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
          }}
        >
          <a
            href="mailto:rsalbarico@gmail.com"
            className="inline-block px-12 py-4 bg-gradient-to-r from-primary to-cyan-400 text-primary-foreground rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 glow-border group"
          >
            <span className="flex items-center gap-3 justify-center">
              <Mail className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
              Get In Touch
            </span>
          </a>
        </div>

        {/* Social Links */}
        <div className="flex gap-6 justify-center mb-16 flex-wrap">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-card/40 backdrop-blur-sm border border-border/50 rounded-full hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 group transform hover:scale-110"
              >
                <Icon className="w-6 h-6 text-foreground group-hover:text-primary transition-colors duration-300" />
              </a>
            );
          })}
        </div>

        {/* Decorative Elements */}
        <div className="space-y-4 text-foreground/60">
          <p className="text-sm">or connect with me on social media</p>
          <div className="flex items-center justify-center gap-2">
            <div className="h-px flex-1 max-w-xs bg-gradient-to-r from-transparent to-primary/50" />
            <span className="text-xs text-primary">Available for opportunities</span>
            <div className="h-px flex-1 max-w-xs bg-gradient-to-l from-transparent to-primary/50" />
          </div>
        </div>
      </div>
    </section>
  );
}
