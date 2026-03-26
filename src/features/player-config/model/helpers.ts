import { PlayerColor } from 'shared/const/game'

export const EMOJIS = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨']
export const DEFAULT_COLORS = [PlayerColor.Cyan, PlayerColor.Magenta, PlayerColor.Gold]

export const getColorVar = (color: string): string => {
   switch (color) {
      case PlayerColor.Magenta: return 'var(--purple)'
      case PlayerColor.Gold: return 'var(--yellow)'
      case PlayerColor.Cyan: return 'var(--cyan)'
      case PlayerColor.Orange: return 'var(--orange)'
      case PlayerColor.Green: return 'var(--green)'
      case PlayerColor.Red: return 'var(--red)'
      default: return 'var(--cyan)'
   }
}

export const getColorId = (color: string): string => `color_${color}`
export const getFrameId = (frame: string): string => `frame_${frame}`

export const isUnlocked = (itemId: string, inventory: string[]): boolean => {
   return (
      inventory.includes(itemId) ||
      itemId === 'frame_circle' ||
      (itemId === 'acc_glow' && inventory.includes('frame_glow')) ||
      DEFAULT_COLORS.map(c => getColorId(c)).includes(itemId)
   )
}
