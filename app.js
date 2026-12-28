const form = document.getElementById("contractForm");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const address = document.getElementById("address");
const pesel = document.getElementById("pesel");
const sameAddress = document.getElementById("sameAddress");
const installLocation = document.getElementById("installLocation");
const serviceType = document.getElementById("serviceType");
const monthlyFee = document.getElementById("monthlyFee");
const duration = document.getElementById("duration");
const hasEquipment = document.getElementById("hasEquipment");
const equipmentGroup = document.getElementById("equipmentGroup");
const equipmentModel = document.getElementById("equipmentModel");
const peselHint = document.getElementById("peselHint");
const statusMsg = document.getElementById("statusMsg");

const outName = document.getElementById("outName");
const outAddress = document.getElementById("outAddress");
const outPesel = document.getElementById("outPesel");
const outInstall = document.getElementById("outInstall");
const outService = document.getElementById("outService");
const outFee = document.getElementById("outFee");
const outDuration = document.getElementById("outDuration");
const outEquipmentBlock = document.getElementById("outEquipmentBlock");
const outEquipment = document.getElementById("outEquipment");
const outDate = document.getElementById("outDate");

outDate.textContent = new Date().toLocaleDateString("pl-PL");

function isValidPesel(p) {
  if (!/^\d{11}$/.test(p)) return false;
  const weights = [1, 3, 7, 9, 1, 3, 7, 9, 1, 3];
  const sum = weights.reduce((acc, w, i) => acc + w * Number(p[i]), 0);
  const control = (10 - (sum % 10)) % 10;
  return control === Number(p[10]);
}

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
  if (sameAddress.checked) {
    installLocation.value = address.value;
    installLocation.disabled = true;
  } else {
    installLocation.disabled = false;
  }

  const digitsOnly = pesel.value.replace(/\D/g, "").slice(0, 11);
  if (pesel.value !== digitsOnly) {
    pesel.value = digitsOnly;
  }

  if (digitsOnly.length === 0) {
    peselHint.textContent = "";
  } else if (digitsOnly.length < 11) {
    peselHint.textContent = `Wpisano ${digitsOnly.length}/11 cyfr`;
  } else if (!isValidPesel(digitsOnly)) {
    peselHint.textContent = "Uwaga: nieprawidłowa suma kontrolna PESEL";
  } else {
    peselHint.textContent = "PESEL poprawny";
  }

  const fullName = `${firstName.value.trim()} ${lastName.value.trim()}`.trim();
  setField(outName, fullName, "[Imię i nazwisko]");
  setField(outAddress, address.value, "[Adres zamieszkania]");
  setField(outPesel, digitsOnly, "[Numer PESEL]");
  setField(outInstall, installLocation.value, "[Miejsce instalacji]");

  outService.textContent = serviceType.options[serviceType.selectedIndex].text;
  setField(
    outFee,
    monthlyFee.value ? `${monthlyFee.value} zł / mies.` : "",
    "[Kwota]"
  );
  outDuration.textContent = duration.value;

  equipmentGroup.style.display = hasEquipment.checked ? "block" : "none";
  outEquipmentBlock.style.display = hasEquipment.checked ? "block" : "none";
  setField(outEquipment, equipmentModel.value, "[Model urządzenia]");
}

[
  firstName,
  lastName,
  address,
  pesel,
  installLocation,
  serviceType,
  monthlyFee,
  duration,
  equipmentModel,
].forEach((el) => {
  el.addEventListener("input", updatePreview);
  el.addEventListener("change", updatePreview);
});

sameAddress.addEventListener("change", updatePreview);
hasEquipment.addEventListener("change", updatePreview);

form.addEventListener("reset", () => {
  setTimeout(() => {
    installLocation.disabled = false;
    equipmentGroup.style.display = "none";
    outEquipmentBlock.style.display = "none";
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
