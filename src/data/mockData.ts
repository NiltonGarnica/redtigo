export type SignalQuality = 'good' | 'medium' | 'poor' | 'critical'
export type SignalType = '4G' | '3G' | '2G' | 'Sin señal'

export interface Report {
  id: number
  lat: number
  lng: number
  zone: string
  quality: SignalQuality
  signal: SignalType
  speed: number
  time: string
  reports: number
  description: string
}

export const QUALITY_CONFIG: Record<
  SignalQuality,
  { label: string; color: string; bg: string; border: string; tailwind: string }
> = {
  good: {
    label: 'Buena',
    color: '#22d3ee',
    bg: 'rgba(34,211,238,0.08)',
    border: 'rgba(34,211,238,0.25)',
    tailwind: 'text-cyan-400',
  },
  medium: {
    label: 'Media',
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.08)',
    border: 'rgba(245,158,11,0.25)',
    tailwind: 'text-amber-400',
  },
  poor: {
    label: 'Baja',
    color: '#f97316',
    bg: 'rgba(249,115,22,0.08)',
    border: 'rgba(249,115,22,0.25)',
    tailwind: 'text-orange-400',
  },
  critical: {
    label: 'Crítica',
    color: '#ef4444',
    bg: 'rgba(239,68,68,0.08)',
    border: 'rgba(239,68,68,0.25)',
    tailwind: 'text-red-400',
  },
}

export const reports: Report[] = [
  { id: 1,  lat: -16.4963, lng: -68.1381, zone: 'Miraflores',       quality: 'good',     signal: '4G',        speed: 45.2, time: '14:32', reports: 3,  description: 'Excelente cobertura en zona residencial' },
  { id: 2,  lat: -16.5083, lng: -68.1232, zone: 'Sopocachi',        quality: 'medium',   signal: '4G',        speed: 18.7, time: '13:15', reports: 7,  description: 'Señal estable pero intermitente en horas pico' },
  { id: 3,  lat: -16.4980, lng: -68.1494, zone: 'Centro',           quality: 'critical', signal: 'Sin señal', speed: 0.0,  time: '12:45', reports: 21, description: 'Sin cobertura en el mercado central' },
  { id: 4,  lat: -16.5310, lng: -68.1068, zone: 'Obrajes',          quality: 'good',     signal: '4G',        speed: 52.1, time: '15:20', reports: 2,  description: 'Señal estable y rápida en av. principal' },
  { id: 5,  lat: -16.5412, lng: -68.0831, zone: 'Calacoto',         quality: 'good',     signal: '4G',        speed: 67.3, time: '16:05', reports: 1,  description: 'Mejor zona de conectividad de La Paz' },
  { id: 6,  lat: -16.5434, lng: -68.0750, zone: 'San Miguel',       quality: 'good',     signal: '4G',        speed: 61.8, time: '11:30', reports: 2,  description: 'Zona de alta demanda bien atendida' },
  { id: 7,  lat: -16.4693, lng: -68.1211, zone: 'Villa Fátima',     quality: 'poor',     signal: '3G',        speed: 4.2,  time: '09:20', reports: 15, description: 'Cobertura limitada en zona comercial' },
  { id: 8,  lat: -16.5028, lng: -68.1764, zone: 'El Alto',          quality: 'critical', signal: '2G',        speed: 0.8,  time: '08:15', reports: 34, description: 'Alta densidad poblacional sin cobertura 4G' },
  { id: 9,  lat: -16.5642, lng: -68.0671, zone: 'Achumani',         quality: 'medium',   signal: '4G',        speed: 22.5, time: '17:40', reports: 6,  description: 'Cobertura irregular en zona periurbana' },
  { id: 10, lat: -16.5563, lng: -68.0837, zone: 'Cota Cota',        quality: 'good',     signal: '4G',        speed: 38.9, time: '14:55', reports: 4,  description: 'Buena señal en zona universitaria UMSA' },
  { id: 11, lat: -16.5500, lng: -68.0960, zone: 'Irpavi',           quality: 'medium',   signal: '4G',        speed: 25.4, time: '10:10', reports: 8,  description: 'Señal variable por la topografía' },
  { id: 12, lat: -16.5014, lng: -68.1340, zone: 'San Pedro',        quality: 'poor',     signal: '3G',        speed: 5.8,  time: '11:45', reports: 12, description: 'Interferencia en zona de alta densidad' },
  { id: 13, lat: -16.4850, lng: -68.1291, zone: 'Miraflores Alto',  quality: 'medium',   signal: '3G',        speed: 14.2, time: '13:30', reports: 9,  description: 'Cortes frecuentes por orografía urbana' },
  { id: 14, lat: -16.4855, lng: -68.1480, zone: 'Tembladerani',     quality: 'poor',     signal: '3G',        speed: 3.1,  time: '07:50', reports: 18, description: 'Zona residencial sin inversión reciente' },
  { id: 15, lat: -16.5056, lng: -68.1476, zone: 'Max Paredes',      quality: 'critical', signal: '2G',        speed: 0.5,  time: '12:00', reports: 28, description: 'Alta concentración comercial sin 4G' },
  { id: 16, lat: -16.5200, lng: -68.1200, zone: 'Sopocachi Norte',  quality: 'good',     signal: '4G',        speed: 41.0, time: '16:30', reports: 3,  description: 'Zona gastronómica con buena señal' },
  { id: 17, lat: -16.5150, lng: -68.1350, zone: 'Barrio Gráfico',   quality: 'poor',     signal: '3G',        speed: 6.3,  time: '15:10', reports: 11, description: 'Cobertura deficiente en zona residencial' },
  { id: 18, lat: -16.4750, lng: -68.1400, zone: 'Ciudad Satélite',  quality: 'critical', signal: 'Sin señal', speed: 0.0,  time: '08:45', reports: 25, description: 'Sin señal en toda la zona norte' },
  { id: 19, lat: -16.5600, lng: -68.1000, zone: 'Bella Vista',      quality: 'medium',   signal: '4G',        speed: 20.1, time: '14:20', reports: 7,  description: 'Señal débil por distancia a antena' },
  { id: 20, lat: -16.5100, lng: -68.0900, zone: 'Mallasa',          quality: 'good',     signal: '4G',        speed: 55.7, time: '11:00', reports: 2,  description: 'Zona turística con excelente señal' },
  { id: 21, lat: -16.5250, lng: -68.1150, zone: 'Seguencoma',       quality: 'medium',   signal: '4G',        speed: 28.3, time: '13:45', reports: 5,  description: 'Cobertura media en zona residencial alta' },
  { id: 22, lat: -16.4900, lng: -68.1600, zone: 'Villa Copacabana', quality: 'poor',     signal: '2G',        speed: 1.2,  time: '09:30', reports: 19, description: 'Zona periférica con mínima infraestructura' },
  { id: 23, lat: -16.5350, lng: -68.0700, zone: 'San Miguel Sur',   quality: 'good',     signal: '4G',        speed: 70.2, time: '15:50', reports: 1,  description: 'Zona premium con máxima cobertura disponible' },
  { id: 24, lat: -16.5080, lng: -68.1700, zone: 'El Alto Sur',      quality: 'critical', signal: '2G',        speed: 0.9,  time: '07:30', reports: 31, description: 'Alta densidad sin mejoras en infraestructura' },
  { id: 25, lat: -16.4650, lng: -68.1100, zone: 'Pampahasi',        quality: 'poor',     signal: '3G',        speed: 7.5,  time: '10:40', reports: 16, description: 'Colina alta con obstrucción de señal' },
]

