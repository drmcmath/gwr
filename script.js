import { loadPartials } from './js/load-partials.js';
import { setupCalculator } from './js/calculator.js';
import { setupPageInteractions } from './js/page-interactions.js';

const pageContent = document.getElementById('page-content');

async function boot() {
	try {
		await loadPartials(pageContent);
		setupPageInteractions();
		setupCalculator();
	} catch (error) {
		console.error(error);
		if (pageContent) {
			pageContent.innerHTML =
				'<section class="slide"><div class="slide__inner"><p class="eyebrow">Content unavailable</p><h2 class="slide__title">The page fragments could not be loaded.</h2><p class="slide__lede">Serve the site from GitHub Pages or another HTTP server so the partial files can be fetched correctly.</p></div></section>';
			pageContent.removeAttribute('aria-busy');
		}
	}
}

boot();
