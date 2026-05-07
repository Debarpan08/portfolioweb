import { useEffect, useRef } from 'react';
import TiltCard from './TiltCard';

const skillGroups = [
  {
    category: 'Backend & APIs',
    color: 'sky',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'WebSockets', 'Python'],
  },
  {
    category: 'AI & ML',
    color: 'emerald',
    skills: ['LangChain', 'RAG Pipelines', 'LLM Integration', 'Vector Databases', 'Prompt Engineering', 'Embeddings'],
  },
  {
    category: 'Frontend',
    color: 'amber',
    skills: ['React.js', 'Next.js', 'Angular', 'Tailwind CSS', 'Three.js'],
  },
  {
    category: 'Cloud & DevOps',
    color: 'rose',
    skills: ['Azure', 'AWS', 'Azure Cosmos DB', 'Git', 'CI/CD'],
  },
  {
    category: 'Databases',
    color: 'violet',
    skills: ['MongoDB', 'MySQL', 'ChromaDB', 'Azure Cosmos DB'],
  },
  {
    category: 'Languages',
    color: 'orange',
    skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'Solidity'],
  },
];

const colorMap: Record<string, { bg: string; border: string; text: string; dot: string }> = {
  sky: {
    bg: 'bg-sky-400/5',
    border: 'border-sky-400/15',
    text: 'text-sky-400',
    dot: 'bg-sky-400',
  },
  emerald: {
    bg: 'bg-emerald-400/5',
    border: 'border-emerald-400/15',
    text: 'text-emerald-400',
    dot: 'bg-emerald-400',
  },
  amber: {
    bg: 'bg-amber-400/5',
    border: 'border-amber-400/15',
    text: 'text-amber-400',
    dot: 'bg-amber-400',
  },
  rose: {
    bg: 'bg-rose-400/5',
    border: 'border-rose-400/15',
    text: 'text-rose-400',
    dot: 'bg-rose-400',
  },
  violet: {
    bg: 'bg-blue-400/5',
    border: 'border-blue-400/15',
    text: 'text-blue-400',
    dot: 'bg-blue-400',
  },
  orange: {
    bg: 'bg-orange-400/5',
    border: 'border-orange-400/15',
    text: 'text-orange-400',
    dot: 'bg-orange-400',
  },
};

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.skill-reveal').forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('animate-fade-in-up');
                el.classList.remove('opacity-0-init');
              }, i * 80);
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
    <section id="skills" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="skill-reveal opacity-0-init mb-16">
          <p className="text-xs font-semibold tracking-widest text-sky-400 uppercase mb-3">
            Skills
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Technical Toolkit
          </h2>
          <p className="text-neutral-400 max-w-lg text-sm leading-relaxed">
            Technologies I use to build backend systems, AI applications, and
            full-stack products.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map(({ category, color, skills }) => {
            const c = colorMap[color];
            return (
              <TiltCard
                key={category}
                className="skill-reveal opacity-0-init glass rounded-2xl p-5 hover:bg-white/[0.03] transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className={`w-2 h-2 rounded-full ${c.dot}`} />
                  <h3 className={`text-xs font-semibold tracking-wider uppercase ${c.text}`}>
                    {category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.map(skill => (
                    <span
                      key={skill}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${c.bg} ${c.border} text-neutral-300 hover:text-white transition-colors duration-200`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </TiltCard>
            );
          })}
        </div>

        {/* Education block */}
        {/* <div className="skill-reveal opacity-0-init mt-10 glass rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1">
            <p className="text-xs font-semibold tracking-widest text-sky-400 uppercase mb-1">
              Education
            </p>
            <h3 className="text-white font-semibold">
              B.Tech in Computer Science and Engineering
            </h3>
            <p className="text-neutral-400 text-sm mt-1">
              Heritage Institute of Technology, Kolkata &nbsp;&middot;&nbsp; Nov 2020 – June 2024
            </p>
          </div>
          <div className="flex-shrink-0">
            <div className="px-4 py-2 rounded-xl bg-sky-400/10 border border-sky-400/20 text-center">
              <p className="text-sky-400 text-xl font-bold">8.44</p>
              <p className="text-neutral-500 text-xs mt-0.5">GPA</p>
            </div>
          </div>
        </div> */}

        
      </div>
    </section>
  );
}
