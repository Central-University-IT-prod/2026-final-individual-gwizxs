export const MOCK_THEMES_R1 = [
	{
		name: 'Стартапы',
		questions: [
			{ id: '1-1', theme: 'Стартапы', price: 100, text: 'Основатель Tesla?', answer: 'Илон Маск', type: 'normal' as const, mediaType: 'image' as const, mediaUrl: 'https://tesla-automobile.ru/wp-content/uploads/2019/11/Cybertruck-Tesla-1-600x300.jpg' },
			{ id: '1-2', theme: 'Стартапы', price: 200, text: 'Год основания Google?', answer: '1998', type: 'auction' as const },
			{ id: '1-3', theme: 'Стартапы', price: 300, text: 'Кто создал Facebook?', answer: 'Марк Цукерберг', type: 'cat' as const, catTheme: 'Соцсети' },
			{ id: '1-4', theme: 'Стартапы', price: 400, text: 'Первый iPhone вышел в?', answer: '2007', type: 'normal' as const },
			{ id: '1-5', theme: 'Стартапы', price: 500, text: 'Что означает MVP?', answer: 'Minimum Viable Product', type: 'normal' as const },
		],
	},
	{
		name: 'Программирование',
		questions: [
			{ id: '2-1', theme: 'Программирование', price: 100, text: 'Автор языка Python?', answer: 'Гвидо ван Россум', type: 'normal' as const, mediaType: 'video' as const, mediaUrl: 'https://assets.mixkit.co/videos/46686/46686-720.mp4' },
			{ id: '2-2', theme: 'Программирование', price: 200, text: 'Что такое HTML?', answer: 'HyperText Markup Language', type: 'normal' as const },
			{ id: '2-3', theme: 'Программирование', price: 300, text: 'Год создания JavaScript?', answer: '1995', type: 'normal' as const },
			{ id: '2-4', theme: 'Программирование', price: 400, text: 'Что означает ООП?', answer: 'Объектно-ориентированное программирование', type: 'cat' as const, catTheme: 'Паттерны' },
			{ id: '2-5', theme: 'Программирование', price: 500, text: 'Автор языка C?', answer: 'Деннис Ритчи', type: 'auction' as const },
		],
	},
	{
		name: 'История',
		questions: [
			{ id: '3-1', theme: 'История', price: 100, text: 'Год начала Второй мировой?', answer: '1939', type: 'normal' as const },
			{ id: '3-2', theme: 'История', price: 200, text: 'Первый президент США?', answer: 'Джордж Вашингтон', type: 'normal' as const, mediaType: 'image' as const, mediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/b6/Gilbert_Stuart_Williamstown_Portrait_of_George_Washington.jpg' },
			{ id: '3-3', theme: 'История', price: 300, text: 'Год падения Берлинской стены?', answer: '1989', type: 'normal' as const },
			{ id: '3-4', theme: 'История', price: 400, text: 'Столица Византии?', answer: 'Константинополь', type: 'normal' as const },
			{ id: '3-5', theme: 'История', price: 500, text: 'Год первого полета в космос?', answer: '1961', type: 'normal' as const },
		],
	},
	{
		name: 'География',
		questions: [
			{ id: '4-1', theme: 'География', price: 100, text: 'Столица Франции?', answer: 'Париж', type: 'normal' as const, mediaType: 'image' as const, mediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/La_Tour_Eiffel_vue_de_la_Tour_Saint-Jacques%2C_Paris_ao%C3%BBt_2014_%282%29.jpg' },
			{ id: '4-2', theme: 'География', price: 200, text: 'Самая длинная река в мире?', answer: 'Амазонка', type: 'normal' as const },
			{ id: '4-3', theme: 'География', price: 300, text: 'Сколько океанов на Земле?', answer: '5', type: 'normal' as const },
			{ id: '4-4', theme: 'География', price: 400, text: 'Самая высокая гора?', answer: 'Эверест', type: 'normal' as const },
			{ id: '4-5', theme: 'География', price: 500, text: 'Самая большая пустыня?', answer: 'Сахара', type: 'normal' as const },
		],
	},
	{
		name: 'Наука',
		questions: [
			{ id: '5-1', theme: 'Наука', price: 100, text: 'Автор теории относительности?', answer: 'Альберт Эйнштейн', type: 'normal' as const },
			{ id: '5-2', theme: 'Наука', price: 200, text: 'Формула воды?', answer: 'H2O', type: 'normal' as const, mediaType: 'video' as const, mediaUrl: 'https://assets.mixkit.co/videos/1164/1164-720.mp4' },
			{ id: '5-3', theme: 'Наука', price: 300, text: 'Скорость света в км/с?', answer: '300000', type: 'normal' as const },
			{ id: '5-4', theme: 'Наука', price: 400, text: 'Кто открыл пенициллин?', answer: 'Александр Флеминг', type: 'normal' as const },
			{ id: '5-5', theme: 'Наука', price: 500, text: 'Самый распространенный газ в атмосфере?', answer: 'Азот', type: 'normal' as const },
		],
	},
	{
		name: 'Спорт',
		questions: [
			{ id: '6-1', theme: 'Спорт', price: 100, text: 'Сколько игроков в футбольной команде?', answer: '11', type: 'normal' as const, mediaType: 'video' as const, mediaUrl: 'https://assets.mixkit.co/videos/43484/43484-720.mp4' },
			{ id: '6-2', theme: 'Спорт', price: 200, text: 'Где проходили Олимпийские игры 2020?', answer: 'Токио', type: 'normal' as const },
			{ id: '6-3', theme: 'Спорт', price: 300, text: 'Родина олимпийских игр?', answer: 'Греция', type: 'normal' as const },
			{ id: '6-4', theme: 'Спорт', price: 400, text: 'Сколько сетов в волейболе?', answer: '5', type: 'normal' as const },
			{ id: '6-5', theme: 'Спорт', price: 500, text: 'Самый титулованный теннисист?', answer: 'Роджер Федерер', type: 'normal' as const },
		],
	},
]