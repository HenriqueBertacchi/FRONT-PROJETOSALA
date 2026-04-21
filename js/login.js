function entrar() {
    const email = document.getElementById("campoEmail").value;
    const senha = document.getElementById("campoSenha").value;
    const mensagem = document.getElementById("msgErro");

    if (mensagem) mensagem.style.display = "none";

    // 1. ADMIN FIXO
    if (email === "admin@sala.com" && senha === "123") {
        localStorage.setItem("cargo", "admin");
        window.location.href = "admin.html"; // Sem ../ se estiver na mesma pasta
        return;
    }

    // 2. BUSCA USUÁRIOS
    const usuarios = JSON.parse(localStorage.getItem('usuarios_sala')) || [];
    const user = usuarios.find(u => u.email === email && u.senha === senha);

    if (user) {
        const nivel = user.nivel.toLowerCase().trim();
        localStorage.setItem("cargo", nivel);
        
        // Redireciona direto para o nome do arquivo
        window.location.href = nivel + ".html"; 
    } else {
        if (mensagem) mensagem.style.display = "block";
    }
}