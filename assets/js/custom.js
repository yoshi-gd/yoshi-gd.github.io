document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const resultsContainer = document.getElementById('formResults');

  const firstName = document.getElementById('firstName');
  const lastName = document.getElementById('lastName');
  const email = document.getElementById('email');
  const phone = document.getElementById('phone');
  const address = document.getElementById('address');
  const q1 = document.getElementById('question1');
  const q2 = document.getElementById('question2');
  const q3 = document.getElementById('question3');

  const q1Val = document.getElementById('q1Val');
  const q2Val = document.getElementById('q2Val');
  const q3Val = document.getElementById('q3Val');

  const lettersOnlyRegex = /^[\p{L}]+$/u;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldState(input, errorEl, errorMessage, showValid = true) {
    if (!errorEl) return;

    if (errorMessage) {
      input.classList.remove('is-valid');
      input.classList.add('is-invalid');
      errorEl.textContent = errorMessage;
    } else {
      input.classList.remove('is-invalid');
      if (showValid) {
        input.classList.add('is-valid');
      }
      errorEl.textContent = '';
    }
  }

  function validateNameField(input, errorEl, label) {
    const value = input.value.trim();
    if (!value) {
      setFieldState(input, errorEl, `${label} yra privalomas laukas.`);
      return false;
    }
    if (!lettersOnlyRegex.test(value)) {
      setFieldState(input, errorEl, `${label} gali sudaryti tik raidės (be tarpų, skaičių ar simbolių).`);
      return false;
    }
    setFieldState(input, errorEl, '');
    return true;
  }

  function validateEmailField() {
    const value = email.value.trim();
    const errorEl = document.getElementById('emailError');
    if (!value) {
      setFieldState(email, errorEl, 'El. pašto adresas yra privalomas.');
      return false;
    }
    if (!emailRegex.test(value)) {
      setFieldState(email, errorEl, 'Įveskite teisingą el. pašto adresą (pvz., vardas@domenas.lt).');
      return false;
    }
    setFieldState(email, errorEl, '');
    return true;
  }

  function validateAddressField() {
    const value = address.value.trim();
    const errorEl = document.getElementById('addressError');
    if (!value) {
      setFieldState(address, errorEl, 'Adresas yra privalomas laukas.');
      return false;
    }
    setFieldState(address, errorEl, '');
    return true;
  }

  function validateRatingField(input, labelTextEl, errorEl) {
    if (labelTextEl) {
      labelTextEl.textContent = input.value;
    }
    const num = Number(input.value);
    if (input.value.trim() === '' || Number.isNaN(num) || !Number.isInteger(num) || num < 1 || num > 10) {
      setFieldState(input, errorEl, 'Vertinimas turi būti sveikas skaičius nuo 1 iki 10.', false);
      return false;
    }
    setFieldState(input, errorEl, '', false);
    return true;
  }

  
  const phoneError = document.getElementById('phoneError');

  function formatLtPhone(rawValue) {    
    const digits = rawValue.replace(/\D/g, '').slice(0, 11);

    if (!digits) {
        return '';
    }

    return `+${digits}`;
  }

  function validatePhoneField() {
    const formatted = formatLtPhone(phone.value);
    phone.value = formatted;

    const ltMobileRegex = /^\+3706\d{7}$/;

    if (!formatted) {
        setFieldState(phone, phoneError, 'Telefono numeris yra privalomas.');
        return false;
    }

    if (!ltMobileRegex.test(formatted)) {
        setFieldState(phone, phoneError, 'Įveskite numerį formatu +3706xxxxxxx (iš viso 11 skaitmenų po +).');
        return false;
    }

    setFieldState(phone, phoneError, '');
    return true;
}
  

  function updateSubmitButtonState() {
    const isFirstNameValid = validateNameField(firstName, document.getElementById('firstNameError'), 'Vardas');
    const isLastNameValid = validateNameField(lastName, document.getElementById('lastNameError'), 'Pavardė');
    const isEmailValid = validateEmailField();
    const isAddressValid = validateAddressField();
    const isQ1Valid = validateRatingField(q1, q1Val, document.getElementById('question1Error'));
    const isQ2Valid = validateRatingField(q2, q2Val, document.getElementById('question2Error'));
    const isQ3Valid = validateRatingField(q3, q3Val, document.getElementById('question3Error'));
    const isPhoneValid= validatePhoneField();

    const allValid =
      isFirstNameValid &&
      isLastNameValid &&
      isEmailValid &&
      isAddressValid &&
      isQ1Valid &&
      isQ2Valid &&
      isQ3Valid &&
      isPhoneValid;

    if (submitBtn) {
      submitBtn.disabled = !allValid;
    }

    return allValid;
  }


  [
    [firstName, document.getElementById('firstNameError'), 'Vardas'],
    [lastName, document.getElementById('lastNameError'), 'Pavardė']
  ].forEach(([input, errEl, label]) => {
    input.addEventListener('input', () => {
      validateNameField(input, errEl, label);
      updateSubmitButtonState();
    });
    input.addEventListener('blur', () => {
      validateNameField(input, errEl, label);
      updateSubmitButtonState();
    });
  });

  email.addEventListener('input', () => {
    validateEmailField();
    updateSubmitButtonState();
  });
  email.addEventListener('blur', () => {
    validateEmailField();
    updateSubmitButtonState();
  });

  address.addEventListener('input', () => {
    validateAddressField();
    updateSubmitButtonState();
  });
  address.addEventListener('blur', () => {
    validateAddressField();
    updateSubmitButtonState();
  });
  phone.addEventListener('input', () => {
    validatePhoneField();
    updateSubmitButtonState();
  });
  phone.addEventListener('blur', () => {
    validatePhoneField();
    updateSubmitButtonState();
  });

  [
    [q1, q1Val, document.getElementById('question1Error')],
    [q2, q2Val, document.getElementById('question2Error')],
    [q3, q3Val, document.getElementById('question3Error')]
  ].forEach(([input, valEl, errEl]) => {
    input.addEventListener('input', () => {
      validateRatingField(input, valEl, errEl);
      updateSubmitButtonState();
    });
    input.addEventListener('change', () => {
      validateRatingField(input, valEl, errEl);
      updateSubmitButtonState();
    });
  });

    const resetBtn = document.getElementById('resetBtn');

    if (resetBtn) {
    resetBtn.addEventListener('click', function () {
        form.reset();

        if (q1Val) q1Val.textContent = q1.value;
        if (q2Val) q2Val.textContent = q2.value;
        if (q3Val) q3Val.textContent = q3.value;

        const allInputs = [firstName, lastName, email, phone, address, q1, q2, q3];
        allInputs.forEach((input) => {
        if (input) {
            input.classList.remove('is-invalid', 'is-valid');
        }
        });

        const allErrorEls = [
        document.getElementById('firstNameError'),
        document.getElementById('lastNameError'),
        document.getElementById('emailError'),
        document.getElementById('phoneError'),
        document.getElementById('addressError'),
        document.getElementById('question1Error'),
        document.getElementById('question2Error'),
        document.getElementById('question3Error')
        ];
        allErrorEls.forEach((errEl) => {
        if (errEl) {
            errEl.textContent = '';
        }
        });

        if (resultsContainer) {
        resultsContainer.innerHTML = '';
        resultsContainer.style.display = 'none';
        }

        if (submitBtn) {
        submitBtn.disabled = true;
        }
    });
    }

  updateSubmitButtonState();

  if (form && resultsContainer) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (!updateSubmitButtonState()) {
        return;
      }

      const v1 = Number(q1.value);
      const v2 = Number(q2.value);
      const v3 = Number(q3.value);
      const vidurkis = Number(((v1 + v2 + v3) / 3).toFixed(1));

      const formData = {
        vardas: firstName.value.trim(),
        pavarde: lastName.value.trim(),
        elPastas: email.value.trim(),
        telNumeris: phone ? phone.value.trim() : '',
        adresas: address.value.trim(),
        klausimas1: v1,
        klausimas2: v2,
        klausimas3: v3,
        vidurkis: vidurkis
      };

      console.log('Pateikti formos duomenys:', formData);

      resultsContainer.style.display = 'block';
      resultsContainer.innerHTML = `
        <h5 class="mb-3">Pateikti duomenys:</h5>
        <p class="mb-1"><strong>Vardas:</strong> ${formData.vardas}</p>
        <p class="mb-1"><strong>Pavardė:</strong> ${formData.pavarde}</p>
        <p class="mb-1"><strong>El. paštas:</strong> ${formData.elPastas}</p>
        <p class="mb-1"><strong>Tel. Numeris:</strong> ${formData.telNumeris}</p>
        <p class="mb-1"><strong>Adresas:</strong> ${formData.adresas}</p>
        <p class="mb-1">${formData.vardas} ${formData.pavarde} ${formData.vidurkis} / 10</p>
      `;
    });
  }

});

