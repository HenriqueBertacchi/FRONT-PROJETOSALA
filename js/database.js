// MANTÉM IGUAL
function registrarAcao(usuario, descricao, detalhe = "") {
    let logs = JSON.parse(localStorage.getItem('logs_sala')) || [];
    const agora = new Date();
    
    const novoLog = {
        usuario: usuario.toUpperCase(),
        descricao: descricao,
        detalhe: detalhe, 
        hora: agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        data: agora.toLocaleDateString('pt-BR')
    };
    
    logs.unshift(novoLog);
    localStorage.setItem('logs_sala', JSON.stringify(logs));
}

// UNIFICADA (Para parar de sumir e bugar)
function finalizarServico(servico, detalhe) {
    // 1. Salva no log para o Admin/Diretor ver na auditoria
    registrarAcao("TÉCNICO", servico, detalhe);

    // 2. Salva a fatura para o Financeiro enxergar
    let faturas = JSON.parse(localStorage.getItem('faturas_pendentes')) || [];
    
    const novaFatura = {
        id: Math.floor(Math.random() * 9000) + 1000,
        servico: servico,
        detalhe: detalhe,
        valor: 1250.75,
        status: "Pendente",
        data: new Date().toLocaleDateString('pt-BR')
    };

    faturas.push(novaFatura);
    localStorage.setItem('faturas_pendentes', JSON.stringify(faturas));
}

// MANTÉM IGUAL
function zerarSistema() {
    if(confirm('ATENÇÃO: Isso apagará TODOS os logs, faturas e chamados pendentes. Continuar?')) {
        localStorage.clear();
        alert('O sistema foi resetado completamente.');
        location.reload();
    }
}