export default function formatNumberWithSpaces(x: number) {
	return x
		.toString()
		.split(".")[0]
		.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
