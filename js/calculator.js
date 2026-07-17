const BENEFITS = [
	['Complete Event Naming Rights (“powered by [Your Brand]”)', [1, 0, 0, 0, 0, 0]],
	['Ultimate GWR Backdrop Placement — center logo', [1, 1, 0, 0, 0, 0]],
	['Permanent Academic Association — all 5,750 certificates', [1, 1, 0, 0, 0, 0]],
	['Special Guest Seat at opening & closing ceremonies', [1, 1, 1, 0, 0, 0]],
	['National Mass Media & Press Integration', [1, 1, 1, 0, 0, 0]],
	['Premium Merchandising — delegate bags & lanyards', [1, 1, 1, 0, 0, 0]],
	['Logistical Kit Ownership — all 5,750+ ID cards', [1, 1, 1, 0, 0, 0]],
	['Stall/Exhibition Center', [1, 1, 1, 0, 0, 0]],
	['Targeted Venue Placement — record-attempt zone banners', [1, 1, 1, 1, 0, 0]],
	['Primary Venue Domination — entry archway & gates', [1, 1, 1, 1, 0, 0]],
	['Volunteer & Organizer Apparel Branding', [1, 1, 1, 1, 0, 0]],
	['Continuous Digital Screen Exposure — audience LEDs', [1, 1, 1, 1, 1, 0]],
	['Campus Banner, Festoon & Poster Allocation', [1, 1, 1, 1, 1, 1]],
	['Strategic Digital & Social Campaigns', [1, 1, 1, 1, 1, 1]],
];

