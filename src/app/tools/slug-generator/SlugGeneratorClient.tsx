'use client'

import { useState } from 'react'
import { ToolContentSection } from "@/components/ToolContentSection"
import { toolContent } from "@/data/toolContent"
import { ToolPageGlow } from "@/components/ToolPageGlow"

export default function SlugGeneratorClient() {
  const [text, setText] = useState('')
  const [separator, setSeparator] = useState<'-' | '_'>('-')
  const [lowercase, setLowercase] = useState(true)
  const [copied, setCopied] = useState(false)
  const [removeStopWords, setRemoveStopWords] = useState(false)
  const [maxLength, setMaxLength] = useState('')

  const STOP_WORDS = new Set([
    'a', 'an', 'the', 'and', 'or', 'but', 'of', 'to', 'in', 'on', 'at', 'for', 'with', 'by', 'from', 'is', 'are', 'was', 'were', 'be', 'it', 'as', 'that', 'this',
  ])

  const generateSlug = (input: string) => {
    let cleaned = input
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/&/g, ' and ')
      .replace(/['\u2019]/g, '')
      .replace(/[^a-zA-Z0-9\s_-]/g, ' ')
      .trim()

    let words = cleaned.split(/[\s_-]+/).filter(Boolean)

    if (removeStopWords) {
      const kept = words.filter((w) => !STOP_WORDS.has(w.toLowerCase()))
      // never return an empty slug just because every word was a stop word
      if (kept.length > 0) words = kept
    }

    let slug = words.join(separator)

    const limit = parseInt(maxLength, 10)
    if (!isNaN(limit) && limit > 0 && slug.length > limit) {
      // cut at the last whole word that fits
      const cut = slug.slice(0, limit)
      if (slug.charAt(limit) === separator) {
        slug = cut
      } else {
        const idx = cut.lastIndexOf(separator)
        slug = idx > 0 ? cut.slice(0, idx) : cut
      }
    }

    if (lowercase) slug = slug.toLowerCase()
    return slug
  }

  const slug = generateSlug(text)

  const copy = () => {
    navigator.clipboard.writeText(slug)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-background text-foreground pt-32 pb-20 px-4">
      <ToolPageGlow />
      <div className="max-w-2xl mx-auto space-y-8">

        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Slug Generator</h1>
          <p className="text-muted-foreground">Convert any text into a clean URL slug instantly.</p>
        </div>

        {/* Input */}
        <div className="glass rounded-3xl border p-6 space-y-4">
          <label className="text-sm font-semibold text-muted-foreground">Input Text</label>
          <input
            type="text"
            className="w-full bg-transparent text-lg outline-none placeholder:text-muted-foreground"
            placeholder="My Awesome Blog Post Title!"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>

        {/* Options */}
        <div className="glass rounded-3xl border p-6 space-y-4">
          <p className="text-sm font-semibold text-muted-foreground">Options</p>
          <div className="flex flex-wrap gap-6">

            {/* Separator */}
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground">Separator</p>
              <div className="flex gap-2">
                <button
                  onClick={() => setSeparator('-')}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                    separator === '-' ? 'bg-primary text-primary-foreground' : 'bg-muted/40 hover:bg-muted'
                  }`}
                >
                  Hyphen (-)
                </button>
                <button
                  onClick={() => setSeparator('_')}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                    separator === '_' ? 'bg-primary text-primary-foreground' : 'bg-muted/40 hover:bg-muted'
                  }`}
                >
                  Underscore (_)
                </button>
              </div>
            </div>

            {/* Lowercase toggle */}
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground">Case</p>
              <div className="flex gap-2">
                <button
                  onClick={() => setLowercase(true)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                    lowercase ? 'bg-primary text-primary-foreground' : 'bg-muted/40 hover:bg-muted'
                  }`}
                >
                  lowercase
                </button>
                <button
                  onClick={() => setLowercase(false)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                    !lowercase ? 'bg-primary text-primary-foreground' : 'bg-muted/40 hover:bg-muted'
                  }`}
                >
                  Keep Case
                </button>
              </div>
            </div>

            {/* Stop words */}
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground">Stop words (a, the, of, and...)</p>
              <div className="flex gap-2">
                <button
                  onClick={() => setRemoveStopWords(false)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                    !removeStopWords ? 'bg-primary text-primary-foreground' : 'bg-muted/40 hover:bg-muted'
                  }`}
                >
                  Keep
                </button>
                <button
                  onClick={() => setRemoveStopWords(true)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                    removeStopWords ? 'bg-primary text-primary-foreground' : 'bg-muted/40 hover:bg-muted'
                  }`}
                >
                  Remove
                </button>
              </div>
            </div>

            {/* Max length */}
            <div className="space-y-2">
              <label htmlFor="slug-max" className="text-xs text-muted-foreground block">Max length (characters)</label>
              <input
                id="slug-max"
                type="number"
                min={1}
                value={maxLength}
                onChange={(e) => setMaxLength(e.target.value)}
                placeholder="No limit"
                className="w-32 px-3 py-2 rounded-xl bg-muted/30 border outline-none focus:border-primary text-sm"
              />
            </div>

          </div>
        </div>

        {/* Output */}
        <div className="glass rounded-3xl border p-6 space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-muted-foreground">Generated Slug</label>
            {slug && (
              <button
                onClick={copy}
                className="text-sm text-primary hover:underline transition"
              >
                {copied ? '✅ Copied!' : 'Copy'}
              </button>
            )}
          </div>
          <p className="text-lg font-mono break-all text-foreground min-h-[32px]">
            {slug || <span className="text-muted-foreground">your-slug-will-appear-here</span>}
          </p>
          {slug && (
            <p className="text-xs text-muted-foreground">{slug.length} characters, {slug.split(separator).length} words</p>
          )}
          {text && /[^\u0000-\u024f\s\d\p{P}\p{S}]/u.test(text) && (
            <p className="text-xs text-amber-600 dark:text-amber-400">
              Letters from non-Latin scripts (for example Hindi) are dropped from slugs. Type the title in English letters (transliterate it) to keep those words.
            </p>
          )}
        </div>

        {/* Examples */}
        <div className="glass rounded-3xl border p-6 space-y-3">
          <p className="text-sm font-semibold text-muted-foreground">Quick Examples</p>
          <div className="flex flex-wrap gap-2">
            {[
              'My Blog Post Title',
              'Hello World! 123',
              'The Best SEO Tips 2026',
              'How to Code in Next.js',
              "Tom & Jerry: The Cat's Best Chase",
            ].map((example) => (
              <button
                key={example}
                onClick={() => setText(example)}
                className="px-3 py-1.5 bg-muted/40 hover:bg-muted rounded-lg text-xs transition"
              >
                {example}
              </button>
            ))}
          </div>
        </div>

        <ToolContentSection data={toolContent["slug-generator"]} />

      </div>
    </div>
  )
}
