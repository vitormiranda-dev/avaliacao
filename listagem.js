// Inicializar tooltips
document.addEventListener("DOMContentLoaded", function () {
  const tooltipTriggerList = [].slice.call(
    document.querySelectorAll('[data-bs-toggle="tooltip"]')
  );
  tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
  });

  // Gerar tabela mobile
  function generateMobileTable() {
    const desktopRows = document.querySelectorAll(".table tbody tr");
    const mobileList = document.getElementById("mobileTableList");

    mobileList.innerHTML = "";

    desktopRows.forEach((row) => {
      const cells = row.querySelectorAll("td");
      const name = cells[0].textContent;
      const email = cells[1].textContent;
      const cpf = cells[2].textContent;
      const company = cells[3].textContent;
      const actions = cells[4].innerHTML;

      const listItem = document.createElement("div");
      listItem.className = "list-group-item";
      listItem.innerHTML = `
                        <div class="d-flex w-100 justify-content-between">
                            <h6 class="mb-1">${name}</h6>
                            <small class="text-muted">${cpf}</small>
                        </div>
                        <p class="mb-1 small">${email}</p>
                        <div class="d-flex justify-content-between align-items-center mt-2">
                            <small class="text-muted"><strong>Empresa:</strong> ${company}</small>
                            <div class="btn-group btn-group-sm">${actions}</div>
                        </div>
                    `;

      mobileList.appendChild(listItem);
    });
  }

  generateMobileTable();
  window.addEventListener("resize", generateMobileTable);
});
