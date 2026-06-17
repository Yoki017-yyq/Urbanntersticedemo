import { motion } from 'framer-motion'
import { useState } from 'react'
import { Sparkles } from 'lucide-react'
import { demoProducts, stories } from '../../data/demoData'

export default function DigitalWindow() {
  const [open, setOpen] = useState(false)

  return (
    <section className="glass-panel relative overflow-hidden p-6 md:p-10">
      <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(#111827_1px,transparent_1px),linear-gradient(90deg,#111827_1px,transparent_1px)] [background-size:64px_64px]" />
      <div className="relative z-10 flex flex-col gap-8 xl:flex-row xl:items-center">
        <div className="flex-1">
          <p className="text-sm font-medium text-accent">从生活的窗，到展示的窗，再到连接的窗</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-text-primary md:text-6xl">城市记忆之窗</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-text-secondary">嵌入街道的数字创作者窗口，连接城市记忆、原创 IP、路人用户与文创商品。</p>
          <button onClick={() => setOpen(true)} className="btn-primary mt-8 inline-flex items-center gap-2"><Sparkles size={18} />打开窗户</button>
        </div>

        <div className="relative mx-auto h-[520px] w-full max-w-[520px] perspective-1000">
          <div className="absolute inset-x-8 top-10 h-[430px] rounded-[36px] border-[12px] border-[#D8C7A8]/70 bg-[#E9D9BE]/40 shadow-2xl backdrop-blur-xl" />
          <motion.div animate={open ? { rotateX: -64, y: -58 } : { rotateX: 0, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="absolute left-14 right-14 top-2 h-24 origin-bottom rounded-t-[32px] border border-white/40 bg-white/50 shadow-xl backdrop-blur-glass" />
          <motion.div animate={open ? { rotateX: 72, y: 70 } : { rotateX: 0, y: 0 }} transition={{ delay: 0.25, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="absolute bottom-12 left-12 right-12 h-32 origin-top rounded-b-[32px] border border-white/40 bg-white/55 shadow-xl backdrop-blur-glass" />

          <motion.div initial={false} animate={open ? { opacity: 1, scale: 1 } : { opacity: 0.18, scale: 0.96 }} transition={{ delay: open ? 0.65 : 0, duration: 0.7 }} className="absolute inset-x-16 top-28 bottom-24 overflow-hidden rounded-[32px] border border-white/40 bg-[#F9FBFC]/65 p-5 shadow-inner backdrop-blur-glass">
            <motion.div animate={open ? { opacity: 1 } : { opacity: 0.35 }} transition={{ delay: 0.8 }} className="absolute inset-0 bg-gradient-to-br from-[#4CC9F0]/15 to-[#56E39F]/20" />
            <div className="relative z-10 flex h-full flex-col items-center justify-center gap-4">
              <motion.img animate={open ? { y: [16, 0], opacity: 1 } : { y: 30, opacity: 0 }} transition={{ delay: 1.0, duration: 0.7 }} src="/数字形象.jpg" alt="阿布数字形象" className="h-40 w-40 rounded-[32px] object-cover shadow-2xl" />
              <motion.div animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }} transition={{ delay: 1.15 }} className="grid w-full grid-cols-2 gap-3">
                {demoProducts.slice(0, 2).map((product) => <div key={product.id} className="rounded-2xl bg-white/55 p-3 text-xs text-text-primary"><img src={product.image} alt={product.name} className="mb-2 h-16 w-full rounded-xl object-cover" />{product.name}</div>)}
              </motion.div>
              <motion.div animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }} transition={{ delay: 1.3 }} className="rounded-2xl bg-white/55 p-3 text-xs leading-5 text-text-secondary">{stories[0].title}：{stories[0].content.slice(0, 42)}……</motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