const STORAGE_RAKTAS = "igudziuBusenos";

let igudziai = [
  { pavadinimas: "Javascript ivykiai", busena: "Planuojama", xp: 60 },
  { pavadinimas: "DOM valdymas", busena: "Planuojama", xp: 50 },
  { pavadinimas: "html pagrindai", busena: "Mokomasi", xp: 50 },
  { pavadinimas: "css stilizavimas", busena: "Mokomasi", xp: 40 },
  { pavadinimas: "Responsive dizainas", busena: "Atlikta", xp: 60 },
  { pavadinimas: "Github pages", busena: "Atlikta", xp: 40 },
  { pavadinimas: "Git pagrindai", busena: "Atlikta", xp: 50 }
];

function issaugotiBusenas() {
  let busenuMasyvas = [];

  for (let i = 0; i < igudziai.length; i++) {
    busenuMasyvas.push(igudziai[i].busena);
  }

  localStorage.setItem(STORAGE_RAKTAS, JSON.stringify(busenuMasyvas));
}

function atkurtiBusenas() {
  let issaugotasTekstas = localStorage.getItem(STORAGE_RAKTAS);

  if (!issaugotasTekstas) {
    return;
  }

  let issaugotosBusenos = JSON.parse(issaugotasTekstas);

  for (let i = 0; i < igudziai.length; i++) {
    if (issaugotosBusenos[i]) {
      igudziai[i].busena = issaugotosBusenos[i];
    }
  }
}

