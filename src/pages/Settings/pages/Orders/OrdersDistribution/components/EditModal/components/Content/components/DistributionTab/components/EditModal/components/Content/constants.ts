export const columns = [
	{ id: Math.random().toString(), label: "Время с" },
	{ id: Math.random().toString(), label: "Время по" },
	{ id: Math.random().toString(), label: "Радиус от, м." },
	{ id: Math.random().toString(), label: "Радиус до, м." },
	{ id: Math.random().toString(), label: "Настройки" },
];

export const defaultColumnsId = columns.map(({ id }) => id);
