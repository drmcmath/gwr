document.addEventListener('DOMContentLoaded', async () => {
	const pageContent = document.getElementById('page-content');
	const sectionPartials = [
		'partials/01-hero-opportunity.html',
		'partials/02-stage-proof-reach.html',
		'partials/03-execution-return.html',
		'partials/04-tiers-matrix.html',
		'partials/05-investment-calculator-contact.html',
	];

	const setHidden = (element, hidden) => {
		if (element) element.hidden = hidden;
	};

	const loadPartials = async () => {
		if (!pageContent) return;
		const fragments = await Promise.all(
			sectionPartials.map(async (path) => {
				const response = await fetch(path);
				if (!response.ok) {
					throw new Error('Failed to load ' + path + ' (' + response.status + ')');
				}
				return response.text();
			}),
		);
		pageContent.innerHTML = fragments.join('\n');
		pageContent.removeAttribute('aria-busy');
	};

	const animateCount = (el, target, suffix, duration) => {
		const start = performance.now();
		function tick(now) {
			const progress = Math.min((now - start) / duration, 1);
			const eased = 1 - Math.pow(1 - progress, 3);
			el.textContent = Math.round(target * eased).toLocaleString('en-US') + suffix;
			if (progress < 1) requestAnimationFrame(tick);
		}
		requestAnimationFrame(tick);
	};

	const initializeInteractions = () => {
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

		const BENEFITS = [
		['Complete Event Naming Rights ("powered by [Your Brand]")', [1, 0, 0, 0, 0, 0]],
		['Ultimate GWR Backdrop Placement — center logo', [1, 1, 0, 0, 0, 0]],
		['Permanent Academic Association — all 5,750 certificates', [1, 1, 0, 0, 0, 0]],
		['Special Guest Seat at opening & closing ceremonies', [1, 1, 1, 0, 0, 0]],
		['Targeted Venue Placement — record-attempt zone banners', [1, 1, 1, 1, 0, 0]],
		['National Mass Media & Press Integration', [1, 1, 1, 0, 0, 0]],
		['Primary Venue Domination — entry archway & gates', [1, 1, 1, 1, 0, 0]],
		['Premium Merchandising — delegate bags & lanyards', [1, 1, 1, 0, 0, 0]],
		['Logistical Kit Ownership — all 5,750+ ID cards', [1, 1, 1, 0, 0, 0]],
		['Volunteer & Organizer Apparel Branding', [1, 1, 1, 1, 0, 0]],
		['Continuous Digital Screen Exposure — audience LEDs', [1, 1, 1, 1, 1, 0]],
		['Campus Pandal, Banner & Festoon Allocation', [1, 1, 1, 1, 1, 1]],
		['Strategic Digital & Social Campaigns', [1, 1, 1, 1, 1, 1]],
	];
	const TIERS = [
		{
			i: 0,
			name: 'POWERED BY',
			short: 'POWERED BY',
			min: 3500000,
			gold: true,
			badge: 'TITLE SPONSOR',
			pos: 'The ultimate position — Section 1 (GWR fees) + the lead share of Section 2. The summit carries your name in every headline, broadcast and certificate.',
			covers: '<b>What it funds:</b> the entire Guinness World Records™ official fees (≈ BDT 22.6–29.6 lakh) <i>plus</i> a lead share of venue infrastructure — the pandal, main stage and record-evidence production.',
		},
		{
			i: 1,
			name: 'OFFICIAL PARTNER',
			short: 'OFFICIAL',
			min: 2500000,
			gold: false,
			badge: 'GWR PARTNER',
			pos: 'Exclusively funds Section 1 — the Guinness World Records™ processing, adjudication and verification. Your brand rides every mention of the global milestone.',
			covers: '<b>What it funds:</b> the complete Section-1 GWR official fees — commercial service fee, adjudicator travel & hospitality, and the independent verification panel (≈ BDT 22.6–29.6 lakh).',
		},
		{
			i: 2,
			name: 'CO-POWERED BY',
			short: 'CO-POWERED BY',
			min: 1500000,
			gold: false,
			badge: 'PLATINUM',
			pos: 'Funds a major share of Section 2 — campus operations and student experience. Maximum physical footprint where 5,750+ students spend their day.',
			covers: '<b>What it funds:</b> roughly the full event hospitality — lunch for all 5,750 participants and VIP refreshments (BDT 14.4 lakh) — or an equivalent share of venue infrastructure.',
		},
		{
			i: 3,
			name: 'GOLD SPONSOR',
			short: 'GOLD',
			min: 1000000,
			gold: false,
			badge: 'GOLD',
			pos: 'Your brand at the main gates, inside the record zone, and on the organizing force itself — commanding presence at a mid-level commitment.',
			covers: '<b>What it funds:</b> the entire merchandising & delegate kits category (BDT 7.02 lakh) plus most of the PR, branding & IT infrastructure.',
		},
		{
			i: 4,
			name: 'SILVER SPONSOR',
			short: 'SILVER',
			min: 800000,
			gold: false,
			badge: 'SILVER',
			pos: 'Continuous on-screen presence before 5,750+ students, alongside full campus and digital coverage.',
			covers: '<b>What it funds:</b> the entire merchandising & delegate kits category — ID cards, lanyards, bags and certificates for all 5,750 participants (BDT 7.02 lakh) — plus campus publicity branding.',
		},
		{
			i: 5,
			name: 'BRONZE SPONSOR',
			short: 'BRONZE',
			min: 500000,
			gold: false,
			badge: 'BRONZE',
			pos: 'The entry tier — a campus-wide physical and digital footprint at a historic national event.',
			covers: '<b>What it funds:</b> all 5,750 delegate bags and participant certificates, plus most of the ID cards & lanyards.',
		},
	];
		const calcLadder = document.getElementById('calc-ladder');
		const calcAmtInput = document.getElementById('calc-amt');

		if (calcLadder && calcAmtInput) {
			const calcResult = document.getElementById('calc-result');
			const calcTooLow = document.getElementById('calc-tooLow');
			const calcIdle = document.getElementById('calc-idle');
			const calcTierName = document.getElementById('calc-tierName');
			const calcTierPos = document.getElementById('calc-tierPos');
			const calcCovers = document.getElementById('calc-covers');
			const calcBenefits = document.getElementById('calc-benefits');
			const calcUpsell = document.getElementById('calc-upsell');

			const setLadderVertical = (vertical) => {
				calcLadder.classList.toggle('calc-ladder--vertical', vertical);
			};
			const fmtBD = (n) => {
				let s = String(Math.floor(n)),
					last3 = s.slice(-3),
					rest = s.slice(0, -3);
				return (rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' : '') + last3;
			};
			const lakh = (n) => (n / 100000).toLocaleString('en-US', { maximumFractionDigits: 1 });
			const isKeyBenefit = (flags) => flags[4] === 1 || flags[5] === 1;

			[...TIERS].reverse().forEach((tier) => {
				const button = document.createElement('button');
				button.type = 'button';
				button.className = 'calc-rung';
				button.id = 'calc-rung-' + tier.i;
				button.innerHTML = tier.short + '<small>' + lakh(tier.min) + 'L+</small>';
				button.addEventListener('click', () => {
					setLadderVertical(true);
					setAmt(tier.min);
				});
				calcLadder.appendChild(button);
			});

			document.querySelectorAll('.calc-preset').forEach((button) => {
				button.addEventListener('click', () => {
					setLadderVertical(true);
					calcAmtInput.value = fmtBD(+button.dataset.v);
					update();
				});
			});

			calcAmtInput.addEventListener('input', () => {
				setLadderVertical(true);
				const digits = calcAmtInput.value.replace(/[^0-9]/g, '');
				calcAmtInput.value = digits ? fmtBD(+digits) : '';
				update();
			});

			calcResult?.addEventListener('click', (event) => {
				const button = event.target.closest('[data-set-amount]');
				if (!button) return;
				setAmt(+button.dataset.setAmount);
			});

			function setAmt(value) {
				calcAmtInput.value = fmtBD(value);
				update();
			}

			function update() {
				const value = +(calcAmtInput.value.replace(/[^0-9]/g, '') || 0);

				TIERS.forEach((tier) => {
					const rung = document.getElementById('calc-rung-' + tier.i);
					if (rung) {
						rung.className = 'calc-rung';
					}
				});

				if (!value) {
					setLadderVertical(false);
					setHidden(calcResult, true);
					setHidden(calcTooLow, true);
					setHidden(calcIdle, false);
					setHidden(calcUpsell, true);
					return;
				}

				setHidden(calcIdle, true);

				const tier = TIERS.find((entry) => value >= entry.min);
				if (!tier) {
					setHidden(calcResult, true);
					setHidden(calcTooLow, false);
					setHidden(calcUpsell, true);
					return;
				}

				setHidden(calcTooLow, true);
				setHidden(calcResult, false);

				TIERS.forEach((entry) => {
					const rung = document.getElementById('calc-rung-' + entry.i);
					if (!rung) return;
					if (entry.min < tier.min) rung.classList.add('hit');
					if (entry.i === tier.i) rung.classList.add('current');
				});

				calcTierName.textContent = tier.name;
				calcTierName.className = 'tier-name' + (tier.gold ? ' gold-tier' : '');
				calcTierPos.textContent = tier.pos;
				calcCovers.innerHTML = tier.covers;

				calcBenefits.innerHTML = '';
				const sortedBenefits = [...BENEFITS].sort((a, b) => {
					const aKey = isKeyBenefit(a[1]);
					const bKey = isKeyBenefit(b[1]);
					if (aKey && !bKey) return -1;
					if (!aKey && bKey) return 1;
					const aOn = a[1][tier.i] === 1;
					const bOn = b[1][tier.i] === 1;
					if (aOn && !bOn) return -1;
					if (!aOn && bOn) return 1;
					return 0;
				});
				sortedBenefits.forEach(([label, flags]) => {
					const on = flags[tier.i] === 1;
					const item = document.createElement('div');
					item.className = 'benefit ' + (on ? 'on' : 'off');
					item.innerHTML = '<span class="mark">' + (on ? '✓' : '–') + '</span><span>' + label + '</span>';
					calcBenefits.appendChild(item);
				});

				const next = TIERS.filter((entry) => entry.min > value).pop();
				if (next) {
					const gained = BENEFITS.filter(([_, flags]) => flags[next.i] === 1 && flags[tier.i] === 0);
					const gap = next.min - value;
					setHidden(calcUpsell, false);
					calcUpsell.innerHTML =
						'Add <b>BDT ' +
						fmtBD(gap) +
						'</b> to unlock <b>' +
						next.name +
						'</b>' +
						(gained.length
							? ' — ' +
							  gained.length +
							  ' more benefit' +
							  (gained.length > 1 ? 's' : '') +
							  ' including ' +
							  gained[0][0].split(' — ')[0].toLowerCase()
							: '') +
						'.' +
						'<br>' +
						'<button type="button" data-set-amount="' +
						next.min +
						'">See ' +
						next.short +
						' →</button>';
				} else {
					setHidden(calcUpsell, false);
					calcUpsell.innerHTML =
						"You're at the summit — <b>every benefit unlocked</b>, including complete event naming rights. The 3rd DRMC National Math Summit 2026, <b>powered by you</b>.";
				}
			}

			setLadderVertical(false);
			update();
		}
	};

	try {
		await loadPartials();
		initializeInteractions();
	} catch (error) {
		console.error(error);
		if (pageContent) {
			pageContent.innerHTML =
				'<section class="slide"><div class="slide__inner"><p class="eyebrow">Content unavailable</p><h2 class="slide__title">The page fragments could not be loaded.</h2><p class="slide__lede">Serve the site from GitHub Pages or another HTTP server so the partial files can be fetched correctly.</p></div></section>';
			pageContent.removeAttribute('aria-busy');
		}
	}
});
