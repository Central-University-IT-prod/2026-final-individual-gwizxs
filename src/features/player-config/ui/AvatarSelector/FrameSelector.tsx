import { SegmentedControl, Text } from '@mantine/core'
import { isUnlocked } from '../../model/helpers'
import { useTranslation } from 'react-i18next'

interface FrameSelectorProps {
   frame: string
   onFrameChange: (frame: string) => void
   inventory: string[]
}

export const FrameSelector = ({ frame, onFrameChange, inventory }: FrameSelectorProps) => {
   const { t } = useTranslation()
   return (
      <>
         <Text size="sm" c="dimmed" mt={16} mb={8}>{t('Рамка аватара')}</Text>
         <SegmentedControl
            value={frame}
            onChange={onFrameChange}
            data={[
               {
                  label: 'Круг',
                  value: 'circle',
                  disabled: !isUnlocked('frame_circle', inventory)
               },
               {
                  label: 'Квадрат',
                  value: 'square',
                  disabled: !isUnlocked('frame_square', inventory)
               },
               {
                  label: 'Многогранник',
                  value: 'hexagon',
                  disabled: !isUnlocked('frame_hexagon', inventory)
               },
            ]}
            fullWidth
            radius="md"
            data-testid="frame-selector"
         />
      </>
   )
}
