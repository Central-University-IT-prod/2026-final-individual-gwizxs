export interface QuestionData {
	id: string
	theme: string
	price: number
	text: string
	answer: string
	type: 'normal' | 'cat' | 'auction'
	catTheme?: string
	mediaType?: 'image' | 'video'
	mediaUrl?: string
}
