import { abuSystemPrompt } from '../data/demoData'

export type DoubaoMessage = {
  role: 'user' | 'assistant' | 'system'
  content: string
}

const API_URL = 'https://ark.cn-beijing.volces.com/api/v3/responses'
const MODEL = 'doubao-seed-2-0-lite-260428'

function mockAbuReply(input: string) {
  if (input.includes('四川北路') || input.includes('故事')) {
    return '喵，我想到四川北路的雨棚、旧窗和路人的脚步。要不要听一个关于窗户和归家的小故事？'
  }
  if (input.includes('商品') || input.includes('明信片') || input.includes('徽章')) {
    return '嘿，这些不是普通纪念品哦，它们把街区建筑、猫咪脚印和创作者的观察放在一起。'
  }
  return '喵，我听见了。这个细节很适合变成一枚城市记忆节点：地点、情绪和一个小小的角色。'
}

function extractResponseText(data: unknown): string | null {
  const payload = data as {
    output_text?: string
    output?: Array<{ content?: Array<{ text?: string; type?: string }> }>
    choices?: Array<{ message?: { content?: string } }>
  }

  if (payload.output_text) return payload.output_text

  const outputText = payload.output
    ?.flatMap((item) => item.content ?? [])
    .map((content) => content.text)
    .filter(Boolean)
    .join('\n')

  if (outputText) return outputText
  return payload.choices?.[0]?.message?.content ?? null
}

async function callDoubao(input: unknown) {
  const apiKey = import.meta.env.VITE_DOUBAO_API_KEY as string | undefined

  if (!apiKey) return null

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ model: MODEL, input }),
  })

  if (!response.ok) {
    const errorText = await response.text().catch(() => '')
    console.warn('Doubao API failed:', response.status, errorText)
    return null
  }

  return extractResponseText(await response.json())
}

export async function askDoubao(messages: DoubaoMessage[]) {
  const latestUserText = [...messages].reverse().find((message) => message.role === 'user')?.content ?? ''
  const input = [
    { role: 'system', content: [{ type: 'input_text', text: abuSystemPrompt }] },
    ...messages.map((message) => ({
      role: message.role === 'assistant' ? 'assistant' : 'user',
      content: [{ type: 'input_text', text: message.content }],
    })),
  ]

  const reply = await callDoubao(input)
  if (reply) return reply

  await new Promise((resolve) => setTimeout(resolve, 500))
  return mockAbuReply(latestUserText)
}

export async function askDoubaoWithImage(imageUrl: string, text = '你看见了什么？') {
  const reply = await callDoubao([
    {
      role: 'user',
      content: [
        { type: 'input_image', image_url: imageUrl },
        { type: 'input_text', text },
      ],
    },
  ])

  return reply || '图片理解调用暂时失败，请检查 API Key、模型名、图片 URL 或跨域网络环境。'
}

export async function analyzeInspiration(input: string) {
  const prompt = `请作为城市记忆收集员阿布，分析用户提供的灵感。不要直接替用户完成最终作品。请输出：
1. 关键词
2. 情绪氛围
3. 可能涉及的城市文化
4. 可进一步调研的方向
5. 可转化的商品或展陈形式
控制在260字以内。用户输入：${input}`
  const reply = await askDoubao([
    { role: 'system', content: abuSystemPrompt },
    { role: 'user', content: prompt },
  ])
  return reply
}

export async function generateCityStory(input: {
  ipName: string
  location: string
  materialText: string
  target: string
}) {
  const prompt = `请为“城市记忆之窗”项目生成一段可用于线下互动售卖墙播放的城市故事。要求：中文、温暖、具体、有建筑/街区细节，控制在350字以内，并附带3个商品转化建议。\nIP名称：${input.ipName}\n城市地点：${input.location}\n用户上传/输入素材：${input.materialText}\n生成目标：${input.target}`
  return askDoubao([{ role: 'user', content: prompt }])
}
