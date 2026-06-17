import { motion } from 'framer-motion'
import { Eye, ShoppingBag, MapPin, Clock, MousePointerClick, ArrowUpRight } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import CatAvatar from '../components/CatAvatar'
import { creatorInfo, dashboardStats, urbanWindows, cityHeatmap, localAssets } from '../data/mockData'

export default function Dashboard() {
  const stats = [
    { label: '今日销量', value: dashboardStats.sales.toString(), icon: ShoppingBag, suffix: '件商品' },
    { label: '访客人数', value: dashboardStats.reach.toString(), icon: Eye, suffix: '位路人' },
    { label: '平均停留时间', value: dashboardStats.dwellTime, icon: Clock, suffix: '单次互动' },
    { label: '互动次数', value: dashboardStats.engagement.toString(), icon: MousePointerClick, suffix: '次触达' },
  ]

  return (
    <div className="space-y-7">
      <section className="glass-panel relative overflow-hidden p-7 md:p-9">
        <div className="absolute right-8 top-8 hidden h-56 w-56 rounded-full border border-[#4CC9F0]/20 md:block" />
        <div className="grid items-center gap-8 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <p className="text-sm font-medium text-accent">City Memory Window · 城市记忆之窗</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-tight text-text-primary md:text-6xl">
                上午好，{creatorInfo.alliance}
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-text-secondary">
                今天有 <span className="font-semibold text-text-primary">124</span> 位路人阅读了你的城市故事。AI 正在把原创 IP、四川北路建筑记忆与商品运营数据连接起来。
              </p>
              <div className="mt-5 flex items-center gap-2 text-text-secondary">
                <MapPin size={16} className="text-accent" />
                <span>当前投放地点：<span className="font-medium text-text-primary">{creatorInfo.location}</span></span>
              </div>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat, i) => (
                <GlassCard key={stat.label} delay={0.1 + i * 0.08} className="p-5">
                  <stat.icon size={20} className="mb-3 text-accent" strokeWidth={1.5} />
                  <p className="text-2xl font-semibold tracking-tight text-text-primary md:text-3xl">{stat.value}</p>
                  <p className="mt-1 text-sm font-medium text-text-secondary">{stat.label}</p>
                  <p className="mt-0.5 text-xs text-text-secondary/60">{stat.suffix}</p>
                </GlassCard>
              ))}
            </div>
          </div>

          <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-[36px] border border-white/40 bg-white/25 p-4 backdrop-blur-glass">
            <img src={localAssets.coverGif} alt="AI 数字小猫封面" className="absolute inset-0 h-full w-full object-cover opacity-90" onError={(event) => { event.currentTarget.style.display = 'none' }} />
            <div className="relative z-10"><CatAvatar size="xl" /></div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <GlassCard className="relative overflow-hidden p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-accent">城市地图热力图</p>
              <h3 className="mt-1 text-2xl font-semibold text-text-primary">上海街区偏好网络</h3>
            </div>
            <span className="rounded-full border border-white/40 bg-white/30 px-3 py-1 text-xs text-text-secondary">实时同步</span>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-5">
            {cityHeatmap.map((area) => (
              <div key={area.name} className="relative rounded-3xl border border-white/40 bg-white/25 p-4">
                <div className="mb-5 h-24 rounded-2xl bg-gradient-to-t from-[#56E39F]/20 to-[#4CC9F0]/10" style={{ opacity: area.heat / 100 }} />
                <p className="font-semibold text-text-primary">{area.name}</p>
                <p className="mt-1 text-xs text-text-secondary">{area.preference}</p>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/40"><div className="h-full rounded-full bg-gradient-to-r from-[#4CC9F0] to-[#56E39F]" style={{ width: `${area.heat}%` }} /></div>
              </div>
            ))}
          </div>
        </GlassCard>

        <div className="space-y-4">
          {urbanWindows.slice(0, 3).map((window, i) => (
            <GlassCard key={window.id} delay={0.2 + i * 0.08} className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-text-primary">{window.location}</h3>
                  <div className="mt-1 flex items-center gap-2"><div className={`h-2 w-2 rounded-full ${window.status === '在线' ? 'animate-pulse-soft bg-accent' : 'bg-text-secondary/30'}`} /><span className="text-sm text-text-secondary">{window.status}</span></div>
                </div>
                <ArrowUpRight size={18} className="text-text-secondary/40" />
              </div>
              <p className="mt-4 text-sm leading-6 text-text-secondary">{window.currentActivity}</p>
              <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
                <div><p className="font-medium text-text-primary">{window.visitors}</p><p className="text-xs text-text-secondary">访客</p></div>
                <div><p className="font-medium text-text-primary">{window.interactions}</p><p className="text-xs text-text-secondary">互动</p></div>
                <div><p className="font-medium text-text-primary">{window.productsSold}</p><p className="text-xs text-text-secondary">售出</p></div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  )
}
