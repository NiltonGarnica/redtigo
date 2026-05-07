import { motion } from 'framer-motion'

const TECHS = [
  {
    name: 'React 19',
    description: 'Interfaces reactivas y componentes reutilizables con el último estándar de React.',
    color: '#61dafb',
    bg: 'rgba(97,218,251,0.07)',
    border: 'rgba(97,218,251,0.18)',
    badge: 'Frontend',
    logo: (
      <svg viewBox="0 0 40 40" className="w-7 h-7">
        <ellipse cx="20" cy="20" rx="18" ry="7" fill="none" stroke="#61dafb" strokeWidth="2"/>
        <ellipse cx="20" cy="20" rx="18" ry="7" fill="none" stroke="#61dafb" strokeWidth="2" transform="rotate(60 20 20)"/>
        <ellipse cx="20" cy="20" rx="18" ry="7" fill="none" stroke="#61dafb" strokeWidth="2" transform="rotate(120 20 20)"/>
        <circle cx="20" cy="20" r="3" fill="#61dafb"/>
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    description: 'Tipado estático para código robusto, escalable y libre de errores en producción.',
    color: '#3178c6',
    bg: 'rgba(49,120,198,0.07)',
    border: 'rgba(49,120,198,0.18)',
    badge: 'Lenguaje',
    logo: (
      <svg viewBox="0 0 40 40" className="w-7 h-7">
        <rect width="40" height="40" rx="6" fill="#3178c6" opacity="0.15"/>
        <text x="5" y="28" fontSize="22" fontWeight="bold" fill="#3178c6" fontFamily="monospace">TS</text>
      </svg>
    ),
  },
  {
    name: 'Vite 8',
    description: 'Build tool ultrarrápido con HMR instantáneo para desarrollo ágil y builds optimizados.',
    color: '#a855f7',
    bg: 'rgba(168,85,247,0.07)',
    border: 'rgba(168,85,247,0.18)',
    badge: 'Build Tool',
    logo: (
      <svg viewBox="0 0 40 40" className="w-7 h-7">
        <polygon points="20,4 36,32 20,26 4,32" fill="none" stroke="#a855f7" strokeWidth="2" strokeLinejoin="round"/>
        <polygon points="20,12 30,32 20,26" fill="#a855f7" opacity="0.5"/>
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS v4',
    description: 'Utilidades CSS modernas con diseño sistematizado y rendimiento máximo.',
    color: '#38bdf8',
    bg: 'rgba(56,189,248,0.07)',
    border: 'rgba(56,189,248,0.18)',
    badge: 'Estilos',
    logo: (
      <svg viewBox="0 0 40 40" className="w-7 h-7">
        <path d="M10 22 Q15 14 20 22 Q25 30 30 22" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round"/>
        <path d="M4 28 Q9 20 14 28 Q19 36 24 28" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" opacity="0.5"/>
      </svg>
    ),
  },
  {
    name: 'React Leaflet',
    description: 'Mapas interactivos georreferenciados con capas personalizadas y datos en tiempo real.',
    color: '#22d3ee',
    bg: 'rgba(34,211,238,0.07)',
    border: 'rgba(34,211,238,0.18)',
    badge: 'Mapas',
    logo: (
      <svg viewBox="0 0 40 40" className="w-7 h-7">
        <circle cx="20" cy="18" r="7" fill="none" stroke="#22d3ee" strokeWidth="2"/>
        <path d="M20 25 Q24 32 20 36 Q16 32 20 25" fill="#22d3ee" opacity="0.8"/>
        <circle cx="20" cy="18" r="3" fill="#22d3ee"/>
      </svg>
    ),
  },
  {
    name: 'Recharts',
    description: 'Visualizaciones de datos elegantes, responsivas y altamente configurables.',
    color: '#8b5cf6',
    bg: 'rgba(139,92,246,0.07)',
    border: 'rgba(139,92,246,0.18)',
    badge: 'Gráficos',
    logo: (
      <svg viewBox="0 0 40 40" className="w-7 h-7">
        <rect x="6"  y="20" width="6" height="14" rx="2" fill="#8b5cf6" opacity="0.5"/>
        <rect x="15" y="12" width="6" height="22" rx="2" fill="#8b5cf6" opacity="0.7"/>
        <rect x="24" y="6"  width="6" height="28" rx="2" fill="#8b5cf6"/>
        <polyline points="9,18 18,10 27,4" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
]

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const item = {
  hidden: { opacity: 0, scale: 0.95 },
  show:   { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

export default function TechStack() {
  return (
    <section id="tecnologia" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block mb-4 text-xs font-medium tracking-widest uppercase text-cyan-400/80 px-3 py-1 rounded-full border border-cyan-500/15 bg-cyan-500/5">
            Stack tecnológico
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Construido con lo mejor
          </h2>
          <p className="max-w-xl mx-auto text-white/45 text-lg leading-relaxed">
            Tecnologías de vanguardia utilizadas por las startups más exitosas del mundo,
            adaptadas para una solución Smart City real.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {TECHS.map(({ name, description, color, bg, border, badge, logo }) => (
            <motion.div
              key={name}
              variants={item}
              style={{ background: bg, borderColor: border }}
              className="group relative rounded-2xl border p-6 flex gap-4 items-start hover:scale-[1.02] transition-transform duration-300 cursor-default"
            >
              {/* Glow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(ellipse at top left, ${color}08, transparent 70%)` }}
              />

              {/* Logo */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center border shrink-0"
                style={{ background: `${color}10`, borderColor: `${color}25` }}
              >
                {logo}
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <h3 className="text-sm font-semibold text-white">{name}</h3>
                  <span
                    className="text-[10px] font-medium px-1.5 py-0.5 rounded-md"
                    style={{ color, background: `${color}15` }}
                  >
                    {badge}
                  </span>
                </div>
                <p className="text-xs text-white/40 leading-relaxed">{description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
