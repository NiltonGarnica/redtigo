import { motion } from 'framer-motion'
import {
  AreaChart, Area,
  BarChart, Bar,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import { TrendingUp, TrendingDown, AlertCircle, CheckCircle2 } from 'lucide-react'
import { weeklyData, zoneReports, signalDist, platformStats } from '../data/mockData'

/* ── Custom tooltip ── */
interface TooltipEntry { name: string; value: number; color: string }
interface ChartTooltipProps { active?: boolean; payload?: TooltipEntry[]; label?: string }

function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[#0d1825] border border-white/10 rounded-xl p-3 shadow-2xl text-xs">
      {label && <p className="text-white/40 mb-2">{label}</p>}
      {payload.map((e) => (
        <div key={e.name} className="flex items-center gap-2 py-0.5">
          <span className="w-2 h-2 rounded-full" style={{ background: e.color }} />
          <span className="text-white/60">{e.name}:</span>
          <span className="text-white font-semibold">{e.value}{typeof e.value === 'number' && e.name !== 'total' ? '%' : ''}</span>
        </div>
      ))}
    </div>
  )
}

/* ── Stat card ── */
interface StatProps {
  label: string
  value: string
  sub: string
  trend: 'up' | 'down' | 'neutral'
  trendText: string
  color: string
}
function StatCard({ label, value, sub, trend, trendText, color }: StatProps) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : CheckCircle2
  const trendColor = trend === 'up' ? '#22d3ee' : trend === 'down' ? '#ef4444' : '#22d3ee'
  return (
    <div className="rounded-2xl border border-white/6 bg-white/[0.02] p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <p className="text-xs text-white/40 font-medium tracking-wide uppercase">{label}</p>
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center border"
          style={{ background: `${color}12`, borderColor: `${color}25` }}
        >
          <AlertCircle className="w-4 h-4" style={{ color }} />
        </div>
      </div>
      <div>
        <p className="text-3xl font-bold text-white tracking-tight">{value}</p>
        <p className="text-xs text-white/35 mt-1">{sub}</p>
      </div>
      <div className="flex items-center gap-1.5 text-xs" style={{ color: trendColor }}>
        <TrendIcon className="w-3.5 h-3.5" />
        <span>{trendText}</span>
      </div>
    </div>
  )
}

const STATS: StatProps[] = [
  { label: 'Reportes totales',  value: `${platformStats.totalReports.toLocaleString()}`,  sub: 'Último mes',            trend: 'up',      trendText: '+18% vs mes anterior', color: '#22d3ee' },
  { label: 'Zonas críticas',    value: `${platformStats.criticalZones}`,                   sub: 'Requieren atención',    trend: 'down',    trendText: '2 nuevas esta semana',  color: '#ef4444' },
  { label: 'Usuarios activos',  value: `${platformStats.activeUsers}`,                     sub: 'En los últimos 7 días', trend: 'up',      trendText: '+43 nuevos usuarios',   color: '#8b5cf6' },
  { label: 'Cobertura 4G',      value: `${platformStats.coverage}%`,                       sub: 'Área urbana La Paz',    trend: 'neutral', trendText: 'Meta: 85% para 2026',   color: '#22d3ee' },
]

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const item = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

const AXIS_STYLE = { fill: 'rgba(255,255,255,0.3)', fontSize: 11 }
const GRID_STYLE = { stroke: 'rgba(255,255,255,0.04)', strokeDasharray: '4 4' }

export default function Dashboard() {
  return (
    <section id="dashboard" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <span className="inline-block mb-4 text-xs font-medium tracking-widest uppercase text-violet-400/80 px-3 py-1 rounded-full border border-violet-500/15 bg-violet-500/5">
            Dashboard analítico
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Métricas en tiempo real
          </h2>
          <p className="text-white/45 mt-2 max-w-xl">
            Monitoreo continuo de la calidad de señal, reportes ciudadanos y cobertura geográfica.
          </p>
        </motion.div>

        {/* Stat cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {STATS.map((s) => (
            <motion.div key={s.label} variants={item}>
              <StatCard {...s} />
            </motion.div>
          ))}
        </motion.div>

        {/* Charts grid */}
        <div className="grid lg:grid-cols-3 gap-5">

          {/* Area chart */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 rounded-2xl border border-white/6 bg-white/[0.02] p-6"
          >
            <h3 className="text-sm font-semibold text-white mb-1">Calidad de señal — últimos 7 días</h3>
            <p className="text-xs text-white/35 mb-6">Distribución porcentual diaria por categoría</p>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={weeklyData}>
                <defs>
                  {[
                    { id: 'buena',   color: '#22d3ee' },
                    { id: 'media',   color: '#f59e0b' },
                    { id: 'baja',    color: '#f97316' },
                    { id: 'critica', color: '#ef4444' },
                  ].map(({ id, color }) => (
                    <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor={color} stopOpacity={0.25} />
                      <stop offset="95%" stopColor={color} stopOpacity={0}    />
                    </linearGradient>
                  ))}
                </defs>
                <CartesianGrid {...GRID_STYLE} />
                <XAxis dataKey="day" tick={AXIS_STYLE} axisLine={false} tickLine={false} />
                <YAxis tick={AXIS_STYLE} axisLine={false} tickLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Area type="monotone" dataKey="buena"   name="Buena"   stroke="#22d3ee" fill="url(#buena)"   strokeWidth={2} />
                <Area type="monotone" dataKey="media"   name="Media"   stroke="#f59e0b" fill="url(#media)"   strokeWidth={2} />
                <Area type="monotone" dataKey="baja"    name="Baja"    stroke="#f97316" fill="url(#baja)"    strokeWidth={2} />
                <Area type="monotone" dataKey="critica" name="Crítica" stroke="#ef4444" fill="url(#critica)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Donut chart */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-2xl border border-white/6 bg-white/[0.02] p-6 flex flex-col"
          >
            <h3 className="text-sm font-semibold text-white mb-1">Tipo de señal</h3>
            <p className="text-xs text-white/35 mb-4">Distribución actual en La Paz</p>
            <div className="flex-1 flex items-center justify-center">
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie
                    data={signalDist}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                  >
                    {signalDist.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<ChartTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-2">
              {signalDist.map((d) => (
                <div key={d.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-sm" style={{ background: d.color }} />
                    <span className="text-xs text-white/50">{d.name}</span>
                  </div>
                  <span className="text-xs font-semibold text-white">{d.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Bar chart */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3 rounded-2xl border border-white/6 bg-white/[0.02] p-6"
          >
            <h3 className="text-sm font-semibold text-white mb-1">Reportes por zona</h3>
            <p className="text-xs text-white/35 mb-6">Acumulado mensual — zonas más afectadas</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={zoneReports} barSize={28}>
                <CartesianGrid {...GRID_STYLE} />
                <XAxis dataKey="zone" tick={AXIS_STYLE} axisLine={false} tickLine={false} />
                <YAxis tick={AXIS_STYLE} axisLine={false} tickLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="total" name="Reportes" radius={[6, 6, 0, 0]}>
                  {zoneReports.map((_, i) => {
                    const colors = ['#ef4444', '#f97316', '#f59e0b', '#f59e0b', '#22d3ee', '#22d3ee', '#22d3ee']
                    return <Cell key={i} fill={colors[i] ?? '#22d3ee'} />
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