function atvaizduotiIgudziuKorteles() {
  let planuojamaStulpelis = document.getElementById("stulpelis-planuojama");
  let mokomasiStulpelis = document.getElementById("stulpelis-mokomasi");
  let atliktaStulpelis = document.getElementById("stulpelis-atlikta");

  if (!planuojamaStulpelis || !mokomasiStulpelis || !atliktaStulpelis) {
    return;
  }

  planuojamaStulpelis.innerHTML = "";
  mokomasiStulpelis.innerHTML = "";
  atliktaStulpelis.innerHTML = "";

  for (let i = 0; i < igudziai.length; i++) {
    let igudis = igudziai[i];

    let kortele = document.createElement("div");
    kortele.style.border = "1px solid #ccc";
    kortele.style.padding = "10px";
    kortele.style.margin = "8px";
    kortele.style.borderRadius = "6px";

    let selPlanuojama = igudis.busena === "Planuojama" ? "selected" : "";
    let selMokomasi = igudis.busena === "Mokomasi" ? "selected" : "";
    let selAtlikta = igudis.busena === "Atlikta" ? "selected" : "";

    kortele.innerHTML = `
      <strong>${igudis.pavadinimas}</strong><br>
      <span>XP: ${igudis.xp}</span><br>
      <label>Būsena: </label>
      <select onchange="pakeistiIgudzioBusena(${i}, this.value)">
        <option value="Planuojama" ${selPlanuojama}>Planuojama</option>
        <option value="Mokomasi" ${selMokomasi}>Mokomasi</option>
        <option value="Atlikta" ${selAtlikta}>Atlikta</option>
      </select>
    `;

    if (igudis.busena === "Planuojama") {
      planuojamaStulpelis.appendChild(kortele);
    } else if (igudis.busena === "Mokomasi") {
      mokomasiStulpelis.appendChild(kortele);
    } else if (igudis.busena === "Atlikta") {
      atliktaStulpelis.appendChild(kortele);
    }
  }
}

