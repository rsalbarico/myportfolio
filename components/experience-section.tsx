'use client';

import { useEffect, useRef, useState } from 'react';

const experiences = [
  {
    title: 'Principal Frontend Engineer (Manager)',
    company: 'Baytech BPO Corporation',
    period: 'Jun 2017 - Present',
    description: 'Led front-end engineering teams and standardized workflows through scalable development processes and best practices. Implemented Agile methodologies using SCRUM, serving as Scrum Master. Enforced WCAG accessibility compliance across projects. Conducted regular code reviews to ensure code quality, performance, security, and maintainability. Optimized and maintained high-traffic, revenue-generating websites across multiple production environments. Oversaw front-end architecture decisions and guided implementation of modern UI/UX patterns. Implemented GitLab for version control, CI workflows, code backup, and release management.',
    skills: ['React', 'Next.js', 'TypeScript', 'Agile/SCRUM', 'GitLab', 'WCAG', 'CI/CD'],
  },
  {
    title: 'Systems Development Manager',
    company: 'Ingedata Philippines, Inc.',
    period: 'Sep 2015 - May 2017',
    description: 'Transitioned development from an overseas agency to an in-house Agile team, improving quality while reducing costs. Led technical architecture decisions and provided strategic recommendations to management. Implemented Agile SDLC with clear deliverables, timelines, and comprehensive technical documentation. Spearheaded and delivered key systems including an HR Quiz System (Ruby on Rails), Project Monitoring System (PHP/MySQL), and Flash-to-HTML5 animation library. Established GitLab for version control and introduced Slack, Trello, and Asana for project coordination.',
    skills: ['Ruby on Rails', 'PHP', 'MySQL', 'Agile SDLC', 'GitLab', 'Project Management'],
  },
  {
    title: 'Senior Web Developer (Supervisor)',
    company: 'Artisan Creative LLP, Singapore',
    period: 'Apr 2013 - July 2015',
    description: 'Managed website design, development, graphic design, and SEO for clients across retail, tech, e-commerce, education, healthcare, and entertainment. Collaborated with project managers and clients to address challenges and implement proposed changes effectively. Optimized all developed websites for SEO, driving traffic growth and improving search engine rankings.',
    skills: ['Web Development', 'SEO', 'Graphic Design', 'E-commerce', 'Client Management'],
  },
  {
    title: 'Website Design and Development Consultant',
    company: 'Inner Core Publishing Solutions, Inc. PH',
    period: 'Feb 2013 - Dec 2014',
    description: 'Designed and developed the company website while managing web projects across healthcare, education, and corporate sectors. Oversaw project execution by both in-house and freelance developers.',
    skills: ['Web Design', 'Project Management', 'Healthcare', 'Education'],
  },
  {
    title: 'Digital Technologies Department Head (Manager)',
    company: 'C&E Publishing, Inc. Quezon City, PH',
    period: 'Mar 2009 - Feb 2013',
    description: 'Designed and launched the company\'s first successful digital and web-based educational products. Led a 10-member team of software programmers, web developers, graphic artists, and digital librarians. Developed e-learning prototypes that reduced product development time by 20%. Directed training programs for adoption of advanced software systems.',
    skills: ['Team Leadership', 'E-Learning', 'Digital Products', 'Training'],
  },
  {
    title: 'Flash Developer / Web Graphic Designer',
    company: 'CE-Logic / Business Solutions Division, C&E Publishing, Inc.',
    period: 'Oct 2007 - Mar 2009',
    description: 'Developed web page layout designs, video clips, and animations to support the instructional objectives and other requirements of the projects. Conducted research studies on electronic products, computer-based and web-based platforms and made sure that technologies are up-to-date and utilized effectively.',
    skills: ['Flash', 'Web Design', 'Animation', 'Graphic Design'],
  },
  {
    title: 'IT Support / Junior Network Administrator',
    company: 'Gentrade Int\'l Phils Inc., Pasig City, PH',
    period: 'Feb 2006 - Aug 2007',
    description: 'Troubleshooting of employees\' computer workstations and provided network and cabling structures. Produced IT expenditure reports. Administered BOS/e Payroll System Server. Developed the company\'s website. Managed and administered Email Exchange Server and Active Directory.',
    skills: ['IT Support', 'Network Administration', 'Active Directory', 'System Administration'],
  },
];

export function ExperienceSection() {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = Array.from({ length: experiences.length }, (_, i) => i);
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
      id="experience"
      className="relative min-h-screen bg-background py-24 px-4 md:px-8"
      style={{
        backgroundImage: 'url(/hero-bg.jpg)',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="absolute inset-0 bg-background/90" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
          <span className="text-glow">Experience</span>
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`group relative transform transition-all duration-700 ${
                visibleItems.includes(index)
                  ? 'animate-slide-in-left opacity-100 translate-x-0'
                  : 'opacity-0 -translate-x-12'
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              <div className="bg-card/40 backdrop-blur-sm border border-border/50 rounded-lg p-6 md:p-8 hover:border-primary/50 transition-all duration-300 glow-border group-hover:glow-border">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-1">{exp.title}</h3>
                    <p className="text-primary font-semibold">{exp.company}</p>
                  </div>
                  <span className="text-muted-foreground text-sm md:text-base mt-2 md:mt-0">
                    {exp.period}
                  </span>
                </div>

                <p className="text-foreground/80 mb-4 leading-relaxed">{exp.description}</p>

                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-cyan-400 rounded-full animate-fill-width opacity-0 group-hover:opacity-100" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
