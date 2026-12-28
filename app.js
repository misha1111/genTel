const form = document.getElementById("contractForm");

const fields = {
  contractNumber: document.getElementById("contractNumber"),
  contractDate: document.getElementById("contractDate"),
  contractCity: document.getElementById("contractCity"),
  operatorRep: document.getElementById("operatorRep"),
  fullName: document.getElementById("fullName"),
  address: document.getElementById("address"),
  postalCode: document.getElementById("postalCode"),
  city: document.getElementById("city"),
  pesel: document.getElementById("pesel"),
  phones: document.getElementById("phones"),
  email: document.getElementById("email"),
  bankAccount: document.getElementById("bankAccount"),
  referrerId: document.getElementById("referrerId"),
  sameCorrAddress: document.getElementById("sameCorrAddress"),
  corrAddressGroup: document.getElementById("corrAddressGroup"),
  corrAddress: document.getElementById("corrAddress"),
  corrPostal: document.getElementById("corrPostal"),
  corrCity: document.getElementById("corrCity"),
  durationPeriod: document.getElementById("durationPeriod"),
  tariff: document.getElementById("tariff"),
  promoFee: document.getElementById("promoFee"),
  regularFee: document.getElementById("regularFee"),
  activationFee: document.getElementById("activationFee"),
  sameInstallAddress: document.getElementById("sameInstallAddress"),
  installAddress: document.getElementById("installAddress"),
  installPostal: document.getElementById("installPostal"),
  installCity: document.getElementById("installCity"),
  legalTitle: document.getElementById("legalTitle"),
  ipAddresses: document.getElementById("ipAddresses"),
  ebokId: document.getElementById("ebokId"),
  ebokPin: document.getElementById("ebokPin"),
  hasEquipment: document.getElementById("hasEquipment"),
  equipmentGroup: document.getElementById("equipmentGroup"),
  equipmentDesc: document.getElementById("equipmentDesc"),
};

const out = {
  contractNumber: [
    document.getElementById("outContractNumber"),
    document.getElementById("outContractNumberP2"),
    document.getElementById("outContractNumberP3"),
    document.getElementById("outContractNumberP4"),
  ],
  contractDate: document.getElementById("outContractDate"),
  contractCity: document.getElementById("outContractCity"),
  operatorRep: document.getElementById("outOperatorRep"),
  fullName: document.getElementById("outFullName"),
  pesel: document.getElementById("outPesel"),
  address: document.getElementById("outAddress"),
  postalCity: document.getElementById("outPostalCity"),
  phones: document.getElementById("outPhones"),
  email: document.getElementById("outEmail"),
  bankAccount: document.getElementById("outBankAccount"),
  referrerId: document.getElementById("outReferrerId"),
  corrAddress: document.getElementById("outCorrAddress"),
  duration: document.getElementById("outDuration"),
  tariff: document.getElementById("outTariff"),
  promoFee: [
    document.getElementById("outPromoFee"),
    document.getElementById("outPromoFeeP4"),
  ],
  regularFee: [
    document.getElementById("outRegularFee"),
    document.getElementById("outRegularFeeP4"),
  ],
  activationFee: [
    document.getElementById("outActivationFee"),
    document.getElementById("outActivationFeeP4"),
  ],
  installFull: document.getElementById("outInstallFull"),
  legalTitle: document.getElementById("outLegalTitle"),
  ipAddresses: document.getElementById("outIpAddresses"),
  ebokId: document.getElementById("outEbokId"),
  ebokPin: document.getElementById("outEbokPin"),
  equipmentSection: document.getElementById("outEquipmentSection"),
  equipmentDesc: document.getElementById("outEquipmentDesc"),
  genDate: document.getElementById("outGenDate"),
};

const peselHint = document.getElementById("peselHint");
const statusMsg = document.getElementById("statusMsg");

out.genDate.textContent = new Date().toLocaleDateString("pl-PL");
fields.contractDate.value = new Date().toISOString().slice(0, 10);

function isValidPesel(p) {
  if (!/^\d{11}$/.test(p)) return false;
  const weights = [1, 3, 7, 9, 1, 3, 7, 9, 1, 3];
  const sum = weights.reduce((acc, w, i) => acc + w * Number(p[i]), 0);
  const control = (10 - (sum % 10)) % 10;
  return control === Number(p[10]);
}

function setField(target, value, fallback) {
  const list = Array.isArray(target) ? target : [target];
  const clean = (value || "").trim();
  list.forEach((el) => {
    if (!el) return;
    if (clean) {
      el.textContent = clean;
      el.className = "filled";
    } else {
      el.textContent = fallback;
      el.className = "placeholder";
    }
  });
}

function formatPln(val) {
  if (val === "" || val === null || val === undefined) return "";
  return `${Number(val).toFixed(2)} zł`;
}

