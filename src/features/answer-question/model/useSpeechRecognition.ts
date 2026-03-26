import { useEffect, useRef, useState } from 'react'

interface ISpeechRecognition {
	start: () => void
	stop: () => void
	continuous: boolean
	interimResults: boolean
	lang: string
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	onresult: (event: any) => void
	onerror: () => void
	onend: () => void
}

interface UseSpeechRecognitionProps {
	onResult: (transcript: string) => void
}

export const useSpeechRecognition = ({ onResult }: UseSpeechRecognitionProps) => {
	const [isListening, setIsListening] = useState(false)
	const [recognition, setRecognition] = useState<ISpeechRecognition | null>(null)

	const onResultRef = useRef(onResult)
	useEffect(() => {
		onResultRef.current = onResult
	}, [onResult])

	useEffect(() => {
		if (typeof window !== 'undefined') {
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
			if (SpeechRecognition) {
				const rec = new SpeechRecognition()
				rec.continuous = false
				rec.interimResults = false
				rec.lang = 'ru-RU'

				// eslint-disable-next-line @typescript-eslint/no-explicit-any
				rec.onresult = (event: any) => {
					const transcript = event.results[0][0].transcript
					if (onResultRef.current) {
						onResultRef.current(transcript)
					}
					setIsListening(false)
				}

				rec.onerror = () => {
					setIsListening(false)
				}

				rec.onend = () => {
					setIsListening(false)
				}

				setRecognition(rec)
			}
		}
	}, [])

	const toggleListening = () => {
		if (!recognition) return
		if (isListening) {
			recognition.stop()
			setIsListening(false)
		} else {
			recognition.start()
			setIsListening(true)
		}
	}

	return { isListening, recognition, toggleListening }
}
