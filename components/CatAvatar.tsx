import { motion } from 'framer-motion'
import { localAssets } from '../data/mockData'

interface CatAvatarProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const sizes = {
  sm: 'h-24 w-24',
  md: 'h-40 w-40',
  lg: 'h-64 w-64',
  xl: 'h-80 w-80 md:h-96 md:w-96',
}

export default function CatAvatar({ size = 'lg', className = '' }: CatAvatarProps) {
  return (
    <motion.div animate={{ y: [0, -16, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} className={`relative ${sizes[size]} ${className}`}>
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#4CC9F0]/20 to-[#56E39F]/20 blur-3xl" />
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-glass-lg border border-white/40 bg-white/30 backdrop-blur-glass shadow-2xl">
        <img src={localAssets.cat} alt="数字小猫阿布" className="absolute inset-0 h-full w-full object-contain p-6" onError={(event) => { event.currentTarget.style.display = 'none' }} />
        <svg viewBox="0 0 200 200" className="h-[70%] w-[70%]" fill="none">
          <ellipse cx="100" cy="130" rx="55" ry="45" fill="url(#bodyGrad)" />
          <circle cx="100" cy="85" r="42" fill="url(#headGrad)" />
          <path d="M65 55 L55 25 L80 48 Z" fill="url(#earGrad)" />
          <path d="M135 55 L145 25 L120 48 Z" fill="url(#earGrad)" />
          <ellipse cx="82" cy="80" rx="8" ry="10" fill="#111827" />
          <ellipse cx="118" cy="80" rx="8" ry="10" fill="#111827" />
          <ellipse cx="84" cy="78" rx="3" ry="4" fill="#FFFFFF" />
          <ellipse cx="120" cy="78" rx="3" ry="4" fill="#FFFFFF" />
          <path d="M95 92 Q100 98 105 92" stroke="#111827" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M70 100 Q60 110 55 125" stroke="#4CC9F0" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
          <path d="M130 100 Q140 110 145 125" stroke="#56E39F" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
          <defs>
            <linearGradient id="bodyGrad" x1="45" y1="85" x2="155" y2="175"><stop stopColor="#EFFFF9" /><stop offset="1" stopColor="#56E39F" /></linearGradient>
            <linearGradient id="headGrad" x1="58" y1="43" x2="142" y2="127"><stop stopColor="#FFFFFF" /><stop offset="1" stopColor="#DFF7FF" /></linearGradient>
            <linearGradient id="earGrad" x1="55" y1="25" x2="80" y2="55"><stop stopColor="#4CC9F0" /><stop offset="1" stopColor="#56E39F" /></linearGradient>
          </defs>
        </svg>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-white/40 bg-white/60 px-4 py-1 text-xs font-medium text-text-secondary backdrop-blur-md">阿布 · AI 数字小猫</div>
      </div>
    </motion.div>
  )
}