const TIERS = [
	{
		i: 0,
		name: 'POWERED BY',
		short: 'POWERED',
		min: 4000000,
		gold: true,
		badge: 'TITLE SPONSOR',
		pos: 'The ultimate position — Section 1 (GWR fees) + the lead share of Section 2. The summit carries your name in every headline, broadcast and certificate.',
		covers: '<b>What it funds:</b> the entire Guinness World Records™ official fees (≈ BDT 26.6–34.9 lakh) <i>plus</i> a lead share of venue infrastructure — the pandal, main stage and record-evidence production.',
	},
	{
		i: 1,
		name: 'OFFICIAL PARTNER',
		short: 'OFFICIAL',
		min: 3000000,
		gold: false,
		badge: 'GWR PARTNER',
		pos: 'Exclusively funds Section 1 — the Guinness World Records™ processing, adjudication and verification. Your brand rides every mention of the global milestone.',
		covers: '<b>What it funds:</b> the complete Section-1 GWR official fees — commercial service fee, adjudicator travel & hospitality, and the independent verification panel (≈ BDT 26.6–34.9 lakh).',
	},
	{
		i: 2,
		name: 'CO-POWERED BY',
		short: 'CO-POWERED',
		min: 2000000,
		gold: false,
		badge: 'PLATINUM',
		pos: 'Funds a major share of Section 2 — campus operations and student experience. Maximum physical footprint where 5,750+ students spend their day.',
		covers: '<b>What it funds:</b> roughly the full event hospitality — lunch for all 5,750 participants and VIP refreshments (BDT 14.4 lakh) — or an equivalent share of venue infrastructure.',
	},
	{
		i: 3,
		name: 'GOLD SPONSOR',
		short: 'GOLD',
		min: 1200000,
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

const fmtBD = (n) => {
	const s = String(Math.floor(n)),
		last3 = s.slice(-3),
		rest = s.slice(0, -3);
	return (rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' : '') + last3;
};
const lakh = (n) => (n / 100000).toLocaleString('en-US', { maximumFractionDigits: 1 });

function buildMatrix() {
	const heads = [
		'POWERED BY|40,00,000',
		'OFFICIAL PARTNER|30,00,000',
		'CO-POWERED|20,00,000',
		'GOLD|12,00,000',
		'SILVER|8,00,000',
		'BRONZE|5,00,000',
	];
	let html =
		'<tr><th>BENEFIT</th>' +
		heads
			.map((h) => {
				const [n, a] = h.split('|');
				return '<th>' + n + '<small>' + a + '</small></th>';
			})
			.join('') +
		'</tr>';
	BENEFITS.forEach(([label, flags]) => {
		html +=
			'<tr><td>' +
			label +
			'</td>' +
			flags.map((v) => '<td class="' + (v ? 'y' : 'n') + '">' + (v ? '✓' : '–') + '</td>').join('') +
			'</tr>';
	});
	document.getElementById('matrixTable').innerHTML = html;

	const SHORT = ['POWERED', 'OFFICIAL', 'CO-POW', 'GOLD', 'SILVER', 'BRONZE'];
	let cards = '';
	BENEFITS.forEach(([label, flags]) => {
		cards +=
			'<div class="m-card"><div class="lbl">' +
			label +
			'</div><div class="m-tiers">' +
			flags.map((v, i) => '<span class="m-badge' + (v ? '' : ' off') + '">' + SHORT[i] + '</span>').join('') +
			'</div></div>';
	});
	document.getElementById('matrixCards').innerHTML = cards;
}

function initCalculator() {
	const ladder = document.getElementById('ladder');
	const amtInput = document.getElementById('amt');

	[...TIERS].reverse().forEach((t) => {
		const d = document.createElement('button');
		d.type = 'button';
		d.className = 'rung';
		d.id = 'rung-' + t.i;
		d.innerHTML = t.short + '<small>' + lakh(t.min) + 'L+</small>';
		d.addEventListener('click', () => setAmt(t.min));
		ladder.appendChild(d);
	});

	document.querySelectorAll('.presets button').forEach((b) =>
		b.addEventListener('click', () => {
			amtInput.value = fmtBD(+b.dataset.v);
			update();
		}),
	);
	amtInput.addEventListener('input', () => {
		const digits = amtInput.value.replace(/[^0-9]/g, '');
		amtInput.value = digits ? fmtBD(+digits) : '';
		update();
	});

	window.setAmt = function (v) {
		amtInput.value = fmtBD(v);
		update();
	};

	function update() {
		const v = +(amtInput.value.replace(/[^0-9]/g, '') || 0);
		const res = document.getElementById('result'),
			low = document.getElementById('tooLow');
		TIERS.forEach((t) => (document.getElementById('rung-' + t.i).className = 'rung'));
		if (!v) {
			res.style.display = 'none';
			low.style.display = 'none';
			return;
		}

		const tier = TIERS.find((t) => v >= t.min);
		if (!tier) {
			res.style.display = 'none';
			low.style.display = 'block';
			return;
		}

		low.style.display = 'none';
		res.style.display = 'block';
		TIERS.forEach((t) => {
			const el = document.getElementById('rung-' + t.i);
			if (t.min < tier.min) el.classList.add('hit');
			if (t.i === tier.i) el.classList.add('current');
		});
		document.getElementById('tierName').textContent = tier.name;
		document.getElementById('tierName').className = 'tier-name' + (tier.gold ? ' gold-tier' : '');
		document.getElementById('tierBadge').textContent = tier.badge + '  ·  BDT ' + fmtBD(v);
		document.getElementById('tierPos').textContent = tier.pos;
		document.getElementById('covers').innerHTML = tier.covers;

		const list = document.getElementById('benefits');
		list.innerHTML = '';
		BENEFITS.forEach(([label, flags]) => {
			const on = flags[tier.i] === 1;
			const d = document.createElement('div');
			d.className = 'benefit ' + (on ? 'on' : 'off');
			d.innerHTML = '<span class="mark">' + (on ? '✓' : '–') + '</span><span>' + label + '</span>';
			list.appendChild(d);
		});

		const upsell = document.getElementById('upsell');
		const next = TIERS.filter((t) => t.min > v).pop();
		if (next) {
			const gained = BENEFITS.filter(([_, f]) => f[next.i] === 1 && f[tier.i] === 0);
			const gap = next.min - v;
			upsell.style.display = 'block';
			upsell.innerHTML =
				'Add <b>BDT ' +
				fmtBD(gap) +
				'</b> to unlock <b>' +
				next.name +
				'</b>' +
				(gained.length ?
					' — ' +
					gained.length +
					' more benefit' +
					(gained.length > 1 ? 's' : '') +
					' including ' +
					gained[0][0].split(' — ')[0].toLowerCase()
				:	'') +
				'.' +
				'<button onclick="setAmt(' +
				next.min +
				')">See ' +
				next.short +
				' →</button>';
		} else {
			upsell.style.display = 'block';
			upsell.innerHTML =
				"You're at the summit — <b>every benefit unlocked</b>, including complete event naming rights. The 3rd DRMC National Math Summit 2026, <b>powered by you</b>.";
		}
	}
}
