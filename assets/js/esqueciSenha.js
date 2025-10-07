function entrar(event) {
  event.preventDefault();
    const email = document.querySelector('input[type="email"]').value.trim();

  if (!email) {
        alert("Por favor, preencha todos os campos antes de continuar.");
  } else{
    window.location.replace("/assets/html/redefinirSenha.html")
  }
}