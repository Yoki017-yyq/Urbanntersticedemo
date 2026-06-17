import { useState } from 'react'
import { FilePlus2 } from 'lucide-react'
import { creators } from '../../data/demoData'

type Order = { name: string; contact: string; story: string; need: string; status: '待接单' | '创作中' | '已完成' }

export default function CommissionSystem() {
  const [orders, setOrders] = useState<Order[]>([{ name: '林同学', contact: 'lin@example.com', story: '外婆家的旧窗户', need: '希望委托一组猫咪与石库门主题插画', status: '待接单' }])

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setOrders([{ name: String(form.get('name')), contact: String(form.get('contact')), story: String(form.get('story')), need: String(form.get('need')), status: '待接单' }, ...orders])
    event.currentTarget.reset()
  }

  return (
    <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
      <form onSubmit={submit} className="glass-card p-7">
        <div className="flex items-center gap-3"><FilePlus2 className="text-accent" /><h2 className="text-2xl font-semibold text-text-primary">创作者约稿系统</h2></div>
        <div className="mt-6 grid gap-3">
          <input name="name" required placeholder="名称" className="rounded-2xl border border-white/40 bg-white/50 px-4 py-3 outline-none" />
          <input name="contact" required placeholder="联系方式" className="rounded-2xl border border-white/40 bg-white/50 px-4 py-3 outline-none" />
          <textarea name="story" required placeholder="故事内容" className="min-h-24 rounded-2xl border border-white/40 bg-white/50 px-4 py-3 outline-none" />
          <textarea name="need" required placeholder="需求说明" className="min-h-24 rounded-2xl border border-white/40 bg-white/50 px-4 py-3 outline-none" />
          <input type="file" className="rounded-2xl border border-dashed border-accent/30 bg-white/30 px-4 py-3 text-sm" />
          <button className="btn-primary">生成委托订单</button>
        </div>
      </form>
      <div className="space-y-5">
        {creators.map((creator) => <div key={creator.name} className="glass-card p-5"><div className="flex gap-4"><img src={creator.avatar} alt={creator.name} className="h-20 w-20 rounded-3xl object-cover" /><div><h3 className="font-semibold text-text-primary">{creator.name}</h3><p className="mt-1 text-sm text-accent">{creator.status}</p><div className="mt-2 flex flex-wrap gap-2">{creator.style.map((style) => <span key={style} className="tag">{style}</span>)}</div></div></div><div className="mt-4 grid grid-cols-3 gap-2">{creator.portfolio.map((image) => <img key={image} src={image} alt="作品集" className="h-24 rounded-2xl object-cover" />)}</div></div>)}
        <div className="glass-card p-5"><h3 className="font-semibold text-text-primary">委托订单</h3><div className="mt-3 space-y-3">{orders.map((order, index) => <div key={`${order.name}-${index}`} className="rounded-2xl bg-white/35 p-4 text-sm"><div className="flex justify-between"><strong>{order.name}</strong><span className="text-accent">{order.status}</span></div><p className="mt-2 text-text-secondary">{order.need}</p></div>)}</div></div>
      </div>
    </section>
  )
}
