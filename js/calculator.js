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

function setHidden(element, hidden) {
	if (element) element.hidden = hidden;
}

function formatBDT(value) {
	let number = String(Math.floor(value));
	const last3 = number.slice(-3);
	const rest = number.slice(0, -3);
	return (rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' : '') + last3;
}

function formatLakh(value) {
	return (value / 100000).toLocaleString('en-US', { maximumFractionDigits: 1 });
}

function isKeyBenefit(flags) {
	return flags[4] === 1 || flags[5] === 1;
}

export function setupCalculator() {
	const calcLadder = document.getElementById('calc-ladder');
	const calcAmtInput = document.getElementById('calc-amt');

	if (!calcLadder || !calcAmtInput) return;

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

	const setAmt = (value) => {
		calcAmtInput.value = formatBDT(value);
		update();
	};

	const renderTier = (tier, value) => {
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
				formatBDT(gap) +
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
	};

	const update = () => {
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

		renderTier(tier, value);
	};

	[...TIERS].reverse().forEach((tier) => {
		const button = document.createElement('button');
		button.type = 'button';
		button.className = 'calc-rung';
		button.id = 'calc-rung-' + tier.i;
		button.innerHTML = tier.short + '<small>' + formatLakh(tier.min) + 'L+</small>';
		button.addEventListener('click', () => {
			setLadderVertical(true);
			setAmt(tier.min);
		});
		calcLadder.appendChild(button);
	});

	document.querySelectorAll('.calc-preset').forEach((button) => {
		button.addEventListener('click', () => {
			setLadderVertical(true);
			calcAmtInput.value = formatBDT(+button.dataset.v);
			update();
		});
	});

	calcAmtInput.addEventListener('input', () => {
		setLadderVertical(true);
		const digits = calcAmtInput.value.replace(/[^0-9]/g, '');
		calcAmtInput.value = digits ? formatBDT(+digits) : '';
		update();
	});

	calcResult?.addEventListener('click', (event) => {
		const button = event.target.closest('[data-set-amount]');
		if (!button) return;
		setAmt(+button.dataset.setAmount);
	});

	setLadderVertical(false);
	update();
}
