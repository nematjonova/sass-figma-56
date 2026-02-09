const element = document.querySelector("#phone");
const maskOptions = {
	mask: "+{(998)}-000-00-00",
};
const mask = IMask(element, maskOptions);

IMask(document.querySelector("#date"), {
	mask: Date,
	min: new Date(1990, 0, 1),
	max: new Date(2026, 0, 1),
	lazy: true,
});

IMask(document.querySelector("#time"), {
	mask: "00:00",
	lazy: true,
});

IMask(document.querySelector("#promo"), {
	mask: "X X X X",
	definitions: {
		X: {
			mask: "0",
			displayChar: "X",
		},
	},
	overwrite: "shift",
});

const input = document.querySelector("#username");

function titleCase(value) {
	return value
		.split(" ")
		.map((w) => (w ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : ""))
		.join(" ");
}

input.addEventListener("input", (e) => {
	const old = e.target.value;
	const newVal = titleCase(old);
	if (newVal !== old) {
		e.target.value = newVal;
		e.target.setSelectionRange(newVal.length, newVal.length);
	}
});

const townInput = document.getElementById("town");

function formatTownOrCity(value) {
	let parts = value.split("/");
	if (parts.length > 2) {
		parts = [parts[0], parts.slice(1).join("")];
	}

	parts = parts.map((part) =>
		part
			.trim()
			.split(" ")
			.map((w) => (w ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : ""))
			.join(" ")
	);

	if (parts.length === 1 && value.endsWith(" ")) {
		return parts[0] + " / ";
	}

	return parts.join(" / ");
}

townInput.addEventListener("input", (e) => {
	const input = e.target;
	const start = input.selectionStart;
	const end = input.selectionEnd;

	const old = input.value;
	const newVal = formatTownOrCity(old);

	if (newVal !== old) {
		input.value = newVal;
		const pos = Math.min(start + (newVal.length - old.length), newVal.length);
		input.setSelectionRange(pos, pos);
	}
});

const addressInput = document.getElementById("address");

function formatAddress(value) {
	let parts = value.split("/");
	if (parts.length > 2) {
		parts = [parts[0], parts.slice(1).join("")];
	}

	parts = parts.map((part) =>
		part
			.trim()
			.split(" ")
			.map((w) => (w ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : ""))
			.join(" ")
	);

	if (parts.length === 1 && value.endsWith(" ")) {
		return parts[0] + " / ";
	}

	return parts.join(" / ");
}

addressInput.addEventListener("input", (e) => {
	const input = e.target;
	const start = input.selectionStart;
	const old = input.value;
	const newVal = formatAddress(old);

	if (newVal !== old) {
		input.value = newVal;
		const pos = Math.min(start + (newVal.length - old.length), newVal.length);
		input.setSelectionRange(pos, pos);
	}
});
