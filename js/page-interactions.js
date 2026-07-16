function animateCount(el, target, suffix, duration) {
	const start = performance.now();

	function tick(now) {
		const progress = Math.min((now - start) / duration, 1);
		const eased = 1 - Math.pow(1 - progress, 3);
		el.textContent = Math.round(target * eased).toLocaleString('en-US') + suffix;
		if (progress < 1) requestAnimationFrame(tick);
	}

	requestAnimationFrame(tick);
}

export function setupPageInteractions() {
	const toggle = document.querySelector('.topnav__toggle');
	const links = document.querySelector('.topnav__links');

	if (toggle && links) {
		toggle.addEventListener('click', () => {
			toggle.classList.toggle('is-open');
			links.classList.toggle('is-open');
		});
		links.querySelectorAll('a').forEach((link) => {
			link.addEventListener('click', () => {
				toggle.classList.remove('is-open');
				links.classList.remove('is-open');
			});
		});
	}

	const revealEls = document.querySelectorAll('.reveal');
	if (revealEls.length) {
		const revealObserver = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add('is-visible');
						revealObserver.unobserve(entry.target);
					}
				});
			},
			{ threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
		);
		revealEls.forEach((el) => revealObserver.observe(el));
	}

	const sections = document.querySelectorAll('.slide');
	const navLinks = document.querySelectorAll('.topnav__links a');
	const dots = document.querySelectorAll('.progress-rail button');

	if (sections.length) {
		const sectionObserver = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;
					const id = entry.target.id;
					navLinks.forEach((link) => {
						link.classList.toggle('active', link.getAttribute('href') === '#' + id);
					});
					dots.forEach((dot) => dot.classList.toggle('active', dot.dataset.target === id));
				});
			},
			{ threshold: 0.5 },
		);
		sections.forEach((section) => sectionObserver.observe(section));
	}

	dots.forEach((dot) => {
		dot.addEventListener('click', () => {
			document.getElementById(dot.dataset.target)?.scrollIntoView({ behavior: 'smooth' });
		});
	});

	const counters = document.querySelectorAll('[data-count]');
	if (counters.length) {
		const counterObserver = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;
					const el = entry.target;
					animateCount(el, parseInt(el.dataset.count, 10), el.dataset.suffix || '', 1400);
					counterObserver.unobserve(el);
				});
			},
			{ threshold: 0.4 },
		);
		counters.forEach((counter) => counterObserver.observe(counter));
	}
}
