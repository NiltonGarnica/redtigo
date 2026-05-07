import { motion } from 'framer-motion'
import { WifiOff, MapPin, Users } from 'lucide-react'

const PROBLEMS = [
  {
    icon: WifiOff,
    color: '#ef4444',
    glow: 'rgba(239,68,68,0.12)',
    border: 'rgba(239,68,68,0.2)',
    tag: 'Infraestructura',
    title: 'Zonas sin cobertura 4G',
    body:
      'Barrios populares como El Alto y Max Paredes operan con señal 2G o nula, afectando al 32% de usuarios Tigo en La Paz. La inversión en infraestructura no sigue el ritmo del crecimiento urbano.',
    stat: '32%',
    statLabel: 'sin cobertura 4G',
  },
  {
    icon: MapPin,
    color: '#f59e0b',
    glow: 'rgba(245,158,11,0.12)',
    border: 'rgba(245,158,11,0.2)',
    tag: 'Datos',
    title: 'Sin georreferenciación ciudadana',
    body:
      'No existe una plataforma que consolide los reportes de usuarios en tiempo real. Los problemas de señal se comunican de forma dispersa por redes sociales sin trazabilidad ni análisis.',
    stat: '0',
    statLabel: 'plataformas oficiales',
  },
  {
    icon: Users,
    color: '#8b5cf6',
    glow: 'rgba(139,92,246,0.12)',
    border: 'rgba(139,92,246,0.2)',
    tag: 'Ciudadanos',
    title: 'Impacto en la vida cotidiana',
    body:
      'Estudiantes, trabajadores remotos y emprendedores ven limitada su productividad diaria. La falta de conectividad estable genera pérdidas económicas estimadas en millones de bolivianos anualmente.',
    stat: '347+',
    statLabel: 'usuarios afectados/día',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
}

export default function Problem() {
  return (
    <section id="problema" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block mb-4 text-xs font-medium tracking-widest uppercase text-amber-400/80 px-3 py-1 rounded-full border border-amber-500/15 bg-amber-500/5">
            La problemática
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
            ¿Por qué esto importa?
          </h2>
          <p className="max-w-2xl mx-auto text-white/45 text-lg leading-relaxed">
            La conectividad móvil es infraestructura crítica. En La Paz, las brechas
            de cobertura afectan el desarrollo económico, educativo y social de miles de ciudadanos.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid md:grid-cols-3 gap-5"
        >
          {PROBLEMS.map(({ icon: Icon, color, glow, border, tag, title, body, stat, statLabel }) => (
            <motion.div
              key={title}
              variants={item}
              style={{ background: glow, borderColor: border }}
              className="group relative rounded-2xl border p-7 flex flex-col gap-5 hover:scale-[1.02] transition-transform duration-300 cursor-default"
            >
              {/* Glow spot */}
              <div
                className="absolute top-0 left-0 right-0 h-px rounded-t-2xl"
                style={{ background: `linear-gradient(90deg, transparent, ${color}40, transparent)` }}
              />

              {/* Icon + tag */}
              <div className="flex items-start justify-between">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center border"
                  style={{ background: `${color}15`, borderColor: `${color}30` }}
                >
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <span
                  className="text-xs font-medium px-2.5 py-1 rounded-full border"
                  style={{ color, borderColor: `${color}30`, background: `${color}10` }}
                >
                  {tag}
                </span>
              </div>

              {/* Text */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-2 leading-snug">{title}</h3>
                <p className="text-sm text-white/45 leading-relaxed">{body}</p>
              </div>

              {/* Stat */}
              <div className="mt-auto pt-5 border-t border-white/5">
                <p className="text-2xl font-bold" style={{ color }}>{stat}</p>
                <p className="text-xs text-white/35 mt-0.5">{statLabel}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
