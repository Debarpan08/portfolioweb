import { useEffect, useRef } from 'react';
import { Github, ExternalLink, Cpu, Newspaper, MessageSquare, Shirt } from 'lucide-react';
import TiltCard from './TiltCard';
import landscape from '../assets/landscape.jpg';

const projects = [
  {
    icon: Cpu,
    title: 'AI Content Automation Platform',
    description:
      'Full-stack platform that generates LinkedIn posts, Twitter content, and long-form articles by mimicking specific writing styles. Powered by LLMs, vector embeddings, and advanced prompt engineering.',
    tech: ['Node.js', 'LLMs', 'Embeddings', 'Prompt Engineering', 'React'],
    impact: 'Automated multi-channel content generation with style personalization',
    category: 'AI / Full Stack',
    featured: true,
  },
  {
    icon: Newspaper,
    title: 'DeceNeuz',
    description:
      'A decentralized news publishing platform where writers own their content as NFTs. Built with React, Node.js, and Solidity, enabling transparent publishing with blockchain-backed ownership.',
    tech: ['React.js', 'Node.js', 'Solidity', 'Tailwind CSS', 'Web3'],
    impact: 'NFT-based publishing with on-chain content ownership',
    category: 'Web3 / Blockchain',
    github: 'https://github.com/debarpanjha',
    featured: true,
  },
  {
    icon: MessageSquare,
    title: 'ChatSpot',
    description:
      'Real-time multi-user chat application built with a scalable Node.js backend and WebSocket protocol. Supports multiple concurrent rooms and low-latency message delivery.',
    tech: ['Node.js', 'Socket.io', 'WebSockets', 'React', 'Express'],
    impact: 'Sub-50ms real-time messaging across multiple concurrent chat rooms',
    category: 'Real-time Systems',
    github: 'https://github.com/debarpanjha',
  },
  {
    icon: Shirt,
    title: 'ArtiShirt',
    description:
      'Interactive 3D web app that lets users design custom shirts with AI-generated artwork. Combines Three.js for 3D rendering with DALL·E API for on-demand design generation.',
    tech: ['React', 'Three.js', 'DALL·E API', 'Node.js', 'Tailwind CSS'],
    impact: 'AI-powered 3D design tool with real-time visualization',
    category: 'AI / 3D Graphics',
    github: 'https://github.com/debarpanjha',
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.proj-reveal').forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('animate-fade-in-up');
                el.classList.remove('opacity-0-init');
              }, i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-24 px-6 relative overflow-hidden">
      {/* Background image with reduced opacity */}
      <div className="absolute inset-0 z-0">
        <img
          src={landscape}
          alt="Background"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="proj-reveal opacity-0-init mb-16">
          <p className="text-xs font-semibold tracking-widest text-sky-400 uppercase mb-3">
            Projects
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Things I've Built
          </h2>
          <p className="text-neutral-400 max-w-lg text-sm leading-relaxed">
            A selection of projects showcasing backend engineering, AI systems, and
            full-stack product development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((project, idx) => {
            const Icon = project.icon;
            return (
              <TiltCard
                key={idx}
                className={`proj-reveal opacity-0-init group glass rounded-2xl p-6 flex flex-col hover:border-sky-400/20 hover:bg-sky-400/[0.02] transition-all duration-300 cursor-default ${
                  project.featured ? 'ring-1 ring-sky-400/10' : ''
                }`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-400/10 flex items-center justify-center group-hover:bg-sky-400/15 transition-colors duration-300">
                      <Icon size={18} className="text-sky-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-base leading-tight">
                        {project.title}
                      </h3>
                      <span className="text-xs text-neutral-500 font-medium">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  {project.featured && (
                    <span className="text-[10px] font-semibold tracking-wider px-2 py-0.5 rounded-full bg-sky-400/10 text-sky-400 border border-sky-400/20 uppercase">
                      Featured
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-neutral-400 text-sm leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                {/* Impact */}
                <div className="flex items-start gap-2 mb-5 p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                  <span className="text-sky-400 text-xs mt-0.5">↗</span>
                  <p className="text-xs text-neutral-300 leading-relaxed">{project.impact}</p>
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.map(t => (
                    <span
                      key={t}
                      className="px-2 py-1 text-xs rounded-lg bg-white/[0.04] text-neutral-500 border border-white/[0.06]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                {project.github && (
                  <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/[0.05]">
                   
                    
                  </div>
                )}
              </TiltCard>
            );
          })}
        </div>

        <div className="proj-reveal opacity-0-init mt-10 text-center">
          <a
            href="https://github.com/Debarpan08"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors duration-200 group"
          >
            <Github size={15} />
            View more on GitHub
            <span className="group-hover:translate-x-0.5 transition-transform duration-200">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
