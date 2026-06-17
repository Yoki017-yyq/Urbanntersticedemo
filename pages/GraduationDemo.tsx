import DigitalWindow from '../components/demo/DigitalWindow'
import AbuChat from '../components/demo/AbuChat'
import StoryLibrary from '../components/demo/StoryLibrary'
import InspirationCollector from '../components/demo/InspirationCollector'
import CommissionSystem from '../components/demo/CommissionSystem'
import GestureProductShowcase from '../components/demo/GestureProductShowcase'
import { landmarkImages } from '../data/demoData'

export default function GraduationDemo() {
  return (
    <div className="space-y-8">
      <DigitalWindow />

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-card p-7">
          <p className="text-sm font-medium text-accent">项目理念</p>
          <h2 className="mt-2 text-3xl font-semibold text-text-primary">AI 辅助创意产生，而不是替代创作者</h2>
          <p className="mt-4 leading-8 text-text-secondary">阿布负责收集故事、整理灵感、推荐参考内容并陪伴互动。最终作品仍由创作者完成，让街区文化、原创 IP 与路人记忆在一扇数字窗口中相遇。</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-4">{['收集故事', '整理灵感', '推荐参考', '陪伴互动'].map((item) => <div key={item} className="rounded-3xl bg-white/35 p-4 text-center text-sm font-medium text-text-primary">{item}</div>)}</div>
        </div>
        <AbuChat />
      </section>

      <StoryLibrary />
      <InspirationCollector />
      <GestureProductShowcase />
      <CommissionSystem />

      <section className="glass-card p-7">
        <p className="text-sm font-medium text-accent">城市地标库</p>
        <h2 className="mt-2 text-2xl font-semibold text-text-primary">四川北路建筑版画参考</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3 xl:grid-cols-4">{landmarkImages.map((item) => <div key={item.name} className="overflow-hidden rounded-3xl bg-white/35"><img src={item.image} alt={item.name} className="h-44 w-full object-cover" /><p className="p-4 text-sm font-medium text-text-primary">{item.name}</p></div>)}</div>
      </section>
    </div>
  )
}
