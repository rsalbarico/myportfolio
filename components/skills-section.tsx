'use client';

import { useEffect, useRef, useState } from 'react';

const skills = [
  { name: 'ReactJS', level: 95, category: 'Frontend' },
  { name: 'Next.js', level: 95, category: 'Frontend' },
  { name: 'TypeScript', level: 90, category: 'Languages' },
  { name: 'Vue.js', level: 88, category: 'Frontend' },
  { name: 'Vite', level: 90, category: 'Frontend' },
  { name: 'JavaScript', level: 95, category: 'Languages' },
  { name: 'jQuery', level: 90, category: 'Frontend' },
  { name: 'PHP', level: 92, category: 'Backend' },
  { name: 'Laravel', level: 90, category: 'Backend' },
  { name: 'CodeIgniter', level: 88, category: 'Backend' },
  { name: 'Python', level: 80, category: 'Languages' },
  { name: 'HTML/CSS', level: 98, category: 'Frontend' },
  { name: 'TailwindCSS', level: 95, category: 'Styling' },
  { name: 'TWIG', level: 90, category: 'Frontend' },
  { name: 'MySQL', level: 92, category: 'Database' },
  { name: 'PostgreSQL', level: 85, category: 'Database' },
  { name: 'MongoDB', level: 80, category: 'Database' },
  { name: 'WordPress', level: 90, category: 'CMS' },
  { name: 'Shopify', level: 85, category: 'CMS' },
  { name: 'Git/GitLab', level: 95, category: 'Tools' },
  { name: 'AWS', level: 85, category: 'Cloud' },
  { name: 'Cloudflare', level: 88, category: 'Cloud' },
  { name: 'SEO', level: 92, category: 'Optimization' },
  { name: 'WCAG', level: 90, category: 'Standards' },
  { name: 'Agile/SCRUM', level: 95, category: 'Methodology' },
  { name: 'UI/UX Design', level: 90, category: 'Design' },
  { name: 'Photoshop', level: 88, category: 'Design' },
];

export function SkillsSection() {
  const [animateSkills, setAnimateSkills] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimateSkills(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative min-h-screen bg-background py-24 px-4 md:px-8"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/5 to-background" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
          <span className="text-glow">Skills & Expertise</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {categories.map((category) => (
            <div key={category} className="space-y-6">
              <h3 className="text-2xl font-bold text-primary mb-8">{category}</h3>
              {skills
                .filter((s) => s.category === category)
                .map((skill, index) => (
                  <div
                    key={skill.name}
                    className="space-y-2 transform transition-all duration-500"
                    style={{
                      transitionDelay: `${index * 50}ms`,
                      opacity: animateSkills ? 1 : 0,
                      transform: animateSkills ? 'translateY(0)' : 'translateY(20px)',
                    }}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-foreground">
                        {skill.name}
                      </span>
                      <span className="text-sm text-primary font-bold">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="relative h-3 bg-card/60 rounded-full overflow-hidden border border-border/30">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-cyan-400 rounded-full transition-all duration-1000 ease-out shadow-lg shadow-primary/50"
                        style={{
                          width: animateSkills ? `${skill.level}%` : '0%',
                        }}
                      />
                    </div>
                  </div>
                ))}
            </div>
          ))}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
          {[
            { label: 'Years Experience', value: '19+' },
            { label: 'Websites Developed', value: '20+' },
            { label: 'Teams Led', value: '10+' },
            { label: 'Certifications', value: '10+' },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="bg-card/40 backdrop-blur-sm border border-border/50 rounded-lg p-6 text-center transform transition-all duration-500 hover:border-primary/50 hover:scale-105"
              style={{
                transitionDelay: `${index * 100}ms`,
                opacity: animateSkills ? 1 : 0,
                transform: animateSkills ? 'scale(1)' : 'scale(0.9)',
              }}
            >
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <p className="text-foreground/70 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
