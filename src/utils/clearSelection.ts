function clearSelection() {
	const selection = document.getSelection();

	if (!selection) {
		return;
	}

	selection.empty();
}

export default clearSelection;