export const weeklyData = [
  { day: 'Lun', buena: 65, media: 20, baja: 10, critica: 5 },
  { day: 'Mar', buena: 58, media: 22, baja: 14, critica: 6 },
  { day: 'Mié', buena: 70, media: 18, baja: 8,  critica: 4 },
  { day: 'Jue', buena: 55, media: 25, baja: 15, critica: 5 },
  { day: 'Vie', buena: 48, media: 28, baja: 16, critica: 8 },
  { day: 'Sáb', buena: 72, media: 16, baja: 9,  critica: 3 },
  { day: 'Dom', buena: 80, media: 12, baja: 6,  critica: 2 },
]

export const zoneReports = [
  { zone: 'El Alto',      total: 65 },
  { zone: 'Max Paredes',  total: 28 },
  { zone: 'Centro',       total: 21 },
  { zone: 'Villa Fátima', total: 15 },
  { zone: 'Sopocachi',    total: 13 },
  { zone: 'Obrajes',      total: 8  },
  { zone: 'Calacoto',     total: 3  },
]

export const signalDist = [
  { name: '4G LTE',    value: 38, color: '#22d3ee' },
  { name: '3G HSPA',   value: 28, color: '#8b5cf6' },
  { name: '2G EDGE',   value: 22, color: '#f59e0b' },
  { name: 'Sin señal', value: 12, color: '#ef4444' },
]

export const platformStats = {
  totalReports: 1284,
  criticalZones: 8,
  activeUsers: 347,
  coverage: 68,
}
