function initInteractions() {
	const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	const ticker = document.getElementById('tickerTrack');
	if (ticker) ticker.innerHTML += ticker.innerHTML;

	function runCounter(el) {
		const target = +el.dataset.target,
			suffix = el.dataset.suffix || '';
		if (reduceMotion) {
			el.textContent = target.toLocaleString('en-US') + suffix;
			return;
		}
		const dur = 1400,
			t0 = performance.now();
		function tick(now) {
			const p = Math.min((now - t0) / dur, 1);
			const eased = 1 - Math.pow(1 - p, 3);
			el.textContent = Math.round(target * eased).toLocaleString('en-US') + (p === 1 ? suffix : '');
			if (p < 1) requestAnimationFrame(tick);
		}
		requestAnimationFrame(tick);
	}

	const io = new IntersectionObserver(
		(entries) => {
			entries.forEach((e) => {
				if (!e.isIntersecting) return;
				const el = e.target;
				el.classList.add('vis');
				el.querySelectorAll('.counter').forEach(runCounter);
				if (el.classList.contains('counter')) runCounter(el);
				io.unobserve(el);
			});
		},
		{ threshold: 0.15 },
	);
	document.querySelectorAll('.reveal').forEach((el, idx) => {
		el.style.transitionDelay = (idx % 3) * 0.09 + 's';
		io.observe(el);
	});

	document.querySelectorAll('.hero .counter').forEach(runCounter);

	/* ---------- mobile ⋮ menu ---------- */
	const navMenuBtn = document.getElementById('navMenuBtn');
	const navDrop = document.getElementById('navDrop');
	navMenuBtn.addEventListener('click', (e) => {
		e.stopPropagation();
		const open = navDrop.classList.toggle('open');
		navMenuBtn.setAttribute('aria-expanded', open);
	});
	navDrop.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => navDrop.classList.remove('open')));
	document.addEventListener('click', (e) => {
		if (!navDrop.contains(e.target)) navDrop.classList.remove('open');
	});

	const spyLinks = [...document.querySelectorAll('#navLinks a')];
	const spySections = spyLinks.map((a) => document.querySelector(a.getAttribute('href')));
	const spy = new IntersectionObserver(
		(entries) => {
			entries.forEach((e) => {
				if (e.isIntersecting) {
					spyLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
				}
			});
		},
		{ rootMargin: '-30% 0px -60% 0px' },
	);
	spySections.forEach((s) => {
		if (s) spy.observe(s);
	});
}
