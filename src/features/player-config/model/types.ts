import { PlayerColor } from 'shared/const/game'

export interface AvatarSelectorProps {
   value: string
   onChange: (value: string) => void
   color: string
   onColorChange: (color: PlayerColor) => void
   frame: string
   onFrameChange: (frame: string) => void
   effect?: string
   onEffectChange?: (effect: string | undefined) => void
   defaultLabel?: string
   inventory?: string[]
   unavailableColors?: PlayerColor[]
   unavailableEmojis?: string[]
   showHint?: boolean
}

export interface StyleTabProps {
   color: string
   onColorChange: (color: PlayerColor) => void
   frame: string
   onFrameChange: (frame: string) => void
   effect?: string
   onEffectChange?: (effect: string | undefined) => void
   inventory: string[]
   unavailableColors: PlayerColor[]
}
