import { useState } from 'react'
import { ArrowLeft, ChevronRight, Volume2 } from 'lucide-react'
import { MAWARI_CATEGORIES } from '../data/mawariWords'
import { speakJapanese } from '../lib/speech'
import './Mawari.css'

export function Mawari() {
  const [categoryIndex, setCategoryIndex] = useState<number | null>(null)
  const [wordIndex, setWordIndex] = useState(0)
  const category = categoryIndex === null ? null : MAWARI_CATEGORIES[categoryIndex]
  const words = category?.sets.flatMap((set) => set.words) ?? []
  const word = words[wordIndex]

  function openCategory(index: number) {
    setCategoryIndex(index)
    setWordIndex(0)
  }

  return (
    <main className="mawari">
      {category === null ? (
        <>
          <h1>Mawari</h1>
          <div className="mawari-categories">
            {MAWARI_CATEGORIES.map((item, index) => (
              <button key={item.id} type="button" className={`mawari-category is-${item.id}`} onClick={() => openCategory(index)}>
                <span className="mawari-category-mark" lang="ja">{item.mark}</span>
                <span>{item.title}</span>
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <header className="mawari-heading">
            <button type="button" className="mawari-back" onClick={() => setCategoryIndex(null)} aria-label="Back to Mawari" title="Back to Mawari"><ArrowLeft size={21} /></button>
            <h1>{category.title}</h1>
          </header>
          {word && (
            <section className="mawari-word" aria-label={`${category.title} word`}>
              <div className="mawari-word-main">
                <div className="mawari-japanese" lang="ja" aria-live="polite">{word.japanese}</div>
                <button type="button" className="mawari-sound" onClick={() => speakJapanese(word.japanese)} aria-label={`Hear ${word.japanese}`} title="Hear word"><Volume2 size={22} /></button>
              </div>
              <div className="mawari-reading" lang="ja">{word.reading}</div>
              <div className="mawari-english">{word.english}</div>
              <div className="mawari-word-nav">
                <button type="button" onClick={() => setWordIndex((current) => (current + 1) % words.length)} aria-label="Next word" title="Next word"><ChevronRight size={23} /></button>
              </div>
            </section>
          )}
        </>
      )}
    </main>
  )
}
