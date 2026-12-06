document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("regForm");

  // Якщо сторінка не містить форми реєстрації — нічого не робимо
  if (!form) return;

  const done = document.getElementById("regDone");

  const fields = {
    name: document.getElementById("name"),
    phone: document.getElementById("phone"),
    email: document.getElementById("email"),
    pass: document.getElementById("pass"),
    pass2: document.getElementById("pass2"),
    agree: document.getElementById("agree")
  };

  const errors = {
    name: document.getElementById("nameErr"),
    phone: document.getElementById("phoneErr"),
    email: document.getElementById("emailErr"),
    pass: document.getElementById("passErr"),
    pass2: document.getElementById("pass2Err"),
    agree: document.getElementById("agreeErr")
  };

  // Виведення помилки
  function setError(field, message) {
    errors[field].textContent = message;

    if (fields[field].type !== "checkbox") {
      fields[field].setAttribute("aria-invalid", message ? "true" : "false");
    }
  }

  // Перевірка імені
  function validateName() {
    const name = fields.name.value.trim();

    if (!name) {
      setError("name", "Введіть своє ім'я.");
      return false;
    }

    if (name.length < 2) {
      setError("name", "Ім'я повинно містити мінімум 2 символи.");
      return false;
    }

    if (!/^[\p{L}\s'-]+$/u.test(name)) {
      setError("name", "Ім'я містить недопустимі символи.");
      return false;
    }

    setError("name", "");
    return true;
  }

  // Перевірка українського номера телефону
  function validatePhone() {
    const phone = fields.phone.value.trim();
    const digits = phone.replace(/\D/g, "");

    if (!phone) {
      setError("phone", "Введіть номер телефону.");
      return false;
    }

    if (!/^(?:380\d{9}|0\d{9})$/.test(digits)) {
      setError("phone", "Введіть коректний український номер телефону.");
      return false;
    }

    setError("phone", "");
    return true;
  }

  // Перевірка електронної пошти
  function validateEmail() {
    const email = fields.email.value.trim();

    const pattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

    if (!email) {
      setError("email", "Введіть електронну пошту.");
      return false;
    }

    if (!pattern.test(email)) {
      setError("email", "Введіть коректну адресу E-mail.");
      return false;
    }

    setError("email", "");
    return true;
  }

  // Перевірка пароля
  function validatePassword() {
    const password = fields.pass.value;

    if (!password) {
      setError("pass", "Введіть пароль.");
      return false;
    }

    if (password.length < 8) {
      setError("pass", "Пароль повинен містити мінімум 8 символів.");
      return false;
    }

    if (!/\p{L}/u.test(password)) {
      setError("pass", "Пароль повинен містити хоча б одну літеру.");
      return false;
    }

    if (!/\d/.test(password)) {
      setError("pass", "Пароль повинен містити хоча б одну цифру.");
      return false;
    }

    setError("pass", "");
    return true;
  }

  // Перевірка повторного пароля
  function validatePasswordRepeat() {
    const password = fields.pass.value;
    const repeat = fields.pass2.value;

    if (!repeat) {
      setError("pass2", "Повторіть пароль.");
      return false;
    }

    if (password !== repeat) {
      setError("pass2", "Паролі не збігаються.");
      return false;
    }

    setError("pass2", "");
    return true;
  }

  // Перевірка згоди
  function validateAgreement() {
    if (!fields.agree.checked) {
      setError("agree", "Необхідно погодитися з умовами.");
      return false;
    }

    setError("agree", "");
    return true;
  }

  // Індикатор надійності пароля
  function updatePasswordMeter() {
    const password = fields.pass.value;

    const bar = document.getElementById("meterBar");
    const text = document.getElementById("meterText");

    let score = 0;

    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/\p{Ll}/u.test(password) && /\p{Lu}/u.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;

    const levels = [
      { width: "0%", label: "Введіть пароль, щоб перевірити його надійність." },
      { width: "20%", label: "Дуже слабкий пароль" },
      { width: "40%", label: "Слабкий пароль" },
      { width: "60%", label: "Середній пароль" },
      { width: "80%", label: "Хороший пароль" },
      { width: "100%", label: "Надійний пароль" }
    ];

    bar.style.width = levels[score].width;
    text.textContent = levels[score].label;
  }

  // Показати / приховати пароль
  const showPass = document.getElementById("showPass");

  showPass.addEventListener("click", () => {
    const isHidden = fields.pass.type === "password";

    fields.pass.type = isHidden ? "text" : "password";
    fields.pass2.type = isHidden ? "text" : "password";

    showPass.setAttribute("aria-pressed", String(isHidden));
    showPass.setAttribute(
      "aria-label",
      isHidden ? "Приховати пароль" : "Показати пароль"
    );
  });

  // Перевірки під час введення
  fields.name.addEventListener("input", validateName);
  fields.phone.addEventListener("input", validatePhone);
  fields.email.addEventListener("input", validateEmail);

  fields.pass.addEventListener("input", () => {
    validatePassword();
    updatePasswordMeter();

    if (fields.pass2.value) {
      validatePasswordRepeat();
    }
  });

  fields.pass2.addEventListener("input", validatePasswordRepeat);
  fields.agree.addEventListener("change", validateAgreement);

  // Перевірка всієї форми
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const results = [
      validateName(),
      validatePhone(),
      validateEmail(),
      validatePassword(),
      validatePasswordRepeat(),
      validateAgreement()
    ];

    if (results.includes(false)) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');

      if (firstInvalid) {
        firstInvalid.focus();
      }

      return;
    }

    // Успішна демо-реєстрація
    form.hidden = true;
    done.hidden = false;

    done.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  });

});
