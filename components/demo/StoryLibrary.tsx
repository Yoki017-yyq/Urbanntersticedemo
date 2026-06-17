import { useMemo, useState } from 'react'
import { BookOpen, Play } from 'lucide-react'
import { stories } from '../../data/demoData'

function speak(text: string) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'zh-CN'
  window.speechSynthesis.speak(utterance)
}

export default function StoryLibrary() {
  const [query, setQuery] = useState('讲一个四川北路的故事')
  const [selected, setSelected] = useState(stories[0])
  const [galleryIndex, setGalleryIndex] = useState(0)

  const matchedStory = useMemo(() => stories.find((item) => query.includes(item.district) || item.keywords.some((keyword) => query.includes(keyword))) ?? stories[0], [query])

  const matchStory = () => {
    setSelected(matchedStory)
    setGalleryIndex(0)
    speak(`${matchedStory.title}。${matchedStory.content}`)
  }

  return (
    <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <div className="glass-card p-6">
        <div className="flex items-center gap-3"><BookOpen className="text-accent" /><h2 className="text-2xl font-semibold text-text-primary">城市故事播放</h2></div>
        <p className="mt-3 text-sm leading-6 text-text-secondary">故事内容由 JSON 管理，用户说出地点或关键词后，系统自动匹配并播放，并弹出建筑素材插图。</p>
        <div className="mt-6 flex gap-2"><input value={query} onChange={(event) => setQuery(event.target.value)} className="min-w-0 flex-1 rounded-2xl border border-white/40 bg-white/50 px-4 text-sm outline-none" /><button onClick={matchStory} className="btn-primary inline-flex items-center gap-2"><Play size={16} />播放</button></div>
        <div className="mt-5 flex flex-wrap gap-2">{selected.keywords.map((keyword) => <span key={keyword} className="tag">{keyword}</span>)}</div>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {[selected.image, selected.image, selected.image].map((image, index) => <button key={`${image}-${index}`} onClick={() => setGalleryIndex(index)} className={`overflow-hidden rounded-2xl border transition ${galleryIndex === index ? 'border-accent/40 ring-2 ring-accent/20' : 'border-white/30'}`}><img src={image} alt={selected.title} className="h-20 w-full object-cover" /></button>)}
        </div>
      </div>
      <article className="glass-card p-7">
        <p className="text-sm text-accent">{selected.district}</p>
        <h3 className="mt-2 text-3xl font-semibold text-text-primary">{selected.title}</h3>
        <p className="mt-2 text-sm text-text-secondary">作者：{selected.author}</p>
        <p className="mt-6 text-lg leading-9 text-text-primary">{selected.content}</p>
        <img src={selected.image} alt={selected.title} className="mt-6 h-72 w-full rounded-[28px] object-cover shadow-xl" />
      </article>
    </section>
  )
}
