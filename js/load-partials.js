export const SECTION_PARTIALS = [
	'partials/01-hero-opportunity.html',
	'partials/02-stage-proof-reach.html',
	'partials/03-execution-return.html',
	'partials/04-tiers-matrix.html',
	'partials/05-investment-calculator-contact.html',
];

export async function loadPartials(target) {
	if (!target) return;

	const fragments = await Promise.all(
		SECTION_PARTIALS.map(async (path) => {
			const response = await fetch(path);
			if (!response.ok) {
				throw new Error('Failed to load ' + path + ' (' + response.status + ')');
			}
			return response.text();
		}),
	);

	target.innerHTML = fragments.join('\n');
	target.removeAttribute('aria-busy');
}
