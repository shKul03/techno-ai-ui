import ReactMarkdown from 'react-markdown'
import styles from './ChatMessage.module.css'

export default function ChatMessage({
  message,
  showFollowUps = false,
  onFollowUpSelect,
}) {
  const isUser = message.role === 'user'
  const hasFollowUps = (
    !isUser &&
    showFollowUps &&
    message.follow_ups?.length > 0
  )

  return (
    <div className={`${styles.wrapper} ${isUser ? styles.userWrapper : styles.assistantWrapper}`}>
      {!isUser && (
        <div className={styles.label}>W&B ASSISTANT</div>
      )}
      <div className={`${styles.bubble} ${isUser ? styles.userBubble : styles.assistantBubble}`}>
        {isUser ? (
          message.content.split('\n').map((line, i) => (
            line
              ? <p key={i} className={styles.line}>{line}</p>
              : <br key={i} />
          ))
        ) : (
          <ReactMarkdown
            className={styles.markdown}
            components={{
              p: ({children}) => (
                <p className={styles.line}>{children}</p>
              ),
              li: ({children}) => (
                <li className={styles.listItem}>{children}</li>
              ),
              ul: ({children}) => (
                <ul className={styles.list}>{children}</ul>
              ),
              strong: ({children}) => (
                <strong className={styles.bold}>{children}</strong>
              ),
            }}
          >
            {message.content}
          </ReactMarkdown>
        )}
      </div>
      {hasFollowUps && (
        <div className={styles.followUps}>
          {message.follow_ups.map((q) => (
            <button
              key={q}
              className={styles.followUpPill}
              onClick={() => onFollowUpSelect(q)}
            >
              {q}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
