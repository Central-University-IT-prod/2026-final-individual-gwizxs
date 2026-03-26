import { useCallback } from 'react'

export const useKeyFormatter = () => {
	const formatKey = useCallback((code: string): string => {
		let displayKey = code

		if (displayKey.startsWith('Key')) displayKey = displayKey.replace('Key', '')
		if (displayKey.startsWith('Digit')) displayKey = displayKey.replace('Digit', '')
		if (displayKey === 'Space') displayKey = 'SPC'
		if (displayKey === 'Enter') displayKey = 'ENT'
		if (displayKey === 'Backspace') displayKey = 'BSP'
		if (displayKey === 'ArrowUp') displayKey = '↑'
		if (displayKey === 'ArrowDown') displayKey = '↓'
		if (displayKey === 'ArrowLeft') displayKey = '←'
		if (displayKey === 'ArrowRight') displayKey = '→'
		if (displayKey === 'Backquote') displayKey = '`'
		if (displayKey === 'Minus') displayKey = '-'
		if (displayKey === 'Equal') displayKey = '='
		if (displayKey === 'BracketLeft') displayKey = '['
		if (displayKey === 'BracketRight') displayKey = ']'
		if (displayKey === 'Backslash') displayKey = '\\'
		if (displayKey === 'Semicolon') displayKey = ';'
		if (displayKey === 'Quote') displayKey = "'"
		if (displayKey === 'Comma') displayKey = ','
		if (displayKey === 'Period') displayKey = '.'
		if (displayKey === 'Slash') displayKey = '/'
		if (displayKey === 'Tab') displayKey = 'TAB'
		if (displayKey === 'CapsLock') displayKey = 'CAPS'
		if (displayKey === 'ShiftLeft') displayKey = 'LSH'
		if (displayKey === 'ShiftRight') displayKey = 'RSH'
		if (displayKey === 'ControlLeft') displayKey = 'LCT'
		if (displayKey === 'ControlRight') displayKey = 'RCT'
		if (displayKey === 'AltLeft') displayKey = 'LAL'
		if (displayKey === 'AltRight') displayKey = 'RAL'
		if (displayKey === 'MetaLeft') displayKey = 'WIN'
		if (displayKey === 'MetaRight') displayKey = 'WIN'

		return displayKey.toUpperCase()
	}, [])

	return { formatKey }
}