function perskaiciuotiProgresa() {
  let totalXpTekstas = document.getElementById("totalXp");
  let lygisTekstas = document.getElementById("lygis");
  let rangasTekstas = document.getElementById("rangas");
  let progresoJuosta = document.getElementById("file");
  let progresoTekstas = document.getElementById("progresoProcentas");

  let bendrasXp = 0;
  for (let i = 0; i < igudziai.length; i++) {
    if (igudziai[i].busena === "Atlikta") {
      bendrasXp = bendrasXp + igudziai[i].xp;
    }
  }

  let lygis = 1;
  let rangas = "Pradedantysis";
  let progresas = 0;

  if (bendrasXp >= 300) {
    lygis = 4;
    rangas = "Profesionalas";
    progresas = 100;
  } else if (bendrasXp >= 150) {
    lygis = 3;
    rangas = "Specialistas";
    progresas = Math.round(((bendrasXp - 150) / (300 - 150)) * 100);
  } else if (bendrasXp >= 50) {
    lygis = 2;
    rangas = "Praktikantas";
    progresas = Math.round(((bendrasXp - 50) / (150 - 50)) * 100);
  } else {
    lygis = 1;
    rangas = "Pradedantysis";
    progresas = Math.round((bendrasXp / 50) * 100);
  }

  if (totalXpTekstas) totalXpTekstas.textContent = bendrasXp;
  if (lygisTekstas) lygisTekstas.textContent = lygis;
  if (rangasTekstas) rangasTekstas.textContent = rangas;

  if (progresoJuosta) {
    progresoJuosta.value = progresas;
    progresoJuosta.textContent = progresas + "%";
  }

  if (progresoTekstas) {
    progresoTekstas.textContent = progresas + "%";
  }
}

function atnaujintiStatistika() {
  let visiIgudziaiTekstas = document.getElementById("visiIgudziai");
  let atliktiIgudziaiTekstas = document.getElementById("atliktiIgudziai");
  let atliktiProcentaiTekstas = document.getElementById("atliktiProcentai");

  let visasKiekis = igudziai.length;
  let atliktaKiekis = 0;

  for (let i = 0; i < igudziai.length; i++) {
    if (igudziai[i].busena === "Atlikta") {
      atliktaKiekis = atliktaKiekis + 1;
    }
  }

  let procentasAtlikta = 0;
  if (visasKiekis > 0) {
    procentasAtlikta = Math.round((atliktaKiekis / visasKiekis) * 100);
  }

  if (visiIgudziaiTekstas) visiIgudziaiTekstas.textContent = visasKiekis;
  if (atliktiIgudziaiTekstas) atliktiIgudziaiTekstas.textContent = atliktaKiekis;
  if (atliktiProcentaiTekstas) atliktiProcentaiTekstas.textContent = procentasAtlikta + "%";
}

function pakeistiIgudzioBusena(indeksas, naujaBusena) {
  igudziai[indeksas].busena = naujaBusena;
  issaugotiBusenas();
  atvaizduotiIgudziuKorteles();
  perskaiciuotiProgresa();
  atnaujintiStatistika();
}

atkurtiBusenas();
atvaizduotiIgudziuKorteles();
perskaiciuotiProgresa();
atnaujintiStatistika();
