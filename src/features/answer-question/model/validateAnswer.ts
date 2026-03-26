/**
 *  расстояние Левенштейна 
 * AI
 */
const getLevenshteinDistance = (a: string, b: string): number => {
	if (!a.length) return b.length
	if (!b.length) return a.length

	let prev = Array.from({ length: b.length + 1 }, (_, i) => i)
	let curr = new Array(b.length + 1).fill(0)

	for (let i = 0; i < a.length; i++) {
		curr[0] = i + 1
		for (let j = 0; j < b.length; j++) {
			curr[j + 1] = Math.min(
				curr[j] + 1,
				prev[j + 1] + 1,
				prev[j] + (a[i] === b[j] ? 0 : 1)
			)
		}
		;[prev, curr] = [curr, prev]
	}

	return prev[b.length]
}

/**
 * Валидация ответа учетом опечаток (fuzzy match).
 * Прощает 1 опечатку для слов длиной до 5 символов, и до 2 опечаток для более длинных.
 */
export const validateAnswer = (answer: string, correctAnswer: string): boolean => {
	const normalizedInput = answer.trim().toLowerCase()
	const normalizedCorrect = correctAnswer.trim().toLowerCase()

	if (normalizedInput === normalizedCorrect) return true

	const maxTypos = normalizedCorrect.length <= 5 ? 1 : 2
	const distance = getLevenshteinDistance(normalizedInput, normalizedCorrect)

	return distance <= maxTypos
}
