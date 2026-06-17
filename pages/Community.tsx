import { MessageCircle, Camera, Lightbulb } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import { communityPosts, aiSummary } from '../data/mockData'

export default function Community() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="section-title">用户反馈</h2>
        <p className="mt-2 text-text-secondary">查看留言、照片、评价和创作者回复</p>
      </div>

      <GlassCard className="p-6" delay={0.1}>
        <p className="text-sm font-medium text-accent">AI 摘要</p>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/30 bg-white/20 p-5"><p className="text-xs text-text-secondary">最常提到的商品</p><p className="mt-1 text-xl font-semibold text-text-primary">{aiSummary.mostRequestedProduct}</p></div>
          <div className="rounded-2xl border border-white/30 bg-white/20 p-5"><p className="text-xs text-text-secondary">最常提到的话题</p><p className="mt-1 text-xl font-semibold text-text-primary">{aiSummary.mostMentionedTopic}</p></div>
        </div>
      </GlassCard>

      <div className="space-y-4">
        {communityPosts.map((post, i) => (
          <GlassCard key={post.id} delay={0.15 + i * 0.08} className="p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent/30 to-accent-light/30 text-sm font-semibold text-text-primary">{post.user[0]}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2"><p className="font-medium text-text-primary">{post.user}</p><span className="text-xs text-text-secondary">{post.time}</span>{post.suggestion && <span className="flex items-center gap-1 rounded-full bg-accent-soft/40 px-2 py-0.5 text-xs text-accent"><Lightbulb size={10} />建议</span>}</div>
                <p className="mt-2 text-sm text-text-primary">{post.story}</p>
                {post.hasPhoto && <div className="mt-3 flex items-center gap-2 text-xs text-text-secondary"><Camera size={12} />已上传照片</div>}
                {post.creatorReply && <div className="mt-4 rounded-2xl border border-accent/10 bg-accent-soft/10 p-4"><p className="text-xs font-medium text-accent">创作者回复</p><p className="mt-1 text-sm text-text-primary">{post.creatorReply}</p></div>}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="flex items-center justify-center p-8" delay={0.5}>
        <button className="btn-primary flex items-center gap-2"><MessageCircle size={16} />撰写回复</button>
      </GlassCard>
    </div>
  )
}
