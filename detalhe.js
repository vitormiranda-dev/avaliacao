document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("detailForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      clearValidation();

      let isValid = true;
      const senha = document.getElementById("senha");

      if (senha.value.length < 6) {
        showError(senha, "A senha deve ter no mínimo 6 caracteres");
        isValid = false;
      }

      if (isValid) {
    
        alert("Dados salvos com sucesso!");

        window.location.href = "listagem.html";
      }
    });
  }

  function clearValidation() {
    document.querySelectorAll(".is-invalid").forEach((el) => {
      el.classList.remove("is-invalid");
    });

    document.querySelectorAll(".invalid-feedback").forEach((el) => {
      el.remove();
    });
  }
});
