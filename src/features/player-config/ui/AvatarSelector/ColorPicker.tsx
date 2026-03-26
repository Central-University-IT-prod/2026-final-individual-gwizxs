import { ColorSwatch, Text } from '@mantine/core'
import { Lock } from 'lucide-react'
import { PlayerColor } from 'shared/const/game'
import { DEFAULT_COLORS, getColorId, getColorVar, isUnlocked } from '../../model/helpers'
import s from './AvatarSelector.module.scss'
import { useTranslation } from 'react-i18next'

interface ColorPickerProps {
   color: string
   onColorChange: (color: PlayerColor) => void
   inventory: string[]
   unavailableColors: PlayerColor[]
}

export const ColorPicker = (props: ColorPickerProps) => {
   const { color, onColorChange, inventory, unavailableColors } = props
   const COLORS = Object.values(PlayerColor)
   const { t } = useTranslation()

   return (
      <>
         <Text size="sm" c="dimmed" mb={8}>{t('Цвет профиля')}</Text>
         <div className={s.colorGrid}>
            {COLORS.map((c) => {
               const unlocked = isUnlocked(getColorId(c), inventory)
               const isDefaultColor = DEFAULT_COLORS.includes(c)
               const isUnavailable = !isDefaultColor && unavailableColors.includes(c) && color !== c

               return (
                  <div key={c} className={s.swatchWrapper}>
                     <ColorSwatch
                        component="button"
                        color={getColorVar(c)}
                        onClick={() => unlocked && !isUnavailable && onColorChange(c)}
                        style={{
                           cursor: (unlocked && !isUnavailable) ? 'pointer' : 'not-allowed',
                           opacity: color === c ? 1 : (unlocked && !isUnavailable) ? 0.5 : 0.2,
                           border: 'none',
                           filter: isUnavailable ? 'grayscale(100%)' : 'none'
                        }}
                        data-testid={`color-swatch-${c}`}
                     />
                     {!unlocked && (
                        <div className={s.lockIcon}>
                           <Lock size={12} />
                        </div>
                     )}
                  </div>
               )
            })}
         </div>
      </>
   )
}
