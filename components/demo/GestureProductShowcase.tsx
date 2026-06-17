import { useEffect, useRef, useState } from 'react'
import { FilesetResolver, GestureRecognizer, type GestureRecognizerResult } from '@mediapipe/tasks-vision'
import { Heart, ShoppingCart, Camera, Hand } from 'lucide-react'
import { demoProducts } from '../../data/demoData'

const MODEL_URL = 'https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task'
const WASM_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm'

export default function GestureProductShowcase() {
  const [index, setIndex] = useState(0)
  const [liked, setLiked] = useState<string[]>([])
  const [cart, setCart] = useState<string[]>([])
  const [status, setStatus] = useState('摄像头未开启')
  const [gesture, setGesture] = useState('等待识别')
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const recognizerRef = useRef<GestureRecognizer | null>(null)
  const runningRef = useRef(false)
  const lockRef = useRef(false)
  const product = demoProducts[index]

  const runAction = (action: () => void, message: string) => {
    if (lockRef.current) return
    lockRef.current = true
    action()
    setStatus(message)
    window.setTimeout(() => { lockRef.current = false }, 1400)
  }

  const prev = () => runAction(() => setIndex((value) => (value - 1 + demoProducts.length) % demoProducts.length), '识别：向左挥手 → 上一个商品')
  const next = () => runAction(() => setIndex((value) => (value + 1) % demoProducts.length), '识别：向右挥手 → 下一个商品')
  const like = () => runAction(() => setLiked((items) => items.includes(product.id) ? items : [...items, product.id]), '识别：点赞 → 收藏商品')
  const addCart = () => runAction(() => setCart((items) => [...items, product.id]), '识别：握拳 → 加入购物车')

  const handleGesture = (result: GestureRecognizerResult) => {
    const category = result.gestures?.[0]?.[0]
    if (!category) return
    const name = category.categoryName
    setGesture(`${name} · ${(category.score * 100).toFixed(0)}%`)

    if (name === 'Thumb_Up') like()
    if (name === 'Closed_Fist') addCart()
    if (name === 'Open_Palm') next()
    if (name === 'Victory') prev()
  }

  const loop = () => {
    if (!runningRef.current || !videoRef.current || !recognizerRef.current) return
    if (videoRef.current.readyState >= 2) {
      const result = recognizerRef.current.recognizeForVideo(videoRef.current, performance.now())
      handleGesture(result)
    }
    requestAnimationFrame(loop)
  }

  const startCamera = async () => {
    try {
      setStatus('正在加载 MediaPipe 手势模型……')
      const resolver = await FilesetResolver.forVisionTasks(WASM_URL)
      recognizerRef.current = await GestureRecognizer.createFromOptions(resolver, {
        baseOptions: { modelAssetPath: MODEL_URL },
        runningMode: 'VIDEO',
        numHands: 1,
      })
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 960, height: 540 } })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
      runningRef.current = true
      setStatus('MediaPipe 已启动：张开手掌切换下一个，V 手势切换上一个，点赞收藏，握拳加入购物车。')
      loop()
    } catch (error) {
      console.warn(error)
      setStatus('真实手势模型启动失败：请检查摄像头权限、网络或 HTTPS/localhost 环境。已保留按钮模拟。')
    }
  }

  useEffect(() => () => {
    runningRef.current = false
    recognizerRef.current?.close()
    const stream = videoRef.current?.srcObject as MediaStream | null
    stream?.getTracks().forEach((track) => track.stop())
  }, [])

  return (
    <section className="glass-card p-7">
      <div className="flex flex-wrap items-center justify-between gap-4"><div><h2 className="text-2xl font-semibold text-text-primary">手势交互商品展示</h2><p className="mt-2 text-sm text-text-secondary">真实接入 MediaPipe Gesture Recognizer：Open Palm 下一件，Victory 上一件，Thumb Up 收藏，Closed Fist 加购物车。</p></div><button onClick={startCamera} className="btn-primary inline-flex items-center gap-2"><Camera size={16} />开启摄像头与模型</button></div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="relative min-h-80 overflow-hidden rounded-[32px] border border-white/40 bg-black/80">
          <video ref={videoRef} autoPlay muted playsInline className="h-full min-h-80 w-full object-cover opacity-70" />
          <div className="absolute inset-8 rounded-[28px] border-2 border-[#56E39F]/60" />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 280"><path d="M120 180 L160 130 L190 180 L220 120 L260 170" stroke="#56E39F" strokeWidth="4" fill="none" opacity="0.75" /><circle cx="160" cy="130" r="8" fill="#4CC9F0" /><circle cx="220" cy="120" r="8" fill="#4CC9F0" /></svg>
          <div className="absolute left-4 top-4 rounded-2xl bg-white/80 px-4 py-3 text-sm text-text-primary backdrop-blur-md"><Hand size={16} className="mb-1 text-accent" />{gesture}</div>
          <p className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/80 p-3 text-sm text-text-primary backdrop-blur-md">{status}</p>
        </div>
        <div className="grid gap-5 md:grid-cols-[0.9fr_1.1fr]">
          <img src={product.image} alt={product.name} className="h-80 w-full rounded-[32px] object-cover shadow-xl" />
          <div><p className="text-sm text-accent">{product.category} · {product.material}</p><h3 className="mt-2 text-3xl font-semibold text-text-primary">{product.name}</h3><p className="mt-2 text-xl text-accent">{product.price}</p><p className="mt-5 leading-8 text-text-secondary">{product.story}</p><div className="mt-6 flex flex-wrap gap-3"><button onClick={prev} className="btn-secondary">V 手势/上一个</button><button onClick={next} className="btn-secondary">张开手掌/下一个</button><button onClick={like} className="btn-secondary inline-flex gap-2"><Heart size={16} />收藏 {liked.length}</button><button onClick={addCart} className="btn-primary inline-flex gap-2"><ShoppingCart size={16} />购物车 {cart.length}</button></div></div>
        </div>
      </div>
    </section>
  )
}
