(function () {
    const cargo = (localStorage.getItem("cargo") || "").toLowerCase().trim();
    const url = window.location.pathname;
    const pagina = url.substring(url.lastIndexOf('/') + 1);

    // Se estiver no login, não faz nada
    if (pagina === "index.html" || pagina === "") return;

    // Se não tiver cargo, expulsa
    if (!cargo) {
        window.location.href = "index.html";
        return;
    }

    // REGRA DE OURO: Admin tem acesso total
    if (cargo === "admin") return;

    // BLOQUEIOS PARA MORTAIS (Técnico e Financeiro)
    if (pagina === "admin.html" && cargo !== "admin") {
        window.location.href = "index.html";
    }
    if (pagina === "tecnico.html" && cargo !== "tecnico") {
        alert("Acesso exclusivo ao Suporte!");
        window.location.href = "index.html";
    }
    if (pagina === "financeiro.html" && cargo !== "financeiro") {
        alert("Acesso exclusivo ao Financeiro!");
        window.location.href = "index.html";
    }
})();