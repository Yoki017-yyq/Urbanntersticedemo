import GlassCard from '../components/GlassCard'

export default function Settings() {
  const settings = [
    { label: 'Alliance Name', value: 'Tongji Cat Alliance' },
    { label: 'Primary Location', value: 'Sichuan North Road' },
    { label: 'Agent Language', value: 'Mandarin + English' },
    { label: 'Notification', value: 'Enabled' },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h2 className="section-title">Settings</h2>
        <p className="mt-2 text-text-secondary">Configure your City Memory OS experience</p>
      </div>

      <GlassCard className="max-w-2xl p-8" delay={0.1}>
        <div className="space-y-6">
          {settings.map((setting) => (
            <div key={setting.label} className="flex items-center justify-between border-b border-white/20 pb-4 last:border-0">
              <p className="text-sm font-medium text-text-secondary">{setting.label}</p>
              <p className="text-sm font-medium text-text-primary">{setting.value}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}
