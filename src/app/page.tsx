'use client'
import { useState } from 'react'
export default function Home() {
  const [topic, setTopic] = useState('')
  const [audience, setAudience] = useState('End Users')
  const [level, setLevel] = useState('Intermediate')
  const [category, setCategory] = useState('')
  const [points, setPoints] = useState('')
  const [tone, setTone] = useState('Professional')
  const [output, setOutput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const generate = async () => {
    if (!topic.trim()) { setError('Enter article topic'); return }
    setIsLoading(true); setError('')
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ topic, audience, level, category, points, tone }) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setOutput(data.output)
    } catch (e: any) { setError(e.message) } finally { setIsLoading(false) }
  }
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-white/10"><div className="max-w-3xl mx-auto px-4 py-4"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center"><svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg></div><div><h1 className="text-xl font-semibold text-white">AI Knowledge Base Generator</h1><p className="text-xs text-slate-400">Comprehensive KB articles with step-by-step guides</p></div></div></div></header>
      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-surface rounded-xl p-6 border border-white/5 space-y-4 mb-6">
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Article Topic / Title</label><input value={topic} onChange={e=>setTopic(e.target.value)} placeholder="e.g., How to reset your API key" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-slate-300 mb-2">Target Audience</label><select value={audience} onChange={e=>setAudience(e.target.value)} className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white"><option>End Users</option><option>Developers</option><option>Admins</option></select></div>
            <div><label className="block text-sm font-medium text-slate-300 mb-2">Complexity Level</label><select value={level} onChange={e=>setLevel(e.target.value)} className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white"><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></div>
          </div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Article Category</label><input value={category} onChange={e=>setCategory(e.target.value)} placeholder="e.g., Account Settings, Troubleshooting" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Key Points to Cover</label><textarea value={points} onChange={e=>setPoints(e.target.value)} rows={2} placeholder="e.g., Where to find settings, how to change, confirmation step" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Tone</label>
            <select value={tone} onChange={e=>setTone(e.target.value)} className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white"><option>Professional</option><option>Friendly</option><option>Technical</option><option>Casual</option></select>
          </div>
          <button onClick={generate} disabled={isLoading} className="w-full py-3 bg-primary hover:bg-primary/90 disabled:opacity-50 text-white rounded-lg font-medium">{isLoading ? 'Generating...' : 'Generate KB Article'}</button>
          {error && <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-sm text-red-400">{error}</div>}
        </div>
        {output && <div className="bg-surface rounded-xl p-6 border border-white/5"><h3 className="text-lg font-semibold text-white mb-4">Your Knowledge Base Article</h3><pre className="whitespace-pre-wrap text-sm text-slate-300">{output}</pre></div>}
      </main>
      <footer className="border-t border-white/10 mt-12"><div className="max-w-3xl mx-auto px-4 py-6 text-center text-xs text-slate-500">AI Knowledge Base Generator • Powered by DeepSeek</div></footer>
    </div>
  )
}
