import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

// Données d'exemple à remplacer par les statistiques mensuelles réelles de Pix'nMotion
const data = [
  { name: 'Jan', total: 4 },
  { name: 'Fév', total: 6 },
  { name: 'Mar', total: 5 },
  { name: 'Avr', total: 8 },
  { name: 'Mai', total: 7 },
  { name: 'Juin', total: 11 },
  { name: 'Juil', total: 9 },
  { name: 'Août', total: 8 },
  { name: 'Sep', total: 10 },
  { name: 'Oct', total: 7 },
  { name: 'Nov', total: 6 },
  { name: 'Déc', total: 9 },
]

export function Overview() {
  return (
    <ResponsiveContainer width='100%' height={350}>
      <BarChart data={data}>
        <XAxis
          dataKey='name'
          stroke='#888888'
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          direction='ltr'
          stroke='#888888'
          fontSize={12}
          tickLine={false}
          axisLine={false}
          allowDecimals={false}
        />
        <Tooltip
          cursor={{ fill: 'hsl(var(--muted))', opacity: 0.35 }}
          formatter={(value: number) => [`${value} projets`, 'Réalisations']}
          contentStyle={{
            backgroundColor: 'hsl(var(--popover))',
            borderColor: 'hsl(var(--border))',
            borderRadius: '0.5rem',
            fontSize: '0.875rem',
          }}
        />
        <Bar
          dataKey='total'
          fill='currentColor'
          radius={[4, 4, 0, 0]}
          className='fill-primary'
        />
      </BarChart>
    </ResponsiveContainer>
  )
}