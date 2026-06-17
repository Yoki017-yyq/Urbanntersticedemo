import GlassCard from '../components/GlassCard'
import { localAssets, landmarkImages } from '../data/mockData'

export default function UrbanWindow() {
  return (
    <div className="space-y-8">
      <div className="glass-panel p-7">
        <p className="text-sm font-medium text-accent">首页封面与城市地标</p>
        <h2 className="section-title mt-1">城市记忆之窗</h2>
        <p className="mt-2 text-text-secondary">封面 GIF、数字小猫与四川北路建筑版画统一从 public 目录读取。</p>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
        <GlassCard className="overflow-hidden p-0">
          <div className="relative h-[420px]">
            <img src={localAssets.coverGif} alt="首页封面" className="absolute inset-0 h-full w-full object-cover" onError={(event) => { event.currentTarget.style.display = 'none' }} />
          </div>
        </GlassCard>
        <GlassCard className="p-6">
          <img src={localAssets.cat} alt="数字形象" className="h-[420px] w-full rounded-3xl object-cover" onError={(event) => { event.currentTarget.style.display = 'none' }} />
        </GlassCard>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {landmarkImages.map((src) => (
          <GlassCard key={src} className="overflow-hidden p-0">
            <img src={src} alt="四川北路建筑" className="h-60 w-full object-cover" onError={(event) => { event.currentTarget.style.display = 'none' }} />
          </GlassCard>
        ))}
      </div>
    </div>
  )
}
