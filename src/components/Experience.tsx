import { useEffect, useRef } from 'react';
import { MapPin, Calendar } from 'lucide-react';
import TiltCard from './TiltCard';

const experiences = [
  {
    company: 'Tata Consultancy Services',
    role: 'Systems Engineer',
    period: 'May 2025 – Present',
    location: 'Kolkata',
    type: 'Full-time',
    bullets: [
      'Working on Angular 20 frontend and Node.js backend for an enterprise application managing authentication and role-based access control (RBAC) for secure business workflows.',
      'Built an AI-powered RAG chatbot (LangChain + ChromaDB) for banking loan eligibility queries, achieving >90% response accuracy.',
      'Integrated multiple applications with ServiceNow Catalog Items, enabling automated routing and workflow orchestration.',
      'Developed and maintained scalable REST APIs and third-party integrations, improving system interoperability and performance.',
    ],
    tags: ['Node.js', 'Angular', 'LangChain', 'RAG', 'REST APIs', 'ServiceNow'],
  },
  {
    company: 'Heva AI',
    role: 'Full Stack Developer',
    period: '2023 – Present',
    location: 'Remote / Kolkata',
    type: 'Consulting',
    bullets: [
      'Built and deployed a multi-device booking platform (Android + Web + Admin Dashboard) for a Kolkata-based sports business using the MERN stack, enabling turf booking for pickleball, football, and cricket.',
      'Migrated and re-architected backend systems from AWS to Azure for LegalCare, implementing Python-based data pipelines and improving reliability and cost efficiency.',
      'Developed a full-stack AI content automation platform that generates LinkedIn and Twitter posts and long-form articles by mimicking specific writing styles, leveraging LLMs, embeddings, and prompt engineering.',
      'Designed and maintained backend APIs, authentication systems, and booking workflows supporting real-time availability and transactions in production.',
    ],
    tags: ['MERN Stack', 'Python', 'Azure', 'AWS', 'LLMs', 'Prompt Engineering'],
  },
  {
    company: 'Caravel Labs',
    role: 'Consulting Engineering Intern',
    period: 'June 2023 – Aug 2023',
    location: 'Remote (HQ: Seattle)',
    type: 'Internship',
    bullets: [
      'Developed backend and frontend features using Node.js, TypeScript, and Next.js in a SCRUM-based agile environment.',
      'Designed API-driven workflows for a 16-page web platform improving collaboration for underserved communities.',
      'Implemented an AI-based recommendation system, improving data retrieval efficiency by 40%.',
      'Worked with Azure Cosmos DB for scalable and high-performance data handling.',
    ],
    tags: ['Node.js', 'TypeScript', 'Next.js', 'Azure Cosmos DB', 'SOLID Principles'],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.exp-reveal').forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('animate-fade-in-up');
                el.classList.remove('opacity-0-init');
              }, i * 120);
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
    <section id="experience" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="exp-reveal opacity-0-init mb-16">
          <p className="text-xs font-semibold tracking-widest text-sky-400 uppercase mb-3">
            Experience
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Places I've Worked At
          </h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-sky-400/40 via-sky-400/10 to-transparent" />

          <div className="space-y-10">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="exp-reveal opacity-0-init relative md:pl-12"
              >
                {/* Timeline dot */}
                <div className="hidden md:flex absolute left-0 top-2 w-[22px] h-[22px] rounded-full border-2 border-sky-400/40 bg-[#0a0a0a] items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-sky-400" />
                </div>

                <TiltCard className="glass rounded-2xl p-6 hover:border-sky-400/15 transition-all duration-300 group">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="inline-block px-2 py-0.5 rounded-md text-xs font-medium bg-sky-400/10 text-sky-400">
                          {exp.type}
                        </span>
                      </div>
                      <h3 className="text-white font-semibold text-lg">{exp.role}</h3>
                      <p className="text-neutral-300 text-sm font-medium">{exp.company}</p>
                    </div>
                    <div className="flex flex-col gap-1 sm:items-end text-xs text-neutral-500">
                      <span className="flex items-center gap-1">
                        <Calendar size={11} />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={11} />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-5">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="flex gap-3 text-sm text-neutral-400 leading-relaxed">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-sky-400/60 flex-shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/[0.04] text-neutral-400 border border-white/[0.06] group-hover:border-sky-400/10 transition-colors duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
