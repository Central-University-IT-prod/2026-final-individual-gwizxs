import s from './AvatarSelector.module.scss'

interface EmojiGridProps {
   emojis: string[]
   onSelect: (emoji: string) => void
}

export const EmojiGrid = (props: EmojiGridProps) => {
   const { emojis, onSelect } = props

   return (
      <div className={s.emojiGrid}>
         {emojis.map((emoji) => (
            <button
               key={emoji}
               className={s.emojiButton}
               onClick={() => onSelect(emoji)}
               data-testid={`emoji-btn-${emoji}`}
            >
               {emoji}
            </button>
         ))}
      </div>
   )
}
