import { useState } from 'react'
import { Lightbulb } from 'lucide-react'
import { analyzeInspiration } from '../../lib/doubao'

export default function InspirationCollector() {
  const [text, setText] = useState('我最近经过四川北路，看到一个旧窗户，想做一个猫咪IP故事。')
  const [result, setResult] = useState('关键词：雨天、窗户、归家、童年、虹口。\n故事方向：城市记忆、成长故事、人与街区。\n创作建议：建议调研老弄堂窗户、街角商店与居民日常，整理成插画参考。')
  const [loading, setLoading] = useState(false)

  const analyze = async () => {
    setLoading(true)
    const reply = await analyzeInspiration(text)
    setResult(reply)
    setLoading(false)
  }

  return (
    <section className="glass-card p-7">
      <div className="flex items-center gap-3"><Lightbulb className="text-accent" /><h2 className="text-2xl font-semibold text-text-primary">创作灵感收集器</h2></div>
      <p className="mt-3 text-sm text-text-secondary">AI 只做关键词整理、方向建议和调研提示，不生成图片，也不替代创作者完成最终作品。</p>
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <textarea value={text} onChange={(event) => setText(event.target.value)} className="min-h-56 rounded-3xl border border-white/40 bg-white/50 p-5 leading-7 outline-none" />
        <div className="min-h-56 whitespace-pre-line rounded-3xl border border-white/40 bg-white/35 p-5 leading-8 text-text-primary">{loading ? '阿布正在帮你整理灵感……' : result}</div>
      </div>
      <button onClick={analyze} className="btn-primary mt-5">分析灵感</button>
    </section>
  )
}
