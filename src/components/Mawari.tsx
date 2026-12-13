import { useState } from 'react'
import { ArrowLeft, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react'
import { MAWARI_CATEGORIES } from '../data/mawariWords'
import { speakJapanese } from '../lib/speech'
import './Mawari.css'

export function Mawari() {
  const [categoryIndex, setCategoryIndex] = useState<number | null>(null)
  const [setIndex, setSetIndex] = useState(0)
  const [wordIndex, setWordIndex] = useState(0)
  const category = categoryIndex === null ? null : MAWARI_CATEGORIES[categoryIndex]
  const selectedSet = category?.sets[setIndex]
  const word = selectedSet?.words[wordIndex]

  function openCategory(index: number) {
    setCategoryIndex(index)
    setSetIndex(0)
    setWordIndex(0)
  }

  function openSet(index: number) {
    setSetIndex(index)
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
          <div className="mawari-sets" role="group" aria-label="Word set">
            {category.sets.map((item, index) => (
              <button key={item.title} type="button" className={index === setIndex ? 'is-active' : ''} aria-pressed={index === setIndex} onClick={() => openSet(index)}>{item.title}</button>
            ))}
          </div>
          {word && selectedSet && (
            <section className="mawari-word" aria-label={`${selectedSet.title} word ${wordIndex + 1} of ${selectedSet.words.length}`}>
              <div className="mawari-word-count">{wordIndex + 1} / {selectedSet.words.length}</div>
              <div className="mawari-word-main">
                <div className="mawari-japanese" lang="ja" aria-live="polite">{word.japanese}</div>
                <button type="button" className="mawari-sound" onClick={() => speakJapanese(word.japanese)} aria-label={`Hear ${word.japanese}`} title="Hear word"><Volume2 size={22} /></button>
              </div>
              <div className="mawari-reading" lang="ja">{word.reading}</div>
              <div className="mawari-english">{word.english}</div>
              <div className="mawari-word-nav">
                <button type="button" onClick={() => setWordIndex((current) => Math.max(0, current - 1))} disabled={wordIndex === 0} aria-label="Previous word" title="Previous word"><ChevronLeft size={23} /></button>
                <button type="button" onClick={() => setWordIndex((current) => Math.min(selectedSet.words.length - 1, current + 1))} disabled={wordIndex === selectedSet.words.length - 1} aria-label="Next word" title="Next word"><ChevronRight size={23} /></button>
              </div>
            </section>
          )}
        </>
      )}
    </main>
  )
}
