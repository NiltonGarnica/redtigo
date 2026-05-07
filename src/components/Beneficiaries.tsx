import { motion } from 'framer-motion'
import { GraduationCap, Laptop, Building2, RadioTower } from 'lucide-react'

const BENEFICIARIES = [
  {
    icon: GraduationCap,
    color: '#22d3ee',
    title: 'Estudiantes',
    subtitle: 'Educación digital sin interrupciones',
    body: 'Miles de estudiantes paceños dependen de la conectividad móvil para acceder a plataformas educativas, clases virtuales y recursos académicos en línea. Con ConectaLP identifican las zonas con mejor señal para estudiar.',
    items: ['Clases virtuales estables', 'Acceso a plataformas educativas', 'Investigación en tiempo real'],
  },
  {
    icon: Laptop,
    color: '#8b5cf6',
    title: 'Trabajadores Remotos',
    subtitle: 'Productividad garantizada',
    body: 'El trabajo remoto exige conexiones confiables. Profesionales, freelancers y emprendedores utilizan el mapa para elegir zonas de trabajo con cobertura 4G estable, evitando interrupciones en videollamadas y entregas.',
    items: ['Videollamadas sin cortes', 'Transferencia de archivos rápida', 'Colaboración en tiempo real'],
  },
  {
    icon: Building2,
    color: '#f59e0b',
    title: 'Ciudadanos Paceños',
    subtitle: 'Voz ciudadana con impacto real',
    body: 'Cualquier usuario Tigo puede reportar problemas de señal en su zona, contribuyendo a un mapa colectivo de conectividad. Sus reportes generan datos que presionan a operadoras y reguladores a actuar.',
    items: ['Reporte ciudadano georreferenciado', 'Transparencia en cobertura', 'Comunidad de usuarios activa'],
  },
  {
    icon: RadioTower,
    color: '#ef4444',
    title: 'ATT y Reguladores',
    subtitle: 'Datos para decisiones de política',
    body: 'La Autoridad de Regulación y Fiscalización de Telecomunicaciones (ATT) accede a datos agregados para fiscalizar el cumplimiento de cobertura, priorizar inversiones y exigir mejoras a los operadores.',
    items: ['Fiscalización basada en datos', 'Priorización de inversiones', 'Reportes para política pública'],
  },
]

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }
const item = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' as const } },
}

export default function Beneficiaries() {
  return (
    <section id="beneficiarios" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block mb-4 text-xs font-medium tracking-widest uppercase text-amber-400/80 px-3 py-1 rounded-full border border-amber-500/15 bg-amber-500/5">
            Beneficiarios
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
            ¿Quién se beneficia?
          </h2>
          <p className="max-w-2xl mx-auto text-white/45 text-lg leading-relaxed">
            ConectaLP impacta directamente en cuatro grupos clave de la sociedad paceña,
            desde ciudadanos individuales hasta instituciones reguladoras.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {BENEFICIARIES.map(({ icon: Icon, color, title, subtitle, body, items }) => (
            <motion.div
              key={title}
              variants={item}
              className="group relative rounded-2xl border border-white/6 bg-white/[0.02] p-6 flex flex-col gap-5 hover:border-white/12 hover:bg-white/[0.04] transition-all duration-300 cursor-default"
            >
              {/* Top glow line */}
              <div
                className="absolute top-0 inset-x-0 h-px rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, transparent, ${color}60, transparent)` }}
              />

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center border shrink-0"
                style={{ background: `${color}10`, borderColor: `${color}25` }}
              >
                <Icon className="w-6 h-6" style={{ color }} />
              </div>

              {/* Text */}
              <div className="flex-1">
                <h3 className="text-base font-semibold text-white mb-1">{title}</h3>
                <p className="text-xs font-medium mb-3" style={{ color }}>{subtitle}</p>
                <p className="text-sm text-white/40 leading-relaxed">{body}</p>
              </div>

              {/* Feature list */}
              <ul className="space-y-2 border-t border-white/5 pt-4">
                {items.map((feat) => (
                  <li key={feat} className="flex items-center gap-2 text-xs text-white/50">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: color }} />
                    {feat}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
