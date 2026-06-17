import { useEffect, useRef, useState } from 'react'
import { Mic, Send, Volume2 } from 'lucide-react'
import { askDoubao, type DoubaoMessage } from '../../lib/doubao'

type SpeechRecognitionCtor = new () => SpeechRecognition

type SpeechRecognition = EventTarget & {
  lang: string
  interimResults: boolean
  continuous: boolean
  start: () => void
  stop: () => void
  abort: () => void
  onresult: ((event: SpeechRecognitionEvent) => void) | null
  onend: (() => void) | null
  onerror: ((event: { error: string; message?: string }) => void) | null
}

type SpeechRecognitionEvent = {
  resultIndex: number
  results: ArrayLike<{ 0: { transcript: string }; isFinal: boolean }>
}

const getRecognition = () => {
  const win = window as Window & { SpeechRecognition?: SpeechRecognitionCtor; webkitSpeechRecognition?: SpeechRecognitionCtor }
  const Recognition = win.SpeechRecognition || win.webkitSpeechRecognition
  return Recognition ? new Recognition() : null
}

function speak(text: string) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'zh-CN'
  utterance.rate = 0.95
  window.speechSynthesis.speak(utterance)
}

export default function AbuChat() {
  const [messages, setMessages] = useState<DoubaoMessage[]>([
    { role: 'assistant', content: '嘿，我是阿布。今天想听一段城市故事，还是分享你的街区回忆？' },
  ])
  const [input, setInput] = useState('讲一个四川北路的故事')
  const [listening, setListening] = useState(false)
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('点击麦克风开始语音输入，再次点击结束并发送')
  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const finalTextRef = useRef('')
  const interimTextRef = useRef('')
  const shouldAutoSendRef = useRef(false)
  const restartTimerRef = useRef<number | null>(null)

  useEffect(() => {
    speak(messages[0].content)
  }, [])

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort()
      window.speechSynthesis?.cancel()
      if (restartTimerRef.current) window.clearTimeout(restartTimerRef.current)
    }
  }, [])

  const sendMessage = async (content = input) => {
    const text = content.trim()
    if (!text || loading) return
    const nextMessages: DoubaoMessage[] = [...messages, { role: 'user', content: text }]
    setMessages(nextMessages)
    setInput('')
    setLoading(true)
    setStatus('阿布正在思考回复…')
    const reply = await askDoubao(nextMessages)
    setMessages([...nextMessages, { role: 'assistant', content: reply }])
    speak(reply)
    setLoading(false)
    setStatus('回复完成，可以继续说话')
  }

  const finishAndSend = () => {
    shouldAutoSendRef.current = true
    setListening(false)
    setStatus('正在结束语音输入…')
    recognitionRef.current?.stop()
  }

  const startVoice = () => {
    if (loading) return

    if (listening) {
      finishAndSend()
      return
    }

    const recognition = getRecognition()
    if (!recognition) {
      setStatus('当前浏览器不支持语音识别，请使用 Chrome 或 Edge，或直接文本输入')
      return
    }

    try {
      window.speechSynthesis?.cancel()
      finalTextRef.current = ''
      interimTextRef.current = ''
      shouldAutoSendRef.current = false
      recognition.lang = 'zh-CN'
      recognition.interimResults = true
      recognition.continuous = true

      recognition.onresult = (event) => {
        let finalText = finalTextRef.current
        let interimText = ''

        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const transcript = event.results[i][0].transcript
          if (event.results[i].isFinal) {
            finalText += transcript
          } else {
            interimText += transcript
          }
        }

        finalTextRef.current = finalText
        interimTextRef.current = interimText
        const merged = `${finalText}${interimText}`.trim()
        if (merged) {
          setInput(merged)
          setStatus(`正在识别：${merged}`)
        } else {
          setStatus('正在监听，请靠近麦克风说话…')
        }
      }

      recognition.onerror = (event) => {
        if (event.error === 'no-speech') {
          setStatus('暂时没有听到声音，请再说一遍或检查麦克风输入')
          return
        }
        setListening(false)
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setStatus('麦克风权限被拒绝，请在浏览器地址栏允许麦克风后重试')
        } else if (event.error === 'network') {
          setStatus('语音识别网络服务不可用，建议使用 Chrome/Edge 或改用文本输入')
        } else {
          setStatus(`语音识别失败：${event.error}`)
        }
      }

      recognition.onend = () => {
        const captured = `${finalTextRef.current}${interimTextRef.current}`.trim()
        setListening(false)

        if (shouldAutoSendRef.current) {
          shouldAutoSendRef.current = false
          if (captured) {
            setStatus(`已识别：${captured}`)
            sendMessage(captured)
          } else {
            setStatus('没有识别到内容，请确认浏览器麦克风权限和系统输入设备')
          }
          return
        }

        if (captured) {
          setStatus('识别已暂停，点击发送或再次点击麦克风继续')
        } else {
          setStatus('语音识别已自动结束，没有听到清晰内容。请再点一次麦克风重试')
        }
      }

      recognitionRef.current = recognition
      setListening(true)
      setInput('')
      setStatus('正在监听，请说话。说完后再次点击麦克风发送。')
      recognition.start()
    } catch (error) {
      setListening(false)
      setStatus('语音识别启动失败，请刷新页面后重试，或确认使用 Chrome/Edge 浏览器')
      console.error(error)
    }
  }

  return (
    <div className="glass-card flex h-full min-h-[520px] flex-col p-5">
      <div className="flex items-center justify-between border-b border-white/30 pb-4">
        <div>
          <p className="font-semibold text-text-primary">阿布 Abu</p>
          <p className="text-xs text-text-secondary">城市记忆收集员 · 语音识别 + TTS 自动朗读</p>
          <p className="mt-1 text-xs text-accent">{status}</p>
        </div>
        <button onClick={() => speak(messages[messages.length - 1].content)} className="rounded-2xl bg-white/40 p-3 text-accent"><Volume2 size={18} /></button>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto py-5">
        {messages.map((message, index) => (
          <div key={`${message.role}-${index}`} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[82%] rounded-3xl px-4 py-3 text-sm leading-6 ${message.role === 'user' ? 'bg-[#4CC9F0] text-white' : 'bg-white/50 text-text-primary'}`}>{message.content}</div>
          </div>
        ))}
        {loading && <div className="rounded-3xl bg-white/40 px-4 py-3 text-sm text-text-secondary">阿布正在想……</div>}
      </div>

      <div className="flex gap-2 border-t border-white/30 pt-4">
        <button onClick={startVoice} className={`rounded-2xl p-3 text-white ${listening ? 'animate-pulse bg-red-400' : 'bg-gradient-to-br from-[#4CC9F0] to-[#56E39F]'}`} aria-label="语音输入"><Mic size={18} /></button>
        <input value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') sendMessage() }} className="min-w-0 flex-1 rounded-2xl border border-white/40 bg-white/50 px-4 text-sm outline-none" placeholder="和阿布说说你的城市记忆" />
        <button onClick={() => sendMessage()} className="rounded-2xl bg-text-primary p-3 text-white" aria-label="发送"><Send size={18} /></button>
      </div>
    </div>
  )
}
