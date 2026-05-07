import { useEffect, useRef } from 'react';
import { Mail, Github, Linkedin, ArrowUpRight } from 'lucide-react';
import MagneticButton from './MagneticButton';
import display from '../assets/display.jpeg';

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.contact-reveal').forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('animate-fade-in-up');
                el.classList.remove('opacity-0-init');
              }, i * 100);
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    
    <section id="contact" ref={sectionRef} className="py-24 px-6">
      
      <div className="max-w-5xl mx-auto">
        {/* Divider */}
        <div className="contact-reveal opacity-0-init mb-16 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        
        <div className="contact-reveal opacity-0-init text-center mb-16">
          
          <p className="text-xs font-semibold tracking-widest text-sky-400 uppercase mb-3">
            Contact
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-5 leading-tight">
            Let's Build Something
            <br />
            
            <span className="text-gradient">Together</span>
          </h2>
          <p className="text-neutral-400 max-w-lg mx-auto text-sm leading-relaxed">
            I'm open to FullStack engineering roles, AI systems work, and consulting engagements.
            If you have a challenging problem to solve, let's talk.
          </p>
          
        </div>

        {/* CTA email */}
        <div className="contact-reveal opacity-0-init flex justify-center mb-12">
          <MagneticButton strength={0.15}>
            <a
              href="mailto:jhadebarpan@gmail.com"
              className="group flex items-center gap-3 px-8 py-4 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white font-semibold text-base transition-all duration-200 shadow-lg shadow-sky-500/20 hover:shadow-sky-400/30"
            >
              <Mail size={18} />
              jhadebarpan@gmail.com
              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
              />
            </a>
          </MagneticButton>
        </div>
        
        {/* Social links */}
        <div className="contact-reveal opacity-0-init flex items-center justify-center gap-6">
          <a
            href="https://github.com/Debarpan08"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors duration-200"
          >
            <Github size={16} />
            <span>GitHub</span>
            <ArrowUpRight
              size={12}
              className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
            />
          </a>
          <div className="w-px h-4 bg-white/[0.08]" />
          <a
            href="https://www.linkedin.com/in/debarpan-jha-6190511b9/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors duration-200"
          >
            <Linkedin size={16} />
            <span>LinkedIn</span>
            <ArrowUpRight
              size={12}
              className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
            />
          </a>
          
        </div>
        
        {/* Footer */}
        <div className="contact-reveal opacity-0-init mt-20 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-600">
          <p>Debarpan Jha &mdash; Full Stack Engineer & AI Systems Builder</p>
          <p>Kolkata, India &middot; Open to remote</p>
        </div>
        
      </div>
      
    </section>
  );
}
