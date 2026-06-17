import { TrendingUp, MapPin, Brain } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import StarRating from '../components/StarRating'
import { insightsData } from '../data/mockData'

export default function Insights() {
  const metrics = [
    { label: '触达用户', value: insightsData.reach.value.toLocaleString(), change: insightsData.reach.change },
    { label: '转化率', value: insightsData.conversionRate.value, change: insightsData.conversionRate.change },
    { label: '平均停留', value: '3分42秒', change: '+18.0%' },
    { label: '互动回访', value: '31%', change: '+5.4%' },
  ]

  return (
    <div className="space-y-8">
      <div className="glass-panel p-7">
        <p className="text-sm font-medium text-accent">数据分析</p>
        <h2 className="section-title mt-1">科技感运营仪表盘</h2>
        <p className="mt-2 text-text-secondary">查看用户年龄、停留时间、转化率、热销商品、热门角色与城市故事表现。</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric, i) => (
          <GlassCard key={metric.label} delay={i * 0.1} className="p-6">
            <p className="stat-label">{metric.label}</p>
            <p className="stat-value mt-2">{metric.value}</p>
            <div className="mt-2 flex items-center gap-1 text-sm text-accent"><TrendingUp size={14} />{metric.change}</div>
          </GlassCard>
        ))}
      </div>

      <div className="grid gap-8 xl:grid-cols-2">
        <GlassCard className="p-8">
          <p className="stat-label">热销商品</p>
          <div className="mt-5 space-y-3">{insightsData.popularProducts.map((product, i) => <div key={product} className="flex items-center gap-3 rounded-2xl bg-white/25 p-4"><span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent-soft/50 text-sm font-semibold text-accent">{i + 1}</span><span className="font-medium text-text-primary">{product}</span></div>)}</div>
        </GlassCard>
        <GlassCard className="p-8">
          <div className="flex items-center gap-2"><MapPin size={18} className="text-accent" /><p className="stat-label">热门城市故事</p></div>
          <div className="mt-6 space-y-5">{insightsData.popularLocations.map((loc) => <div key={loc.name} className="flex items-center justify-between rounded-2xl border border-white/20 bg-white/15 p-4"><div><p className="font-medium text-text-primary">{loc.name}</p><StarRating rating={loc.rating} /></div><div className="text-right"><p className="text-2xl font-semibold text-accent">{loc.rating * 20}%</p><p className="text-xs text-text-secondary">偏好热度</p></div></div>)}</div>
        </GlassCard>
      </div>

      <GlassCard className="p-8">
        <div className="flex items-center gap-3"><Brain className="text-accent" /><h3 className="text-xl font-semibold text-text-primary">AI 洞察模块</h3></div>
        <div className="mt-5 grid gap-4 md:grid-cols-2"><p className="rounded-3xl bg-white/25 p-5 leading-7 text-text-primary">上海用户更喜欢徽章产品，建议将城市建筑线稿做成系列化收藏。</p><p className="rounded-3xl bg-white/25 p-5 leading-7 text-text-primary">四川北路访客更喜欢猫咪主题，建议强化阿布与邮政大楼的故事关联。</p></div>
      </GlassCard>
    </div>
  )
}
