'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';

const portfolioItems = [
  {
    title: 'AI Pro Platform',
    category: 'AI/ML Platform',
    image: '/portfolio-1.jpg',
    description: 'Comprehensive AI platform with multiple specialized tools and services',
    link: 'https://ai-pro.org',
  },
  {
    title: 'PDF Run',
    category: 'Web App',
    image: '/portfolio-2.jpg',
    description: 'PDF processing and management platform',
    link: 'https://pdfrun.com',
  },
  {
    title: 'SignedTrue',
    category: 'Digital Signature',
    image: '/portfolio-3.jpg',
    description: 'Digital signature and document verification platform',
    link: 'https://signedtrue.com',
  },
  {
    title: 'Passport USA',
    category: 'Government Services',
    image: '/portfolio-4.jpg',
    description: 'Passport services and information portal',
    link: 'https://passportusa.org',
  },
  {
    title: 'Bootstrap Form Helpers',
    category: 'Component Library',
    image: '/portfolio-5.jpg',
    description: 'Reusable form components and helpers library',
    link: 'https://bootstrapformhelpers.com',
  },
  {
    title: 'Dwell Singapore',
    category: 'Real Estate',
    image: '/portfolio-6.jpg',
    description: 'Real estate listing and property management platform',
    link: 'https://dwell.com.sg',
  },
  {
    title: 'Aliwal Arts Centre',
    category: 'Arts & Culture',
    image: '/portfolio-1.jpg',
    description: 'Arts center website and event management system',
    link: 'https://aliwalartscentre.sg',
  },
  {
    title: 'CNPL Singapore',
    category: 'Non-Profit',
    image: '/portfolio-2.jpg',
    description: 'Non-profit organization website and portal',
    link: 'https://cnpl.org.sg',
  },
  {
    title: 'E-Journals Philippines',
    category: 'Publishing',
    image: '/portfolio-3.jpg',
    description: 'Academic journal publishing and management system',
    link: 'https://ejournals.ph',
  },
];

export function PortfolioSection() {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = Array.from({ length: portfolioItems.length }, (_, i) => i);
            setVisibleItems(items);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="relative min-h-screen bg-background py-24 px-4 md:px-8"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-card/10 via-transparent to-card/10" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
          <span className="text-glow">Portfolio</span>
        </h2>

        {/* Instagram Brick Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-lg transform transition-all duration-700 ${
                visibleItems.includes(index)
                  ? 'opacity-100 scale-100'
                  : 'opacity-0 scale-95'
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
                aspectRatio: index === 1 || index === 4 ? '1 / 1.2' : '1 / 1',
              }}
            >
              <div className="relative w-full h-full">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  priority={index < 3}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/60 transition-all duration-300 flex flex-col items-end justify-end p-6">
                  <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-300 text-right w-full">
                    <div className="text-primary text-sm font-semibold mb-2">
                      {item.category}
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-foreground/70 text-sm mb-4">
                      {item.description}
                    </p>
                    <a
                      href={item.link}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all duration-300"
                    >
                      View Project
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Border glow */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/50 rounded-lg transition-all duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
