import { Outlet, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LayoutDashboard, Palette, BookOpen, Bot, Package, BarChart3, MessageCircle, Settings, MonitorPlay } from 'lucide-react'

const navItems = [
  { to: '/', label: '毕业演示', icon: MonitorPlay },
  { to: '/dashboard', label: '首页', icon: LayoutDashboard },
  { to: '/creative-copilot', label: '我的IP', icon: Palette },
  { to: '/story-lab', label: '城市故事', icon: BookOpen },
  { to: '/creator-agent', label: '数字形象', icon: Bot },
  { to: '/products', label: '商品管理', icon: Package },
  { to: '/insights', label: '数据分析', icon: BarChart3 },
  { to: '/community', label: '用户反馈', icon: MessageCircle },
  { to: '/settings', label: '设置', icon: Settings },
]

export default function Layout() {
  return (
    <div className="min-h-screen">
      <div className="ambient-bg" />
      <div className="pointer-events-none fixed inset-0 -z-0 opacity-[0.08] [background-image:linear-gradient(#111827_1px,transparent_1px),linear-gradient(90deg,#111827_1px,transparent_1px)] [background-size:80px_80px]" />

      <div className="mx-auto grid min-h-screen max-w-[1800px] grid-cols-1 gap-6 px-5 py-5 lg:grid-cols-[20%_1fr_20%]">
        <aside className="glass-panel sticky top-5 hidden h-[calc(100vh-40px)] flex-col justify-between p-5 lg:flex">
          <div>
            <div className="flex items-center gap-3 rounded-3xl bg-white/35 p-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4CC9F0] to-[#56E39F] shadow-lg">
                <span className="text-lg font-bold text-white">CM</span>
              </div>
              <div>
                <h1 className="text-sm font-semibold text-text-primary">城市记忆之窗</h1>
                <p className="text-xs text-text-secondary">创作者后台</p>
              </div>
            </div>

            <nav className="mt-7 space-y-2">
              {navItems.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `nav-link flex items-center gap-3 ${isActive ? 'nav-link-active' : ''}`
                  }
                >
                  <Icon size={18} strokeWidth={1.6} />
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="rounded-3xl border border-white/40 bg-white/25 p-4">
            <div className="mb-3 h-24 rounded-2xl border border-white/30 bg-gradient-to-br from-[#4CC9F0]/20 to-[#56E39F]/20" />
            <p className="text-sm font-medium text-text-primary">AI 创作中枢在线</p>
            <p className="mt-1 text-xs leading-5 text-text-secondary">连接城市、故事、商品与线下互动售卖墙。</p>
          </div>
        </aside>

        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 min-w-0 py-2 lg:py-0"
        >
          <nav className="mb-5 flex gap-2 overflow-x-auto lg:hidden">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-link flex shrink-0 items-center gap-2 ${isActive ? 'nav-link-active' : ''}`}>
                <Icon size={16} />{label}
              </NavLink>
            ))}
          </nav>
          <Outlet />
        </motion.main>

        <aside className="glass-panel sticky top-5 hidden h-[calc(100vh-40px)] overflow-hidden p-5 lg:block">
          <p className="text-sm font-semibold text-text-primary">AI 助手</p>
          <p className="mt-1 text-xs text-text-secondary">为你的 IP 自动生成城市故事、商品概念与运营洞察。</p>
          <div className="mt-6 space-y-4">
            {['四川北路访客更喜欢猫咪主题', '上海用户更偏好徽章产品', '建议生成一组雨天街角故事'].map((item) => (
              <div key={item} className="rounded-3xl border border-white/40 bg-white/30 p-4 text-sm leading-6 text-text-primary">
                {item}
              </div>
            ))}
          </div>
          <button className="btn-primary mt-6 w-full">打开 AI 创作中心</button>
        </aside>
      </div>
    </div>
  )
}
