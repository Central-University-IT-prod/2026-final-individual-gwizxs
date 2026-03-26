export const MOCK_THEMES_R2 = [
	{
		name: 'Литература',
		questions: [
			{ id: 'R2-1-1', theme: 'Литература', price: 200, text: 'Кто написал "Войну и мир"?', answer: 'Лев Толстой', type: 'normal' as const, mediaType: 'video' as const, mediaUrl: 'https://assets.mixkit.co/videos/15882/15882-720.mp4' },
			{ id: 'R2-1-2', theme: 'Литература', price: 400, text: 'Автор произведения "Преступление и наказание"?', answer: 'Федор Достоевский', type: 'auction' as const },
			{ id: 'R2-1-3', theme: 'Литература', price: 600, text: 'Как звали главного героя "Мертвых душ"?', answer: 'Чичиков', type: 'cat' as const, catTheme: 'Имена' },
			{ id: 'R2-1-4', theme: 'Литература', price: 800, text: 'В каком городе происходит действие романа "Мастер и Маргарита"?', answer: 'Москва', type: 'normal' as const },
			{ id: 'R2-1-5', theme: 'Литература', price: 1000, text: 'Кто написал стихотворение "Парус"?', answer: 'М.Ю. Лермонтов', type: 'normal' as const },
		],
	},
	{
		name: 'Кино',
		questions: [
			{ id: 'R2-2-1', theme: 'Кино', price: 200, text: 'Режиссер фильма "Аватар"?', answer: 'Джеймс Кэмерон', type: 'normal' as const, mediaType: 'image' as const, mediaUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeOs_FiGav3YmGZmW_r9xQSbbjTmwlHkrbPQ&s' },
			{ id: 'R2-2-2', theme: 'Кино', price: 400, text: 'Какая матрица была у Нео?', answer: 'Матрица', type: 'normal' as const },
			{ id: 'R2-2-3', theme: 'Кино', price: 600, text: 'Кто сыграл Железного человека?', answer: 'Роберт Дауни мл.', type: 'normal' as const },
			{ id: 'R2-2-4', theme: 'Кино', price: 800, text: 'Оскароносный фильм про Титаник вышел в каком году?', answer: '1997', type: 'cat' as const, catTheme: 'Даты' },
			{ id: 'R2-2-5', theme: 'Кино', price: 1000, text: 'Главный злодей в "Мстителях"?', answer: 'Танос', type: 'auction' as const },
		],
	},
	{
		name: 'Космос',
		questions: [
			{ id: 'R2-3-1', theme: 'Космос', price: 200, text: 'Первая планета от Солнца?', answer: 'Меркурий', type: 'normal' as const },
			{ id: 'R2-3-2', theme: 'Космос', price: 400, text: 'Какая планета красная?', answer: 'Марс', type: 'normal' as const },
			{ id: 'R2-3-3', theme: 'Космос', price: 600, text: 'Самая большая планета?', answer: 'Юпитер', type: 'normal' as const },
			{ id: 'R2-3-4', theme: 'Космос', price: 800, text: 'Сколько лун у Земли?', answer: 'Одна', type: 'normal' as const, mediaType: 'video' as const, mediaUrl: 'https://assets.mixkit.co/videos/29351/29351-720.mp4' },
			{ id: 'R2-3-5', theme: 'Космос', price: 1000, text: 'Галактика, в которой мы живем?', answer: 'Млечный путь', type: 'normal' as const },
		],
	},
	{
		name: 'Искусство',
		questions: [
			{ id: 'R2-4-1', theme: 'Искусство', price: 200, text: 'Кто написал "Мону Лизу"?', answer: 'Леонардо да Винчи', type: 'normal' as const, mediaType: 'image' as const, mediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg' },
			{ id: 'R2-4-2', theme: 'Искусство', price: 400, text: 'Кто отрезал себе ухо?', answer: 'Ван Гог', type: 'normal' as const },
			{ id: 'R2-4-3', theme: 'Искусство', price: 600, text: 'Автор "Черного квадрата"?', answer: 'Казимир Малевич', type: 'cat' as const, catTheme: 'Художники' },
			{ id: 'R2-4-4', theme: 'Искусство', price: 800, text: 'Направление Сальвадора Дали?', answer: 'Сюрреализм', type: 'normal' as const },
			{ id: 'R2-4-5', theme: 'Искусство', price: 1000, text: 'Музей, где висит Мона Лиза?', answer: 'Лувр', type: 'normal' as const },
		],
	},
	{
		name: 'Музыка',
		questions: [
			{ id: 'R2-5-1', theme: 'Музыка', price: 200, text: 'Группа "The Beatles" из какого города?', answer: 'Ливерпуль', type: 'normal' as const, mediaType: 'video' as const, mediaUrl: 'https://assets.mixkit.co/videos/23666/23666-720.mp4' },
			{ id: 'R2-5-2', theme: 'Музыка', price: 400, text: 'Король поп-музыки?', answer: 'Майкл Джексон', type: 'normal' as const },
			{ id: 'R2-5-3', theme: 'Музыка', price: 600, text: 'Какой композитор был глухим?', answer: 'Бетховен', type: 'normal' as const, mediaType: 'image' as const, mediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Beethoven.jpg' },
			{ id: 'R2-5-4', theme: 'Музыка', price: 800, text: 'Сколько струн у классической гитары?', answer: '6', type: 'normal' as const },
			{ id: 'R2-5-5', theme: 'Музыка', price: 1000, text: 'Инструмент Моцарта?', answer: 'Фортепиано', type: 'normal' as const },
		],
	},
	{
		name: 'Мифология',
		questions: [
			{ id: 'R2-6-1', theme: 'Мифология', price: 200, text: 'Главный бог Олимпа?', answer: 'Зевс', type: 'normal' as const },
			{ id: 'R2-6-2', theme: 'Мифология', price: 400, text: 'Бог моря у греков?', answer: 'Посейдон', type: 'normal' as const },
			{ id: 'R2-6-3', theme: 'Мифология', price: 600, text: 'Римское имя бога войны?', answer: 'Марс', type: 'normal' as const },
			{ id: 'R2-6-4', theme: 'Мифология', price: 800, text: 'Трехголовый пес, страж Аида?', answer: 'Цербер', type: 'normal' as const },
			{ id: 'R2-6-5', theme: 'Мифология', price: 1000, text: 'Богиня любви и красоты?', answer: 'Афродита', type: 'normal' as const },
		],
	},
]
