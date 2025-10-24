// Convert a number to a binary string with leading zeros to match the desired length
function convert_to_binary(num, length) {
	return num.toString(2).padStart(length, "0");
}

// Convert a binary string to a number
function from_binary_string(bin_str) {
	return parseInt(bin_str, 2);
}

// Update the row with the given binary string
function update_row(row_id, binary_str) {
	const row = document.getElementById(row_id).children;

	if (row.length < binary_str.length) {
		return;
	}

	for (let i = 0; i < binary_str.length; i++) {
		if (binary_str[i] === "1") {
			row[i].classList.add("on");
			continue;
		}

		row[i].classList.remove("on");
	}

	console.log(`${row_id} -> ${binary_str}`);
}

// Update the binary string display
function update_bin(bin_str) {
	const bin_element = document.getElementById("bin-string");
	bin_element.textContent = bin_str;
}

function start_clock() {
	console.log("Clock started");

	setInterval(() => {
		console.log("Updating clock...");
		const now = new Date();

		const hours_bin = convert_to_binary(now.getHours(), 6);
		const minutes_bin = convert_to_binary(now.getMinutes(), 6);
		const seconds_bin = convert_to_binary(now.getSeconds(), 6);

		update_row("seconds", seconds_bin);
		update_row("minutes", minutes_bin);
		update_row("hours", hours_bin);

		update_bin(`${hours_bin}:${minutes_bin}:${seconds_bin}`);
	}, 1000);
}

function main() {
	start_clock();
}

document.addEventListener("DOMContentLoaded", main);
