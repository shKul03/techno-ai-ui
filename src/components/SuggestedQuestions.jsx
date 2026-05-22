import styles from './SuggestedQuestions.module.css'

const QUESTIONS = [
  'What services does Word & Brown offer?',
  'How do I get a quote?',
  'Tell me about small group insurance.',
  'How can I contact Word & Brown?',
]

export default function SuggestedQuestions({ onSelect }) {
  return (
    <div className={styles.container}>
      <p className={styles.hint}>Try asking</p>
      <div className={styles.pills}>
        {QUESTIONS.map((q) => (
          <button key={q} className={styles.pill} onClick={() => onSelect(q)}>
            {q}
          </button>
        ))}
      </div>
    </div>
  )
}
