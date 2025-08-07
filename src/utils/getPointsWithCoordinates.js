export default (index, coordinates, points, type) =>
	points[type]
		.map((point, i) => (i === index ? coordinates : point.coordinates))
		.filter((point) => point);
