import { useReveal } from '../hooks/useReveal';

const PROJECTS = [
  {
    title: 'Smart Greenhouse Controller',
    category: 'IOT',
    image: 'https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=600',
    accent: '#b8f400',
  },
  {
    title: 'Custom Mechanical Keyboard',
    category: 'CUSTOM HARDWARE',
    image: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=600',
    accent: '#4df0c0',
  },
  {
    title: 'E-Ink Weather Station',
    category: 'AUTOMATION',
    image: 'https://images.pexels.com/photos/1162251/pexels-photo-1162251.jpeg?auto=compress&cs=tinysrgb&w=600',
    accent: '#f59e0b',
  },
  {
    title: 'Autonomous Line-Following Robot',
    category: 'ROBOTICS',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=600',
    accent: '#b8f400',
  },
  {
    title: 'Home Automation Hub',
    category: 'IOT',
    image: 'https://images.pexels.com/photos/4219654/pexels-photo-4219654.jpeg?auto=compress&cs=tinysrgb&w=600',
    accent: '#4df0c0',
  },
  {
    title: 'LoRa Mesh Network Node',
    category: 'CONNECTIVITY',
    image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=600',
    accent: '#f59e0b',
  },
];

function ProjectCard({ project, delay }: { project: typeof PROJECTS[0]; delay: number }) {
  const { ref, inView } = useReveal();

  return (
    <div
      ref={ref}
      className={`group relative overflow-hidden cursor-pointer transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          style={{ filter: 'brightness(0.65) saturate(0.7)' }}
        />
        {/* Hover overlay */}
        <div
          className="absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)' }}
        />
        {/* Category badge */}
        <div className="absolute top-4 right-4">
          <span
            className="font-mono text-[10px] tracking-[0.15em] uppercase px-2.5 py-1"
            style={{
              background: 'rgba(0,0,0,0.7)',
              border: `1px solid ${project.accent}60`,
              color: project.accent,
            }}
          >
            {project.category}
          </span>
        </div>
        {/* Mount dot */}
        <div
          className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <p className="font-mono text-[12px] tracking-[0.08em] text-white">{project.title}</p>
        </div>
      </div>
      {/* Title below */}
      <div
        className="px-4 py-3"
        style={{ background: 'var(--color-carbon)', borderTop: `1px solid rgba(255,255,255,0.05)` }}
      >
        <p className="font-mono text-[12px] tracking-[0.06em] text-white/80">{project.title}</p>
      </div>
    </div>
  );
}

export default function CommunityBuilds() {
  const { ref, inView } = useReveal();

  return (
    <section
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: '#000000' }}
    >
      {/* Watermark */}
      <span className="section-number">06</span>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="mb-4">
          <p
            className={`font-mono text-[11px] tracking-[0.2em] uppercase mb-4 transition-all duration-600 ${
              inView ? 'opacity-60' : 'opacity-0'
            }`}
            style={{ color: 'var(--color-zinc)' }}
          >
            Built with Piratech
          </p>
          <h2
            className={`font-mono font-light text-white mb-3 transition-all duration-700 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ fontSize: 'clamp(32px, 5vw, 52px)', transitionDelay: '80ms' }}
          >
            From First Blinks<br />to Full Deployments.
          </h2>
        </div>

        {/* Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {PROJECTS.map((p, i) => (
            <div key={p.title} className="bg-black">
              <ProjectCard project={p} delay={i * 80} />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <a
            href="#"
            className="font-mono text-[12px] tracking-[0.12em] uppercase transition-colors duration-200 hover:text-white"
            style={{ color: 'var(--color-cyan)' }}
          >
            Share Your Build ↗
          </a>
        </div>
      </div>
    </section>
  );
}
