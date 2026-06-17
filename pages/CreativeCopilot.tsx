import { Sparkles, TrendingUp, Lightbulb } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import { hotTopics, aiRecommendations } from '../data/mockData'

export default function CreativeCopilot() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-accent">AI创作中心</p>
        <h2 className="section-title mt-1">我的IP</h2>
        <p className="mt-2 text-text-secondary">输入城市记忆和创作方向，让阿布帮你整理灵感、补全故事框架与商品概念。</p>
      </div>

      <GlassCard className="p-10" delay={0.1}>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-light">
            <Sparkles size={22} className="text-white" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-text-primary">本周热门主题</h3>
            <p className="text-sm text-text-secondary">近期适合创作和传播的方向</p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {hotTopics.map((topic, i) => (
            <div key={topic} className="group rounded-2xl border border-white/30 bg-white/20 p-6 transition-all duration-500 hover:border-accent/30 hover:bg-white/40">
              <TrendingUp size={18} className="text-accent opacity-60 transition-opacity group-hover:opacity-100" />
              <p className="mt-4 font-medium text-text-primary">{topic}</p>
              <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/30"><div className="h-full rounded-full bg-gradient-to-r from-accent to-accent-light transition-all duration-700" style={{ width: `${85 - i * 12}%` }} /></div>
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="grid gap-8 lg:grid-cols-2">
        <GlassCard className="p-8" delay={0.2}>
          <div className="flex items-center gap-3"><Lightbulb size={20} className="text-accent" /><h3 className="text-lg font-semibold text-text-primary">AI 推荐方向</h3></div>
          <p className="mt-2 text-sm text-text-secondary">适合下一阶段扩展的创作主题</p>
          <div className="mt-6 space-y-4">
            {aiRecommendations.map((rec, i) => <div key={rec} className="flex items-center gap-4 rounded-2xl border border-white/30 bg-white/20 p-5 transition-all hover:bg-white/40"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft/50 text-sm font-semibold text-accent">{i + 1}</span><div><p className="font-medium text-text-primary">{rec}</p><p className="text-xs text-text-secondary">适合城市故事、商品和展陈联动</p></div></div>)}
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col justify-between p-8" delay={0.3}>
          <div>
            <h3 className="text-lg font-semibold text-text-primary">创作日志</h3>
            <p className="mt-2 text-sm text-text-secondary">记录今天的灵感与观察</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-white/30 bg-white/20 p-5"><p className="text-xs text-text-secondary">今天，14:32</p><p className="mt-2 text-sm text-text-primary">发现四川北路老商厦的窗影很适合做系列版画。</p></div>
              <div className="rounded-2xl border border-white/30 bg-white/20 p-5"><p className="text-xs text-text-secondary">昨天，21:15</p><p className="mt-2 text-sm text-text-primary">一位访客问起甜爱路的留言墙，适合做新的故事章节。</p></div>
            </div>
          </div>
          <button className="btn-secondary mt-6 w-full">新增灵感</button>
        </GlassCard>
      </div>
    </div>
  )
}
