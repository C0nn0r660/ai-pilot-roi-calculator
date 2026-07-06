function calculateROI() {
	const hours = Number(document.getElementById("hours").value);
	const rate = Number(document.getElementById("rate").value);
	const cost = Number(document.getElementById("cost").value);

	const monthlySavings = hours * rate * 4;
	const roi = monthlySavings - cost;

	document.getElementById("result").innerText =
		`Monthly ROI: $${roi.toLocaleString()}`;
}

document.addEventListener('DOMContentLoaded', () => {
	const btn = document.getElementById('calculate');
	if (btn) btn.addEventListener('click', calculateROI);
});

