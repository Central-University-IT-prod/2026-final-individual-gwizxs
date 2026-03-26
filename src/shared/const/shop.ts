
export interface ShopItem {
	id: string
	type: 'frame' | 'color' | 'accessory'
	name: string
	price: number
	value: string
	preview?: string
}

const ITEMS: ShopItem[] = [
	{ id: 'frame_square', type: 'frame', name: 'Квадрат', price: 50, value: 'square' },
	{ id: 'acc_glow', type: 'accessory', name: 'Свечение', price: 200, value: 'glow' },
	{ id: 'frame_hexagon', type: 'frame', name: 'Многогранник', price: 300, value: 'hexagon' },

	{ id: 'color_orange', type: 'color', name: 'Оранжевый', price: 100, value: 'orange' },
	{ id: 'color_green', type: 'color', name: 'Зеленый', price: 100, value: 'green' },
	{ id: 'color_red', type: 'color', name: 'Ярость', price: 120, value: 'red' },
]

export const SHOP_ITEMS = ITEMS.sort((a, b) => a.price - b.price)
