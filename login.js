document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email && password) {
    window.location.href = "listagem.html";
  } else {
    alert("Por favor, preencha todos os campos!");
  }
});

document
  .getElementById("recuperarForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    alert(
      "Um e-mail de recuperação foi enviado para: " +
        document.getElementById("recuperarEmail").value
    );

    var modal = bootstrap.Modal.getInstance(
      document.getElementById("modalRecuperar")
    );
    modal.hide();
  });
