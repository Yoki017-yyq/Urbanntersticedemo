import { useRef, useState } from 'react'
import { Sparkles, PenLine, ImageUp } from 'lucide-react'
import { generateCityStory } from '../../lib/doubao'

export default function StoryLabEditor() {
  const [ipName, setIpName] = useState('阿布')
  const [location, setLocation] = useState('四川北路')
  const [materialText, setMaterialText] = useState('我上传了一张九州商厦的建筑图，希望写成一个温暖的街区故事。')
  const [target, setTarget] = useState('用于线下互动售卖墙与城市故事播放')
  const [story, setStory] = useState('点击“生成故事”，阿布会把你的素材整理成一段可展示的城市故事。')
  const [loading, setLoading] = useState(false)
  const [uploadedNames, setUploadedNames] = useState<string[]>([])
  const fileRef = useRef<HTMLInputElement | null>(null)

  const onUpload = async (files: FileList | null) => {
    if (!files?.length) return
    const names = Array.from(files).map((file) => file.name)
    setUploadedNames(names)
    setMaterialText((prev) => `${prev}\n已上传素材：${names.join('、')}`)
  }

  const createStory = async () => {
    setLoading(true)
    const result = await generateCityStory({
      ipName,
      location,
      materialText: [materialText, uploadedNames.length ? `素材文件：${uploadedNames.join('、')}` : ''].filter(Boolean).join('\n'),
      target,
    })
    setStory(result)
    setLoading(false)
  }

  return (
    <section className="grid gap-6 xl:grid-cols-[1fr_1.1fr]">
      <div className="glass-card p-7">
        <div className="flex items-center gap-3"><PenLine className="text-accent" /><h2 className="text-2xl font-semibold text-text-primary">城市故事编辑器</h2></div>
        <p className="mt-3 text-sm text-text-secondary">支持实时上传图片、文本素材，并调用豆包 API 创作故事。</p>
        <div className="mt-6 space-y-4">
          <input value={ipName} onChange={(e) => setIpName(e.target.value)} className="w-full rounded-2xl border border-white/40 bg-white/50 px-4 py-3 outline-none" placeholder="IP 名称" />
          <input value={location} onChange={(e) => setLocation(e.target.value)} className="w-full rounded-2xl border border-white/40 bg-white/50 px-4 py-3 outline-none" placeholder="城市地点" />
          <textarea value={materialText} onChange={(e) => setMaterialText(e.target.value)} className="min-h-40 w-full rounded-3xl border border-white/40 bg-white/50 px-4 py-3 outline-none" placeholder="粘贴素材说明或故事要点" />
          <input value={target} onChange={(e) => setTarget(e.target.value)} className="w-full rounded-2xl border border-white/40 bg-white/50 px-4 py-3 outline-none" placeholder="创作目标" />
          <input ref={fileRef} type="file" multiple accept="image/*,.txt,.md,.pdf" onChange={(e) => onUpload(e.target.files)} className="hidden" />
          <button onClick={() => fileRef.current?.click()} className="btn-secondary inline-flex items-center gap-2"><ImageUp size={16} />实时上传素材</button>
          <div className="rounded-3xl border border-dashed border-accent/30 bg-accent-soft/10 p-4 text-sm text-text-secondary">拖拽上传区已预留，当前可先通过按钮上传本地图片、文本或 PDF 资料。</div>
          <button onClick={createStory} className="btn-primary inline-flex items-center gap-2"><Sparkles size={16} />{loading ? '阿布正在生成...' : '调用 API 创作故事'}</button>
        </div>
      </div>
      <div className="glass-card p-7">
        <p className="text-sm font-medium text-accent">实时生成结果</p>
        <h3 className="mt-2 text-2xl font-semibold text-text-primary">故事预览</h3>
        <div className="mt-5 rounded-[28px] bg-white/30 p-6 leading-8 text-text-primary whitespace-pre-line min-h-80">{story}</div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-white/30 p-4"><p className="text-xs text-text-secondary">IP</p><p className="font-medium text-text-primary">{ipName}</p></div>
          <div className="rounded-2xl bg-white/30 p-4"><p className="text-xs text-text-secondary">地点</p><p className="font-medium text-text-primary">{location}</p></div>
        </div>
      </div>
    </section>
  )
}
