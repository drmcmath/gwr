function loadPartials() {
	const slots = Array.from(document.querySelectorAll('[data-partial]'));
	return Promise.all(
		slots.map(async (slot) => {
			const name = slot.dataset.partial;
			const res = await fetch('partials/' + name + '.html');
			if (!res.ok) throw new Error('Failed to load partial: ' + name + ' (' + res.status + ')');
			slot.outerHTML = await res.text();
		}),
	);
}
