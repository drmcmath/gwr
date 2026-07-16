document.addEventListener('DOMContentLoaded', () => {
	loadPartials()
		.then(() => {
			buildMatrix();
			initCalculator();
			initInteractions();
		})
		.catch((err) => {
			console.error(err);
			document.querySelector('main').innerHTML =
				'<p style="padding:40px;text-align:center">Failed to load page sections. ' +
				'If you opened this file directly, serve it over HTTP instead ' +
				'(e.g. <code>python -m http.server</code>) — fetch() cannot read local files.</p>';
		});
});
