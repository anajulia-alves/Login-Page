function entrar(event) {
  event.preventDefault();
    const email = document.querySelector('input[type="email"]').value.trim();
    const senha = document.querySelector('input[type="password"]').value.trim();

  if (!email|| !senha) {
        alert("Por favor, preencha todos os campos antes de continuar.");
  } else {
        alert("Login realizado com sucesso!");
  }
}