import { Switch, Text } from '@mantine/core'
import { isUnlocked } from '../../model/helpers'
import s from './AvatarSelector.module.scss'

interface EffectToggleProps {
   effect?: string
   onEffectChange: (effect: string | undefined) => void
   inventory: string[]
}

export const EffectToggle = ({ effect, onEffectChange, inventory }: EffectToggleProps) => {
   return (
      <>
         <Text size="sm" c="dimmed" mt={16} mb={8}>Эффекты</Text>
         <div className={s.effectsList}>
            <Switch
               label="Свечение"
               checked={effect === 'glow'}
               onChange={(e) => onEffectChange(e.currentTarget.checked ? 'glow' : undefined)}
               disabled={!isUnlocked('acc_glow', inventory)}
               color="yellow"
            />
         </div>
      </>
   )
}