function formatDatePl(isoDate) {
  if (!isoDate) return "";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}.${parts[1]}.${parts[0]}`;
}

function updatePreview() {
  if (fields.sameInstallAddress.checked) {
    fields.installAddress.value = fields.address.value;
    fields.installPostal.value = fields.postalCode.value;
    fields.installCity.value = fields.city.value;
    fields.installAddress.disabled = true;
    fields.installPostal.disabled = true;
    fields.installCity.disabled = true;
  } else {
    fields.installAddress.disabled = false;
    fields.installPostal.disabled = false;
    fields.installCity.disabled = false;
  }

  fields.corrAddressGroup.style.display = fields.sameCorrAddress.checked ? "none" : "block";
  fields.equipmentGroup.style.display = fields.hasEquipment.checked ? "block" : "none";
  out.equipmentSection.style.display = fields.hasEquipment.checked ? "block" : "none";

  const digitsOnly = fields.pesel.value.replace(/\D/g, "").slice(0, 11);
  if (fields.pesel.value !== digitsOnly) {
    fields.pesel.value = digitsOnly;
  }

  if (digitsOnly.length === 0) {
    peselHint.textContent = "";
  } else if (digitsOnly.length < 11) {
    peselHint.textContent = `PESEL: wpisano ${digitsOnly.length}/11 cyfr`;
  } else if (!isValidPesel(digitsOnly)) {
    peselHint.textContent = "Uwaga: nieprawidłowa suma kontrolna numeru PESEL";
  } else {
    peselHint.textContent = "Numer PESEL poprawny";
  }

  setField(out.contractNumber, fields.contractNumber.value, "[NR]");
  setField(out.contractDate, formatDatePl(fields.contractDate.value), "[data]");
  setField(out.contractCity, fields.contractCity.value, "[miejscowość]");
  setField(out.operatorRep, fields.operatorRep.value, "[reprezentant]");

  setField(out.fullName, fields.fullName.value, "[Nazwisko i imię]");
  setField(out.pesel, digitsOnly, "[PESEL]");
  setField(out.address, fields.address.value, "[Adres]");

  const postalCity = `${fields.postalCode.value.trim()} ${fields.city.value.trim()}`.trim();
  setField(out.postalCity, postalCity, "[kod, miejscowość]");
  setField(out.phones, fields.phones.value, "[telefony]");
  setField(out.email, fields.email.value, "[e-mail]");
  setField(out.bankAccount, fields.bankAccount.value, "[nr konta]");
  setField(out.referrerId, fields.referrerId.value, "[brak]");

  if (fields.sameCorrAddress.checked) {
    out.corrAddress.textContent = "jw.";
    out.corrAddress.className = "filled";
  } else {
    const corrFull = [
      fields.corrAddress.value.trim(),
      `${fields.corrPostal.value.trim()} ${fields.corrCity.value.trim()}`.trim(),
    ]
      .filter(Boolean)
      .join(", ");
    setField(out.corrAddress, corrFull, "[Adres do korespondencji]");
  }

  out.duration.textContent = fields.durationPeriod.value;
  out.tariff.textContent = fields.tariff.value;
  setField(out.promoFee, formatPln(fields.promoFee.value), "[kwota promocyjna]");
  setField(out.regularFee, formatPln(fields.regularFee.value), "[kwota po promocji]");
  setField(out.activationFee, formatPln(fields.activationFee.value), "[opłata aktywacyjna]");

  const installFull = [
    fields.installAddress.value.trim(),
    `${fields.installPostal.value.trim()} ${fields.installCity.value.trim()}`.trim(),
  ]
    .filter(Boolean)
    .join(", ");
  setField(out.installFull, installFull, "[Adres instalacji]");

  out.legalTitle.textContent = fields.legalTitle.checked
    ? "Abonent oświadcza i zapewnia, że posiada tytuł prawny do w/w lokalu."
    : "Brak zaznaczonego oświadczenia o tytule prawnym do lokalu.";

  setField(out.ipAddresses, fields.ipAddresses.value, "[adresy IP]");
  setField(out.ebokId, fields.ebokId.value, "[ID]");
  setField(out.ebokPin, fields.ebokPin.value, "[PIN]");
  setField(out.equipmentDesc, fields.equipmentDesc.value, "[Opis sprzętu]");
}

Object.values(fields).forEach((el) => {
  if (!el || !el.addEventListener) return;
  el.addEventListener("input", updatePreview);
  el.addEventListener("change", updatePreview);
});

form.addEventListener("reset", () => {
  setTimeout(() => {
    fields.contractDate.value = new Date().toISOString().slice(0, 10);
    fields.sameCorrAddress.checked = true;
    fields.sameInstallAddress.checked = false;
    fields.legalTitle.checked = true;
    fields.hasEquipment.checked = false;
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
