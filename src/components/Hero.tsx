import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapContainer, TileLayer, CircleMarker } from 'react-leaflet'
import { ArrowDown, Signal, Users, AlertTriangle, Zap } from 'lucide-react'
import 'leaflet/dist/leaflet.css'
import { reports, QUALITY_CONFIG, platformStats } from '../data/mockData'

/* ── Animated counter ── */
function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const duration = 2200
    const t0 = Date.now()
    const id = setInterval(() => {
      const p = Math.min((Date.now() - t0) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setCount(Math.round(eased * value))
      if (p >= 1) clearInterval(id)
    }, 14)
    return () => clearInterval(id)
  }, [inView, value])

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

const STATS = [
  { icon: Signal,        label: 'Reportes registrados', value: platformStats.totalReports, suffix: '+' },
  { icon: AlertTriangle, label: 'Zonas críticas',        value: platformStats.criticalZones,  suffix: ''  },
  { icon: Users,         label: 'Usuarios activos',      value: platformStats.activeUsers,    suffix: ''  },
  { icon: Zap,           label: 'Cobertura Tigo LP',     value: platformStats.coverage,       suffix: '%' },
]

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen min-h-[640px] overflow-hidden flex flex-col">

      {/* ── Background map ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <MapContainer
          center={[-16.505, -68.12]}
          zoom={13}
          zoomControl={false}
          scrollWheelZoom={false}
          dragging={false}
          touchZoom={false}
          doubleClickZoom={false}
          keyboard={false}
          attributionControl={false}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
          {reports.map((r) => (
            <CircleMarker
              key={r.id}
              center={[r.lat, r.lng]}
              radius={5}
              pathOptions={{
                color: QUALITY_CONFIG[r.quality].color,
                fillColor: QUALITY_CONFIG[r.quality].color,
                fillOpacity: 0.6,
                weight: 1.5,
              }}
            />
          ))}
        </MapContainer>
      </div>

      {/* ── Gradient overlays ── */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#060b12]/95 via-[#060b12]/55 to-[#060b12]/92 pointer-events-none" />
      <div className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(34,211,238,0.07),transparent)] pointer-events-none" />

      {/* ── Center content ── */}
      <div className="relative z-20 flex-1 flex flex-col items-center justify-center px-6 pt-16">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 text-xs font-medium tracking-wider uppercase"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          Plataforma Smart City · La Paz, Bolivia
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-center leading-[0.95] tracking-tight mb-6"
        >
          <span className="bg-gradient-to-br from-cyan-300 via-blue-300 to-violet-300 bg-clip-text text-transparent">
            Conectividad
          </span>
          <br />
          <span className="text-white">Móvil en Tiempo Real</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="max-w-xl text-center text-white/50 text-base md:text-lg leading-relaxed mb-10"
        >
          Plataforma georreferenciada de reportes ciudadanos de señal móvil Tigo.
          Visualiza, analiza y mejora la cobertura en La Paz.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="flex flex-wrap gap-3 justify-center"
        >
          <a
            href="#mapa"
            className="px-7 py-3.5 rounded-xl bg-cyan-500 text-[#060b12] font-semibold text-sm hover:bg-cyan-400 transition-all duration-200 shadow-[0_0_32px_rgba(34,211,238,0.35)] hover:shadow-[0_0_48px_rgba(34,211,238,0.5)]"
          >
            Explorar mapa interactivo
          </a>
          <a
            href="#dashboard"
            className="px-7 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-sm hover:bg-white/10 hover:border-white/20 transition-all duration-200"
          >
            Ver dashboard
          </a>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-12 flex flex-col items-center gap-2 text-white/20"
        >
          <span className="text-xs tracking-widest uppercase">Desliza</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </motion.div>
      </div>

      {/* ── Stats bar ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.9 }}
        className="relative z-20 border-t border-white/5 bg-[#060b12]/80 backdrop-blur-xl"
      >
        <div className="max-w-5xl mx-auto px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-6 divide-x divide-white/5">
          {STATS.map(({ icon: Icon, label, value, suffix }) => (
            <div key={label} className="flex items-center gap-3 pl-6 first:pl-0 md:first:pl-6">
              <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-cyan-400" />
              </div>
              <div>
                <p className="text-xl md:text-2xl font-bold text-white leading-none">
                  <Counter value={value} suffix={suffix} />
                </p>
                <p className="text-xs text-white/40 mt-0.5 leading-tight">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
