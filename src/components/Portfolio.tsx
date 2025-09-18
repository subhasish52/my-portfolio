import { useEffect } from 'react';
import Navigation from './Navigation';
import Hero from './Hero';
import About from './About';
import Education from './Education';
import Certifications from './Certifications';
import TechStack from './TechStack';
import Projects from './Projects';
import Contact from './Contact';

const Portfolio = () => {
  useEffect(() => {
    // Scroll reveal animation
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, observerOptions);

    // Observe all sections for reveal animation
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      section.classList.add('section-reveal');
      observer.observe(section);
    });

    // Smooth scrolling for anchor links
    const handleAnchorClick = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.hash) {
        e.preventDefault();
        const element = document.querySelector(target.hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      observer.disconnect();
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main>
        <Hero />
        <About />
        <Education />
        <Certifications />
        <TechStack />
        <Projects />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-border/20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <p className="text-muted-foreground">
                © 2025 Subhasish Praharaj. All rights reserved.
              </p>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <button 
                onClick={() => document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' })}
                className="hover:text-primary transition-colors"
              >
                Back to Top
              </button>
              <span>•</span>
              <a 
                href="mailto:subhasishpraharaj52@gmail.com"
                className="hover:text-primary transition-colors"
              >
                Resume Download
              </a>
              <span>•</span>
              <span className="text-xs">
                Built with React, TypeScript & Tailwind CSS
              </span>
            </div>
          </div>

          {/* Structured Data for SEO */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Person",
                "name": "Subhasish Praharaj",
                "jobTitle": "Machine Learning & Deep Learning Enthusiast",
                "description": "B.Tech CSE student at Silicon University specializing in ML/DL, OCR, Computer Vision, and NLP",
                "url": window.location.origin,
                "email": "subhasishpraharaj52@gmail.com",
                "alumniOf": {
                  "@type": "EducationalOrganization",
                  "name": "Silicon University"
                },
                "sameAs": [
                  "https://github.com/subhasish52",
                  "https://www.linkedin.com/in/subhasish-praharaj-075669286",
                  "https://instagram.com/kha__mosh"
                ],
                "knowsAbout": [
                  "Machine Learning",
                  "Deep Learning",
                  "Computer Vision",
                  "Natural Language Processing",
                  "OCR",
                  "Generative AI"
                ]
              })
            }}
          />
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;