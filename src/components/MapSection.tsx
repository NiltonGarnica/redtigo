import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import { Search, Radio, X, MapPin, Gauge, Clock } from 'lucide-react'
import 'leaflet/dist/leaflet.css'
import { reports, QUALITY_CONFIG, type Report, type SignalQuality } from '../data/mockData'

type Filter = SignalQuality | 'all'

const FILTER_OPTS: { key: Filter; label: string; color: string }[] = [
  { key: 'all',      label: 'Todos',   color: '#94a3b8' },
  { key: 'good',     label: 'Buena',   color: '#22d3ee' },
  { key: 'medium',   label: 'Media',   color: '#f59e0b' },
  { key: 'poor',     label: 'Baja',    color: '#f97316' },
  { key: 'critical', label: 'Crítica', color: '#ef4444' },
]

function ReportCard({ r, selected, onClick }: { r: Report; selected: boolean; onClick: () => void }) {
  const cfg = QUALITY_CONFIG[r.quality]
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-3 rounded-xl border transition-all duration-200 ${
        selected
          ? 'border-cyan-500/40 bg-cyan-500/8'
          : 'border-white/5 bg-white/[0.02] hover:border-white/10 hover:bg-white/[0.04]'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ background: cfg.color, boxShadow: `0 0 6px ${cfg.color}` }}
            />
            <span className="text-xs font-semibold text-white truncate">{r.zone}</span>
          </div>
          <p className="text-xs text-white/40 leading-snug line-clamp-2">{r.description}</p>
        </div>
        <div className="shrink-0 text-right">
          <span
            className="inline-block text-[10px] font-medium px-2 py-0.5 rounded-full"
            style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.border}` }}
          >
            {cfg.label}
          </span>
          <p className="text-[10px] text-white/30 mt-1">{r.signal}</p>
        </div>
      </div>
    </button>
  )
}

export default function MapSection() {
  const [filter, setFilter] = useState<Filter>('all')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Report | null>(null)

  const filtered = useMemo(() => {
    return reports.filter((r) => {
      const matchQ = filter === 'all' || r.quality === filter
      const matchS = r.zone.toLowerCase().includes(search.toLowerCase())
      return matchQ && matchS
    })
  }, [filter, search])

  const totalCritical = reports.filter((r) => r.quality === 'critical').length

  return (
    <section id="mapa" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10"
        >
          <span className="inline-block mb-4 text-xs font-medium tracking-widest uppercase text-cyan-400/80 px-3 py-1 rounded-full border border-cyan-500/15 bg-cyan-500/5">
            Mapa interactivo
          </span>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                Cobertura en La Paz
              </h2>
              <p className="text-white/45 mt-2">
                {filtered.length} reportes visibles · {totalCritical} zonas críticas activas
              </p>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-5">

          {/* ── Sidebar ── */}
          <motion.aside
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:w-80 shrink-0 flex flex-col gap-4"
          >
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="text"
                placeholder="Buscar zona..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/8 text-sm text-white placeholder-white/30 outline-none focus:border-cyan-500/40 focus:bg-white/7 transition-all"
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Quality filters */}
            <div className="flex flex-wrap gap-2">
              {FILTER_OPTS.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  style={
                    filter === f.key
                      ? { color: f.color, borderColor: `${f.color}50`, background: `${f.color}12` }
                      : {}
                  }
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                    filter === f.key ? '' : 'border-white/8 text-white/40 bg-white/[0.02] hover:border-white/15 hover:text-white/60'
                  }`}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: f.color }}
                  />
                  {f.label}
                </button>
              ))}
            </div>

            {/* Report list */}
            <div className="flex-1 max-h-[440px] overflow-y-auto space-y-2 pr-1 scrollbar-thin">
              <AnimatePresence mode="popLayout">
                {filtered.map((r) => (
                  <motion.div
                    key={r.id}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ReportCard
                      r={r}
                      selected={selected?.id === r.id}
                      onClick={() => setSelected(selected?.id === r.id ? null : r)}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
              {filtered.length === 0 && (
                <p className="text-center text-white/30 text-sm py-8">Sin resultados</p>
              )}
            </div>

            {/* Selected detail panel */}
            <AnimatePresence>
              {selected && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-semibold text-white text-sm">{selected.zone}</h4>
                    <button onClick={() => setSelected(null)} className="text-white/30 hover:text-white/70">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="flex items-center gap-2 text-white/50">
                      <Radio className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{selected.signal}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/50">
                      <Gauge className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{selected.speed > 0 ? `${selected.speed} Mbps` : 'Sin señal'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/50">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{selected.reports} reportes</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/50">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{selected.time}</span>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-white/40 leading-relaxed">{selected.description}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.aside>

          {/* ── Map ── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex-1 h-[540px] lg:h-[600px] rounded-2xl overflow-hidden border border-white/8"
          >
            <MapContainer
              center={[-16.515, -68.12]}
              zoom={12}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
              />
              {filtered.map((r) => {
                const cfg = QUALITY_CONFIG[r.quality]
                const isSelected = selected?.id === r.id
                return (
                  <CircleMarker
                    key={r.id}
                    center={[r.lat, r.lng]}
                    radius={isSelected ? 14 : 9}
                    pathOptions={{
                      color: cfg.color,
                      fillColor: cfg.color,
                      fillOpacity: isSelected ? 0.9 : 0.65,
                      weight: isSelected ? 3 : 1.5,
                    }}
                    eventHandlers={{ click: () => setSelected(r) }}
                  >
                    <Popup>
                      <div className="text-white">
                        <strong>{r.zone}</strong>
                        <br />
                        <span style={{ color: cfg.color }}>{cfg.label}</span> · {r.signal}
                        <br />
                        {r.speed > 0 ? `${r.speed} Mbps` : 'Sin señal'}
                      </div>
                    </Popup>
                  </CircleMarker>
                )
              })}
            </MapContainer>
          </motion.div>
        </div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-5 flex flex-wrap gap-5 justify-center"
        >
          {FILTER_OPTS.filter((f) => f.key !== 'all').map((f) => (
            <div key={f.key} className="flex items-center gap-2 text-xs text-white/40">
              <span className="w-3 h-3 rounded-full" style={{ background: f.color, boxShadow: `0 0 6px ${f.color}` }} />
              {f.label}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
