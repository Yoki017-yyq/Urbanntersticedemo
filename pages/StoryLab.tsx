import { useState } from 'react'
import { BookOpen, Sparkles } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import StoryLabEditor from '../components/demo/StoryLabEditor'
import { cityStories, generatedContent } from '../data/mockData'

export default function StoryLab() {
  const [selectedStory, setSelectedStory] = useState(cityStories[0])

  return (
    <div className="space-y-8">
      <div>
        <h2 className="section-title">城市故事</h2>
        <p className="mt-2 text-text-secondary">实时上传城市素材，并通过豆包 API 生成故事、脚本、活动文案与商品概念。</p>
      </div>

      <StoryLabEditor />

      <div className="grid gap-8 lg:grid-cols-2">
        <GlassCard className="p-8" delay={0.1}>
          <h3 className="text-lg font-semibold text-text-primary">已上传素材类型</h3>
          <p className="mt-2 text-sm text-text-secondary">支持 IP 图片、商品图、建筑图、用户故事文本等内容。</p>
          <div className="mt-6 space-y-4">
            {[{ label: 'IP形象', icon: Sparkles }, { label: '商品图片', icon: BookOpen }, { label: '创作者故事', icon: BookOpen }].map(({ label, icon: Icon }) => <div key={label} className="flex items-center gap-4 rounded-2xl border border-dashed border-accent/30 bg-accent-soft/10 p-5"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/50"><Icon size={20} className="text-accent" /></div><div><p className="font-medium text-text-primary">{label}</p><p className="text-xs text-text-secondary">可在上方编辑器实时上传</p></div></div>)}
          </div>
        </GlassCard>

        <GlassCard className="p-8" delay={0.2}>
          <h3 className="text-lg font-semibold text-text-primary">推荐城市故事</h3>
          <p className="mt-2 text-sm text-text-secondary">系统根据地点和关键词推荐故事方向</p>
          <div className="mt-6 space-y-3">
            {cityStories.map((story) => <button key={story} onClick={() => setSelectedStory(story)} className={`w-full rounded-2xl border p-4 text-left transition-all duration-300 ${selectedStory === story ? 'border-accent/40 bg-accent-soft/30 shadow-lg' : 'border-white/30 bg-white/20 hover:bg-white/40'}`}><p className="font-medium text-text-primary">{story}</p><p className="mt-1 text-xs text-text-secondary">{story === selectedStory ? '当前选择' : '点击预览'}</p></button>)}
          </div>
        </GlassCard>
      </div>

      <div>
        <h3 className="mb-4 text-lg font-semibold text-text-primary">生成内容类型</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {generatedContent.map((content, i) => <GlassCard key={content.type} delay={0.3 + i * 0.1} className="p-6"><div className="mb-3 h-1 w-8 rounded-full bg-gradient-to-r from-accent to-accent-light" /><h4 className="font-semibold text-text-primary">{content.type}</h4><p className="mt-3 line-clamp-3 text-sm text-text-secondary">{content.preview}</p><button className="mt-4 text-sm font-medium text-accent transition-colors hover:text-accent-light">查看完整内容 →</button></GlassCard>)}
        </div>
      </div>
    </div>
  )
}
