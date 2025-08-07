export const distributionOptions = [
	{
		key: "queue",
		value: "queue",
		label: "Распределение заказов согласно очереди на стоянках",
	},
	{
		key: "gps",
		value: "gps",
		label: "Распределение заказов согласно GPS координат",
	},
	{
		key: "combinedParkingRadius",
		value: "combinedParkingRadius",
		label: "Комбинированный режим распределения (стоянка / радиус)",
	},
	{
		key: "combinedRadiusParking",
		value: "combinedRadiusParking",
		label: "Комбинированный режим распределения (радиус / стоянка)",
	},
];

export const checkBoxFunctions = [
	{
		id: Math.random(),
		title: "Первый блок",
		content: [
			{
				id: Math.random(),
				textContent:
					"Автоматически отправлять заказ на распределение через",
				time: "секунд",
			},
			{
				id: Math.random(),
				textContent: "Предлагать заказ по радиусу исполнителю",
				time: "секунд",
			},
			{
				id: Math.random(),
				textContent:
					"Предлагать заказ по стоянкам исполнителю (распределение по стоянкам)",
				time: "секунд",
			},
			{
				id: Math.random(),
				textContent: "Время нахождения заказа в свободном эфире",
				time: "секунд",
			},
			{
				id: Math.random(),
				textContent: "Повторная отправка заказа на распределение через",
				time: "секунд",
			},
			{
				id: Math.random(),
				textContent: "Отправка заказа на внутреннею биржу через",
				time: "секунд",
			},
			{
				id: Math.random(),
				textContent: "Отправка заказа на внешнюю биржу через",
				time: "секунд",
			},
		],
	},
	{
		id: Math.random(),
		title: "Второй блок",
		content: [
			{
				id: Math.random(),
				textContent:
					"Предлагать заказы из свободного эфира исполнителям при нахождении в радиусе поиска",
				time: undefined,
			},
			{
				id: Math.random(),
				textContent:
					"Предлагать заказы из свободного эфира исполнителям, выполняющим заказ в направлении адреса подачи (с учетом времени доезда и подачи)",
				time: undefined,
			},
			{
				id: Math.random(),
				textContent:
					"Учитывать сколько времени исполнитель был без заказа с начала смены",
				time: undefined,
			},
			{
				id: Math.random(),
				textContent:
					"Учитывать сколько времени исполнитель был без заказа за последние",
				time: "часов",
			},
			{
				id: Math.random(),
				textContent:
					"Учитывать баланс исполнителя при распределении безналичных заказов",
				time: undefined,
			},
			{
				id: Math.random(),
				textContent:
					"Учитывать баланс исполнителя при распределении заказов с оплатой через терминал",
				time: undefined,
			},
			{
				id: Math.random(),
				textContent:
					"Учитывать баланс исполнителя при распределении заказов с оплатой картой",
				time: undefined,
			},
			{
				id: Math.random(),
				textContent:
					"Учитывать баланс исполнителя при распределении заказов с оплатой картой по ссылке",
				time: undefined,
			},
			{
				id: Math.random(),
				textContent:
					"Учитывать при поиске пожелания заказчика относительно исполнителя: запрещен, в приоритете, не желателен",
				time: undefined,
			},
			{
				id: Math.random(),
				textContent:
					"Учитывать при поиске пожелания исполнителя относительно заказчика: запрещен, в приоритете, не желателен",
				time: undefined,
			},
		],
	},
	{
		id: Math.random(),
		title: "Третий блок",
		content: [
			{
				id: Math.random(),
				textContent: "Время подачи исполнителя на заказ по умолчанию",
				time: "минут",
			},
			{
				id: Math.random(),
				textContent: "Время валидности координат водителя",
				time: "мс",
			},
			{
				id: Math.random(),
				textContent: "Время обновления координат водителя",
				time: "мс",
			},
		],
	},
	{
		id: Math.random(),
		title: "Четвертый блок",
		content: [
			{
				id: Math.random(),
				textContent:
					"Скрывать заказы из свободного эфира при предложении исполнителю",
				time: undefined,
			},
			{
				id: Math.random(),
				textContent:
					"Ограничить видимость заказов в свободном эфире исполнителям радиусом",
				time: "км от их местоположения",
			},
			{
				id: Math.random(),
				textContent:
					"Запретить распределять заказы исполнителям других филиалов",
				time: undefined,
			},
			{
				id: Math.random(),
				textContent:
					"Запретить выполнять заказы из свободного эфира исполнителям с других филиалов",
				time: undefined,
			},
			{
				id: Math.random(),
				textContent:
					"Исключить исполнителей других филиалов с общего распределения заказов",
				time: undefined,
			},
			{
				id: Math.random(),
				textContent:
					"Запретить автоматически предлагать заказы с внутренней биржи",
				time: undefined,
			},
			{
				id: Math.random(),
				textContent:
					"Запретить автоматически предлагать заказы с внешней биржи",
				time: undefined,
			},
		],
	},
];
