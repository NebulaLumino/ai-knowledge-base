import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
const openai = new OpenAI({ apiKey: process.env.DEEPSEEK_API_KEY || 'sk-48987c1a1dc246ecb1b52a01647e8b16', baseURL: process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com/v1' })
export async function POST(request: NextRequest) {
  try {
    const { topic, audience, level, category, points, tone } = await request.json()
    if (!topic) return NextResponse.json({ error: 'Topic required' }, { status: 400 })
    const completion = await openai.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'system', content: 'You are an expert technical writer and knowledge base specialist. Generate comprehensive, well-structured knowledge base articles with step-by-step instructions, troubleshooting sections, and proper formatting.' },
        { role: 'user', content: `Generate a knowledge base article.\n\nTopic: ${topic}\nTarget Audience: ${audience}\nComplexity: ${level}\nCategory: ${category || 'General'}\nKey Points: ${points || 'Generate relevant points'}\nTone: ${tone}\n\nProvide:\n1. Article title\n2. Summary (2-3 sentences)\n3. Step-by-step instructions (numbered)\n4. Screenshots placeholders\n5. Troubleshooting section\n6. Related articles\n7. Metadata (category, tags, difficulty)` }],
      temperature: 0.7, max_tokens: 2500,
    })
    const response = completion.choices[0]?.message?.content
    if (!response) return NextResponse.json({ error: 'No response' }, { status: 500 })
    return NextResponse.json({ output: response })
  } catch (error) { return NextResponse.json({ error: 'Failed' }, { status: 500 }) }
}
