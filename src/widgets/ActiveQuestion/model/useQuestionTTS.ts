import { useEffect, useState } from 'react'

export const useQuestionTTS = (text: string) => {
	const [isPlaying, setIsPlaying] = useState(false)

	const handleSpeak = () => {
		if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
			if (isPlaying) {
				window.speechSynthesis.cancel()
				setIsPlaying(false)
				return
			}

			const utterance = new SpeechSynthesisUtterance(text)
			utterance.lang = 'ru-RU'
			utterance.onend = () => setIsPlaying(false)
			utterance.onerror = () => setIsPlaying(false)

			setIsPlaying(true)
			window.speechSynthesis.speak(utterance)
		}
	}

	const stopSpeaking = () => {
		if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
			window.speechSynthesis.cancel()
			setIsPlaying(false)
		}
	}

	useEffect(() => {
		return () => {
			stopSpeaking()
		}
	}, [])

	return { isPlaying, handleSpeak, stopSpeaking }
}
