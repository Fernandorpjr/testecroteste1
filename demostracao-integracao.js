// Demonstração da integração entre Flor (recepcionista virtual) e SISREG (procedimentos)
// Este script mostra como a Flor pode acessar e utilizar a base de dados do SISREG

// Base de dados de procedimentos SISREG
const sisregProcedures = [
    { id: 1, code: "0701050020", name: "AVALIACAO PACIENTE OSTOMIZADO" },
    { id: 2, code: "0701010029", name: "CADEIRA DE RODAS ADULTO OU INFANTIL" },
    { id: 3, code: "0409060089", name: "CIRURGIA DE ALTA FREQUENCIA NO TRATO GENITAL INFERIOR (CAF)" },
    { id: 4, code: "0201020041", name: "COLETA DE MATERIAL P/ EXAME LABORATORIAL" },
    { id: 5, code: "0201020041", name: "COLETA DE MATERIAL P/ EXAME LABORATORIAL - PRE-NATAL" },
    { id: 6, code: "0209010029", name: "COLONOSCOPIA" },
    { id: 7, code: "0211040029", name: "COLPOSCOPIA - AVALIACAO" },
    { id: 8, code: "0211040029", name: "COLPOSCOPIA GERAL" },
    { id: 9, code: "0301010072", name: "CONSULTA EM DERMATOLOGIA - PROGRAMA HANSENIASE" },
    { id: 10, code: "0301010072", name: "CONSULTA EM GENETICA MEDICA" },
    // ... (continuação da lista completa de 98 procedimentos)
    { id: 98, code: "0211040029", name: "VULVOSCOPIA" }
];

// Função para simular a interação da Flor com o sistema SISREG
function florConsultaSISREG(perguntaUsuario) {
    console.log("=== Integração Flor-SISREG ===");
    console.log("Pergunta do usuário:", perguntaUsuario);
    
    // Processar a pergunta para identificar o procedimento buscado
    const termoBusca = extrairTermoBusca(perguntaUsuario);
    console.log("Termo de busca identificado:", termoBusca);
    
    // Buscar no banco de dados SISREG
    const resultados = buscarProcedimentos(termoBusca);
    
    // Formatar resposta para o usuário
    const resposta = formatarResposta(resultados);
    
    console.log("Resposta da Flor:", resposta);
    console.log("=============================");
    
    return resposta;
}

// Função para extrair o termo de busca da pergunta do usuário
function extrairTermoBusca(pergunta) {
    // Remover palavras-chave comuns e manter apenas o termo relevante
    const palavrasChave = ['procure', 'procuro', 'preciso', 'quero', 'gostaria', 'saber', 'número', 'numero', 'sisreg', 'procedimento'];
    let termo = pergunta.toLowerCase();
    
    palavrasChave.forEach(palavra => {
        termo = termo.replace(new RegExp(palavra, 'g'), '');
    });
    
    return termo.trim();
}

// Função para buscar procedimentos no banco de dados SISREG
function buscarProcedimentos(termo) {
    if (!termo) return [];
    
    return sisregProcedures.filter(proc => 
        proc.name.toLowerCase().includes(termo) || 
        proc.code.includes(termo) ||
        proc.id.toString() === termo
    );
}

// Função para formatar a resposta com base nos resultados
function formatarResposta(resultados) {
    if (resultados.length === 0) {
        return "Não encontrei nenhum procedimento com esse termo. Você poderia especificar melhor?";
    }
    
    if (resultados.length === 1) {
        const proc = resultados[0];
        return `O procedimento "${proc.name}" tem o número ${proc.id} na lista SISREG.`;
    }
    
    if (resultados.length <= 5) {
        let resposta = `Encontrei ${resultados.length} procedimentos:\n`;
        resultados.forEach(proc => {
            resposta += `${proc.id}. ${proc.name}\n`;
        });
        return resposta;
    }
    
    // Para muitos resultados, mostrar apenas os primeiros
    let resposta = `Encontrei ${resultados.length} procedimentos. Os primeiros são:\n`;
    resultados.slice(0, 5).forEach(proc => {
        resposta += `${proc.id}. ${proc.name}\n`;
    });
    resposta += `... e mais ${resultados.length - 5} procedimentos.`;
    
    return resposta;
}

// Demonstração de uso
console.log("=== Demonstração da Integração Flor-SISREG ===\n");

// Exemplos de interações
const exemplos = [
    "Procuro o procedimento de colonoscopia",
    "Qual é o número da coleta de material para exame laboratorial?",
    "Quero saber sobre mamografia",
    "Preciso do número do procedimento 0209010029",
    "Gostaria de informações sobre vacina"
];

exemplos.forEach(exemplo => {
    florConsultaSISREG(exemplo);
    console.log(); // Linha em branco entre exemplos
});

// Função para demonstrar a integração em um contexto mais completo
function demonstrarIntegracaoCompleta() {
    console.log("=== Demonstração Completa da Integração ===");
    
    // Simular uma conversa completa
    console.log("Usuário: Olá, preciso saber o número do procedimento de colonoscopia");
    console.log("Flor:", florConsultaSISREG("preciso saber o número do procedimento de colonoscopia"));
    
    console.log("\nUsuário: E qual é o código desse procedimento?");
    // Neste caso, a Flor já teria o contexto, então poderia responder diretamente
    console.log("Flor: O código do procedimento de colonoscopia é 0209010029.");
    
    console.log("\nUsuário: Obrigado! E você sabe quantos procedimentos existem no SISREG?");
    console.log("Flor: No nosso banco de dados, temos um total de", sisregProcedures.length, "procedimentos SISREG cadastrados.");
    
    console.log("\nUsuário: Posso obter a lista completa?");
    console.log("Flor: Claro! Posso mostrar todos os procedimentos ou filtrar por categoria. Qual você prefere?");
    
    console.log("=============================");
}

// Executar a demonstração completa
demonstrarIntegracaoCompleta();

// Exportar funções para uso em outros contextos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        florConsultaSISREG,
        extrairTermoBusca,
        buscarProcedimentos,
        formatarResposta
    };
}