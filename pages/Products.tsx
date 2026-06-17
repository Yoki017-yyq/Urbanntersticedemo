import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, TrendingUp, Boxes, BadgeDollarSign } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import { products } from '../data/mockData'

type Product = (typeof products)[0]

export default function Products() {
  const [selected, setSelected] = useState<Product | null>(null)

  return (
    <div className="space-y-8">
      <div className="glass-panel p-7">
        <p className="text-sm font-medium text-accent">商品管理</p>
        <h2 className="section-title mt-1">从城市故事到线下售卖</h2>
        <p className="mt-2 max-w-3xl text-text-secondary">管理钥匙扣、徽章、贴纸、明信片、挂件、盲盒与手办，系统会结合库存、售价、销量和利润给出运营建议。</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product, i) => (
          <button key={product.id} onClick={() => setSelected(product)} className="text-left">
            <GlassCard delay={i * 0.08} className="group h-full overflow-hidden">
              <div className="relative h-64 overflow-hidden bg-white/25">
                <img src={product.image} alt={product.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" onError={(event) => { event.currentTarget.src = product.fallback }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-white/40 bg-white/25 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">{product.category}</span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-semibold text-text-primary">{product.name}</h3>
                  <span className="text-sm font-medium text-accent">{product.price}</span>
                </div>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-text-secondary">{product.story}</p>
                <div className="mt-5 grid grid-cols-3 gap-3 text-xs text-text-secondary">
                  <div className="rounded-2xl bg-white/30 p-3"><Boxes size={14} className="mb-1 text-accent" />库存 {product.stock}</div>
                  <div className="rounded-2xl bg-white/30 p-3"><TrendingUp size={14} className="mb-1 text-accent" />销量 {product.sales}</div>
                  <div className="rounded-2xl bg-white/30 p-3"><BadgeDollarSign size={14} className="mb-1 text-accent" />利润 {product.profit}</div>
                </div>
              </div>
            </GlassCard>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm" onClick={() => setSelected(null)} />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 300 }} className="fixed right-0 top-0 z-50 h-full w-full max-w-lg overflow-y-auto border-l border-white/30 bg-white/70 p-8 backdrop-blur-glass">
              <button onClick={() => setSelected(null)} className="absolute right-6 top-6 rounded-full border border-white/40 bg-white/50 p-2 transition-colors hover:bg-white/70"><X size={18} /></button>
              <img src={selected.image} alt={selected.name} className="h-80 w-full rounded-glass object-cover" onError={(event) => { event.currentTarget.src = selected.fallback }} />
              <h3 className="mt-6 text-2xl font-semibold text-text-primary">{selected.name}</h3>
              <p className="mt-1 text-lg font-medium text-accent">{selected.price}</p>
              <p className="mt-4 leading-7 text-text-primary">{selected.story}</p>
              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="glass-card rounded-2xl p-4"><p className="text-2xl font-semibold text-text-primary">{selected.stock}</p><p className="text-sm text-text-secondary">库存</p></div>
                <div className="glass-card rounded-2xl p-4"><p className="text-2xl font-semibold text-text-primary">{selected.sales}</p><p className="text-sm text-text-secondary">销量</p></div>
                <div className="glass-card rounded-2xl p-4"><p className="text-2xl font-semibold text-text-primary">{selected.profit}</p><p className="text-sm text-text-secondary">利润</p></div>
              </div>
              <button className="btn-primary mt-8 w-full">编辑商品故事</button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
