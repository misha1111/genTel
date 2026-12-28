const form = document.getElementById("contractForm");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const address = document.getElementById("address");
const pesel = document.getElementById("pesel");
const sameAddress = document.getElementById("sameAddress");
const installLocation = document.getElementById("installLocation");
const peselHint = document.getElementById("peselHint");
const statusMsg = document.getElementById("statusMsg");

const outName = document.getElementById("outName");
const outAddress = document.getElementById("outAddress");
const outPesel = document.getElementById("outPesel");
const outInstall = document.getElementById("outInstall");
const outDate = document.getElementById("outDate");

outDate.textContent = new Date().toLocaleDateString("pl-PL");

function setField(el, value, fallback) {
  const clean = value.trim();
  if (clean) {
    el.textContent = clean;
    el.className = "filled";
  } else {
    el.textContent = fallback;
    el.className = "placeholder";
  }
}

function updatePreview() {
  // Jeśli zaznaczono "takie samo jak adres", kopiuj adres
  if (sameAddress.checked) {
    installLocation.value = address.value;
    installLocation.disabled = true;
  } else {
    installLocation.disabled = false;
  }

  // Tylko cyfry w polu PESEL
  const digitsOnly = pesel.value.replace(/\D/g, "").slice(0, 11);
  if (pesel.value !== digitsOnly) {
    pesel.value = digitsOnly;
  }

  if (digitsOnly.length > 0 && digitsOnly.length < 11) {
    peselHint.textContent = `Wpisano ${digitsOnly.length}/11 cyfr`;
  } else {
    peselHint.textContent = "";
  }

  const fullName = `${firstName.value.trim()} ${lastName.value.trim()}`.trim();
  setField(outName, fullName, "[Imię i nazwisko]");
  setField(outAddress, address.value, "[Adres zamieszkania]");
  setField(outPesel, digitsOnly, "[Numer PESEL]");
  setField(outInstall, installLocation.value, "[Miejsce instalacji]");
}

[firstName, lastName, address, pesel, installLocation].forEach((input) => {
  input.addEventListener("input", updatePreview);
});

sameAddress.addEventListener("change", updatePreview);

form.addEventListener("reset", () => {
  setTimeout(() => {
    installLocation.disabled = false;
    statusMsg.textContent = "";
    updatePreview();
  }, 0);
});

document.getElementById("printBtn").addEventListener("click", () => {
  window.print();
});

document.getElementById("copyBtn").addEventListener("click", async () => {
  const text = document.getElementById("contractPreview").innerText;
  try {
    await navigator.clipboard.writeText(text);
    statusMsg.textContent = "Skopiowano treść umowy do schowka.";
  } catch {
    statusMsg.textContent = "Nie udało się skopiować — zaznacz tekst ręcznie.";
  }
});

updatePreview();

