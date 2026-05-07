import { useEffect, useRef } from 'react';
import { Server, Brain, Layers } from 'lucide-react';
import TiltCard from './TiltCard';
import trippy from '../assets/trippy.jpg';


const highlights = [
  {
    icon: Server,
    title: 'Backend Engineering',
    description:
      'Architecting scalable REST APIs, authentication systems, and backend services with Node.js and Express — built for production reliability.',
  },
  {
    icon: Brain,
    title: 'AI Systems',
    description:
      'Building RAG pipelines, LLM integrations, and AI-driven automation tools using LangChain, vector databases, and prompt engineering.',
  },
  {
    icon: Layers,
    title: 'Full Stack Delivery',
    description:
      'End-to-end product development across web and mobile — from system design to cloud deployment on Azure and AWS.',
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              (el as HTMLElement).style.animationDelay = `${i * 0.1}s`;
              el.classList.add('animate-fade-in-up');
              el.classList.remove('opacity-0-init');
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 px-6 relative overflow-hidden">
      {/* Background image with reduced opacity */}
      <div className="absolute inset-0 z-0">
        <img
          src={trippy}
          alt="Background"
          className="w-full h-full object-cover opacity-20"
        />
      </div>
      
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="reveal opacity-0-init mb-16">
          <p className="text-xs font-semibold tracking-widest text-sky-400 uppercase mb-3">
            About
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Engineer. Builder. Problem Solver.
          </h2>
          <div className="max-w-3xl space-y-4 text-neutral-400 leading-relaxed">
            <p>
              I'm a full-stack engineer with a strong backend focus, currently working at{' '}
              <span className="text-neutral-200 font-medium">Tata Consultancy Services</span>{' '}
              where I build enterprise-grade systems handling authentication, RBAC, and
              AI-powered workflows.
            </p>
            <p>
              My work spans building{' '}
              <span className="text-neutral-200 font-medium">
                production-ready APIs and microservices
              </span>{' '}
              in Node.js, designing{' '}
              <span className="text-neutral-200 font-medium">RAG systems and LLM pipelines</span>{' '}
              using LangChain and vector databases, and shipping multi-platform applications
              that real users depend on.
            </p>
            <p>
              I've worked across cloud environments (AWS, Azure), led cloud migrations, and
              delivered projects spanning booking platforms, AI content generation, and
              decentralized applications — always with an emphasis on clean architecture
              and maintainability.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {highlights.map(({ icon: Icon, title, description }) => (
            <TiltCard
              key={title}
              className="reveal opacity-0-init glass rounded-2xl p-6 hover:border-sky-400/20 hover:bg-sky-400/[0.03] transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-xl bg-sky-400/10 flex items-center justify-center mb-4 group-hover:bg-sky-400/15 transition-colors duration-300">
                <Icon size={18} className="text-sky-400" />
              </div>
              <h3 className="text-white font-semibold mb-2 text-sm">{title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">{description}</p>
            </TiltCard>
          ))}
          
        </div>
        
      </div>
     
    </section>
  );
}
