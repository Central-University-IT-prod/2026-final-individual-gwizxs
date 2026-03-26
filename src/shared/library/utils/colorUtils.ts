import { PlayerColor } from 'shared/const/game'

export const getColorVar = (color: PlayerColor | string): string => {
	switch (color) {
		case PlayerColor.Cyan:
			return 'var(--cyan)'
		case PlayerColor.Magenta:
			return 'var(--purple)'
		case PlayerColor.Gold:
			return 'var(--yellow)'
		case PlayerColor.Orange:
			return 'var(--orange)'
		case PlayerColor.Green:
			return 'var(--green)'
		case PlayerColor.Red:
			return 'var(--red)'
		default:
			return 'var(--cyan)'
	}
}
