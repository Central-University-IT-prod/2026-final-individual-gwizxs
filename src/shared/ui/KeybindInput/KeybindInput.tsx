import { Tooltip } from '@mantine/core'
import { useEffect, useRef, useState } from 'react'
import { PlayerColor } from 'shared/const/game'
import { useKeyFormatter } from 'shared/library/hooks/useKeyFormatter'
import s from './KeybindInput.module.scss'
import { useTranslation } from 'react-i18next'

interface KeybindInputProps {
	value: string
	onChange: (key: string) => void
	color?: PlayerColor
}

export const KeybindInput = (props: KeybindInputProps) => {
	const { value, onChange, color = PlayerColor.Cyan } = props
	const [isListening, setIsListening] = useState(false)
	const buttonRef = useRef<HTMLButtonElement>(null)
	const { formatKey } = useKeyFormatter()
	const { t } = useTranslation()

	useEffect(() => {
		if (!isListening) return

		const handleKeyDown = (e: KeyboardEvent) => {
			e.preventDefault()
			e.stopPropagation()

			const formattedKey = formatKey(e.code)

			onChange(formattedKey)
			setIsListening(false)
			buttonRef.current?.blur()
		}

		window.addEventListener('keydown', handleKeyDown)
		return () => window.removeEventListener('keydown', handleKeyDown)
	}, [isListening, onChange, formatKey])

	const handleClick = () => {
		setIsListening(true)
	}

	const handleBlur = () => {
		setIsListening(false)
	}

	return (
		<Tooltip label={t('Нажмите для выбора клавиши')} withArrow position="top">
			<button
				ref={buttonRef}
				type="button"
				className={`${s.keybindInput} ${s[color]} ${isListening ? s.listening : ''}`}
				onClick={handleClick}
				onBlur={handleBlur}
			>
				{isListening ? '...' : value}
			</button>
		</Tooltip>
	)
}
