import { useState } from 'react'
import { ArrowRight, RotateCcw, Volume2 } from 'lucide-react'
import { speakJapanese } from '../lib/speech'
import './Mawari.css'

type CheckoutBeat = {
  id: string
  intent: string
  lines: readonly [string, string]
  meaning: string
  choices: readonly string[]
  replies: readonly { japanese: string; english: string }[]
  words: readonly { japanese: string; meaning: string }[]
}

const CHECKOUT: readonly CheckoutBeat[] = [
  {
    id: 'heat',
    intent: 'Heating the food',
    lines: ['こちら、温めますか？', '温めはどうされますか？'],
    meaning: 'Would you like this heated?',
    choices: ['Heating the food', 'Choosing a bag', 'How to pay'],
    replies: [
      { japanese: 'はい、お願いします。', english: 'Yes, please.' },
      { japanese: 'そのままで大丈夫です。', english: 'It is fine as it is.' },
    ],
    words: [{ japanese: '温める', meaning: 'to heat' }, { japanese: 'そのまま', meaning: 'as it is' }],
  },
  {
    id: 'bag',
    intent: 'Choosing a bag',
    lines: ['袋はどうしますか？', '袋はご利用ですか？'],
    meaning: 'Would you like a bag?',
    choices: ['Choosing a bag', 'Heating the food', 'Getting a receipt'],
    replies: [
      { japanese: '一枚お願いします。', english: 'One, please.' },
      { japanese: '袋は大丈夫です。', english: 'No bag, thanks.' },
    ],
    words: [{ japanese: '袋', meaning: 'bag' }, { japanese: '一枚', meaning: 'one flat item' }],
  },
  {
    id: 'payment',
    intent: 'How to pay',
    lines: ['お支払いはどうされますか？', 'お支払い方法は？'],
    meaning: 'How would you like to pay?',
    choices: ['How to pay', 'Choosing a bag', 'Getting a receipt'],
    replies: [
      { japanese: 'カードでお願いします。', english: 'By card, please.' },
      { japanese: '現金でお願いします。', english: 'In cash, please.' },
    ],
    words: [{ japanese: '支払い', meaning: 'payment' }, { japanese: '現金', meaning: 'cash' }],
  },
]

export function Mawari() {
  const [beatIndex, setBeatIndex] = useState(0)
  const [variation, setVariation] = useState(0)
  const [guess, setGuess] = useState<string | null>(null)
  const [reply, setReply] = useState<string | null>(null)
  const [showTranscript, setShowTranscript] = useState(false)
  const beat = CHECKOUT[beatIndex]!
  const line = beat.lines[variation]
  const understood = guess === beat.intent
  const finished = beatIndex === CHECKOUT.length - 1 && reply !== null

  function replay() {
    speakJapanese(line)
  }

  function changeWording() {
    setVariation((current) => 1 - current)
    setGuess(null)
    setReply(null)
    setShowTranscript(false)
  }

  function next() {
    setBeatIndex((current) => current + 1)
    setGuess(null)
    setReply(null)
    setShowTranscript(false)
  }

  function restart() {
    setBeatIndex(0)
    setVariation((current) => 1 - current)
    setGuess(null)
    setReply(null)
    setShowTranscript(false)
  }

  return (
    <main className="mawari">
      <header className="mawari-header">
        <span className="mawari-kicker">回 MAWARI / EVERYDAY JAPANESE</span>
        <h1>Konbini checkout</h1>
        <p>You're buying a meal. The clerk speaks first.</p>
      </header>

      <div className="mawari-progress" aria-label={`Exchange ${beatIndex + 1} of ${CHECKOUT.length}`}>
        {CHECKOUT.map((item, index) => <span key={item.id} className={index <= beatIndex ? 'is-current' : ''} />)}
      </div>

      <section className="mawari-exchange" aria-label="Checkout conversation">
        <div className="mawari-speaker"><span className="mawari-speaker-mark" lang="ja">店</span><span>CLERK</span></div>
        <div className="mawari-audio-row">
          <button type="button" className="mawari-listen" onClick={replay}>
            <Volume2 size={21} aria-hidden="true" /> Listen
          </button>
          {!understood && <button type="button" className="mawari-text-button" onClick={() => setShowTranscript((current) => !current)}>
            {showTranscript ? 'Hide text' : 'Show text'}
          </button>}
        </div>
        {(showTranscript || understood) && <p className="mawari-transcript" lang="ja">{line}</p>}
        {understood && <p className="mawari-translation">{beat.meaning}</p>}
      </section>

      {!understood ? (
        <section className="mawari-response" aria-label="Understand the clerk">
          <h2>What did the clerk ask?</h2>
          <div className="mawari-options">
            {beat.choices.map((choice) => (
              <button key={choice} type="button" className={guess === choice ? 'is-incorrect' : ''} onClick={() => setGuess(choice)}>
                {choice}
              </button>
            ))}
          </div>
          {guess && <p className="mawari-feedback" role="status">Try listening for the key word. You can replay or show the text.</p>}
        </section>
      ) : (
        <section className="mawari-response" aria-label="Answer the clerk">
          <h2>How would you reply?</h2>
          <div className="mawari-options">
            {beat.replies.map((option) => (
              <button key={option.japanese} type="button" className={reply === option.japanese ? 'is-selected' : ''} onClick={() => setReply(option.japanese)}>
                <span lang="ja">{option.japanese}</span><small>{option.english}</small>
              </button>
            ))}
          </div>
          {reply && <button type="button" className="mawari-reply-audio" onClick={() => speakJapanese(reply)}><Volume2 size={17} aria-hidden="true" /> Hear your reply</button>}
        </section>
      )}

      {understood && (
        <div className="mawari-words">
          {beat.words.map((word) => <span key={word.japanese}><b lang="ja">{word.japanese}</b> {word.meaning}</span>)}
        </div>
      )}

      <footer className="mawari-actions">
        {finished && <p className="mawari-complete" role="status">Checkout complete.</p>}
        {reply && !finished && <button type="button" className="mawari-next" onClick={next}>Continue <ArrowRight size={18} aria-hidden="true" /></button>}
        {finished && <button type="button" className="mawari-next" onClick={restart}>Another checkout <RotateCcw size={18} aria-hidden="true" /></button>}
        <button type="button" className="mawari-variant" onClick={changeWording}><RotateCcw size={16} aria-hidden="true" /> Different wording</button>
      </footer>
    </main>
  )
}
