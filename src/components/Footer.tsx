import { motion } from 'framer-motion'
import { Wifi, Code2, Mail, MapPin } from 'lucide-react'

const LINKS = [
  { label: 'Inicio',      href: '#hero'          },
  { label: 'Problema',    href: '#problema'      },
  { label: 'Mapa',        href: '#mapa'          },
  { label: 'Dashboard',   href: '#dashboard'     },
  { label: 'Beneficiarios', href: '#beneficiarios' },
  { label: 'Tecnología',  href: '#tecnologia'    },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5">
      {/* Glow */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-cyan-500/4 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center">
                <Wifi className="w-4.5 h-4.5 text-cyan-400" />
              </div>
              <span className="font-bold text-white tracking-wide">
                CONECTA<span className="text-cyan-400">LP</span>
              </span>
            </div>
            <p className="text-sm text-white/35 leading-relaxed max-w-xs">
              Plataforma georreferenciada de reportes de conectividad móvil para usuarios
              Tigo en La Paz, Bolivia.
            </p>
            <div className="mt-6 flex items-center gap-2 text-xs text-white/30">
              <MapPin className="w-3.5 h-3.5 text-cyan-400/60" />
              <span>La Paz, Bolivia · 2025</span>
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-5">Navegación</p>
            <ul className="space-y-3">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-white/40 hover:text-cyan-400 transition-colors duration-200"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Project info */}
          <div>
            <p className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-5">Proyecto</p>
            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-white/6 bg-white/[0.02]">
                <p className="text-xs text-white/25 mb-1 uppercase tracking-wide">Universidad</p>
                <p className="text-sm text-white/70 font-medium">UMSA · Ingeniería de Sistemas</p>
              </div>
              <div className="p-4 rounded-xl border border-white/6 bg-white/[0.02]">
                <p className="text-xs text-white/25 mb-1 uppercase tracking-wide">Materia</p>
                <p className="text-sm text-white/70 font-medium">Sistemas de Información Geográfica</p>
              </div>
              <div className="flex gap-3 mt-2">
                <a
                  href="#"
                  className="flex items-center gap-1.5 text-xs text-white/35 hover:text-white/70 transition-colors"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  Repositorio
                </a>
                <a
                  href="#"
                  className="flex items-center gap-1.5 text-xs text-white/35 hover:text-white/70 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Contacto
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5"
        >
          <p className="text-xs text-white/25">
            © 2025 ConectaLP · Proyecto universitario demostrativo. Datos ficticios para exposición.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs text-white/25">Sistema activo · Demo mode</span>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
