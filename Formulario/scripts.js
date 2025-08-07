// Declaração de variáveis

const submitButton = document.querySelector(".submit-btn");
const inputUsername = document.querySelector("#username");
const inputEmail = document.querySelector("#email");
const inputPassword = document.querySelector("#password");
const inputConfirmationPassword = document.querySelector(
  "#confirmation-password"
);
const form = document.querySelector("form");

// VALIDAÇÃO DE CAMPOS

// Functions para aplicação de classes em caso de erro/sucesso

const setErrorFor = (input, message) => {
  const formRow = input.parentElement;
  const small = formRow.querySelector("small");

  // Adicionar classe para erro e aplica mensagem de erro
  small.innerText = message;
  formRow.classList.remove("success");
  formRow.classList.add("error");
};

const setSuccessFor = (input) => {
  const formRow = input.parentElement;
  formRow.classList.remove("error");
  formRow.classList.add("success");
};

// Function para verificar se o email é valido
const checkEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

const checkInputs = () => {
  const usernameValue = inputUsername.value;
  const emailValue = inputEmail.value;
  const passwordValue = inputPassword.value;
  const passwordConfirmationValue = inputConfirmationPassword.value;

  let isValid = true;

  if (usernameValue === "") {
    setErrorFor(inputUsername, "Por favor, insira seu nome.");
  } else {
    setSuccessFor(inputUsername);
  }

  if (emailValue === "") {
    setErrorFor(inputEmail, "Por favor insira seu email.");
  } else if (!checkEmail(emailValue)) {
    setErrorFor(inputEmail, "Por favor, insira um email válido.");
  } else {
    setSuccessFor(inputEmail);
  }

  if (passwordValue === "") {
    setErrorFor(inputPassword, "Por favor insira uma senha");
  } else if (passwordValue.length < 6) {
    setErrorFor(inputPassword, "Senha deve conter no mínimo 6 caracteres");
  } else {
    setSuccessFor(inputPassword);
  }

  if (passwordConfirmationValue === "") {
    setErrorFor(inputConfirmationPassword, "Por insira novamente a senha ");
  } else if (passwordConfirmationValue !== passwordValue) {
    setErrorFor(inputConfirmationPassword, "As senhas não conferem");
  } else {
    setSuccessFor(inputConfirmationPassword);
  }
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  checkInputs();

  // Verificação se o formulário está tudo ok antes de enviar
  const formControls = form.querySelectorAll(".form-row");
  const formIsValid = [...formControls].every((formControl) => {
    // o formControls é um nodeList enqtao tem que aplicar o rest para transformar em lista normal e usar o every
    return formControl.classList.contains("success");
  });

  if (formIsValid) {
    form.submit();
  }
});
