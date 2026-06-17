import { Volume2, Pencil, RefreshCw } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import CatAvatar from '../components/CatAvatar'
import { creatorInfo, localAssets } from '../data/mockData'

const views = [
  { label: '左视图', src: localAssets.catLeft },
  { label: '正视图', src: localAssets.catFront },
  { label: '右视图', src: localAssets.catRight },
]

export default function CreatorAgent() {
  return (
    <div className="space-y-8">
      <div className="glass-panel p-7">
        <p className="text-sm font-medium text-accent">数字形象中心</p>
        <h2 className="section-title mt-1">AI 数字小猫阿布</h2>
        <p className="mt-2 text-text-secondary">生成并调试 IP 的性格、声音、说话风格、动作风格与情绪表现。</p>
      </div>

      <div className="grid items-start gap-8 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="glass-panel flex items-center justify-center py-8"><CatAvatar size="xl" /></div>
        <div className="space-y-6">
          <GlassCard className="p-8">
            <p className="text-sm font-medium text-text-secondary">形象名称</p>
            <h3 className="mt-1 text-3xl font-semibold text-text-primary">{creatorInfo.agentName}</h3>
            <div className="mt-8 space-y-6">
              <div><p className="text-sm font-medium text-text-secondary">性格标签</p><div className="mt-3 flex flex-wrap gap-2">{creatorInfo.personality.map((trait) => <span key={trait} className="tag">{trait}</span>)}</div></div>
              <div><p className="text-sm font-medium text-text-secondary">说话风格</p><div className="mt-3 flex flex-wrap gap-2">{creatorInfo.speakingStyle.map((style) => <span key={style} className="tag">{style}</span>)}</div></div>
              <div><p className="text-sm font-medium text-text-secondary">当前状态</p><div className="mt-3 flex items-center gap-3"><div className="flex items-center gap-2 rounded-2xl border border-accent/30 bg-accent-soft/30 px-4 py-2"><div className="h-2.5 w-2.5 animate-pulse-soft rounded-full bg-accent" /><span className="text-sm font-medium text-text-primary">{creatorInfo.status}</span></div><span className="text-sm text-text-secondary">{creatorInfo.statusDetail}</span></div></div>
            </div>
          </GlassCard>
          <div className="grid gap-4 sm:grid-cols-3">{views.map((view) => <GlassCard key={view.label} className="p-4 text-center"><div className="h-40 rounded-3xl bg-white/25 p-3"><img src={view.src} alt={view.label} className="h-full w-full object-contain" onError={(event) => { event.currentTarget.style.display = 'none' }} /></div><p className="mt-3 text-sm font-medium text-text-primary">{view.label}</p></GlassCard>)}</div>
          <div className="flex flex-wrap gap-3"><button className="btn-primary flex items-center gap-2"><Volume2 size={16} />试听声音</button><button className="btn-secondary flex items-center gap-2"><Pencil size={16} />调整性格</button><button className="btn-secondary flex items-center gap-2"><RefreshCw size={16} />重新生成形象</button></div>
        </div>
      </div>
    </div>
  )
}
