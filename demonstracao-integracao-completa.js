// Demonstração da integração completa entre Flor, SISREG e Mano Assistant
// Este script mostra como os três sistemas podem trabalhar juntos de forma integrada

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

// Estado do Mano Assistant
let manoAssistantState = {
    isActive: false,
    patientData: null,
    ocrText: ''
};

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
    const resposta = formatarRespostaSISREG(resultados);
    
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

// Função para formatar a resposta com base nos resultados SISREG
function formatarRespostaSISREG(resultados) {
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

// Funções do Mano Assistant
function ativarManoAssistant() {
    manoAssistantState.isActive = true;
    console.log("=== Mano Assistant Ativado ===");
    return "Mano Assistant ativado com sucesso!";
}

function desativarManoAssistant() {
    manoAssistantState.isActive = false;
    console.log("=== Mano Assistant Desativado ===");
    return "Mano Assistant desativado.";
}

function processarOCR() {
    if (!manoAssistantState.isActive) {
        return "Por favor, ative o Mano Assistant primeiro.";
    }
    
    // Simulated OCR text with consistent patient data
    manoAssistantState.ocrText = `FICHA DE PACIENTE - DOCUMENTO OFICIAL
====================================

NOME COMPLETO: MARIA SILVA SANTOS
CARTÃO NACIONAL DE SAÚDE (CNS): 123456789012345
DATA DE NASCIMENTO: 15/03/1985
CPF: 123.456.789-00
TELEFONE: (11) 98765-4321
ENDEREÇO: Rua das Flores, 123 - Centro - São Paulo/SP
CIDADE: SÃO PAULO/SP
CID: I10 - HIPERTENSÃO ESSÊNCIAL
PROCEDIMENTO SOLICITADO: CONSULTA EM CARDIOLOGIA
PRIORIDADE: ELETIVA
DATA DA SOLICITAÇÃO: 05/10/2025
PROFISSIONAL SOLICITANTE: DR. CARLOS ALMEIDA
CRM: 123456 SP

OBSERVAÇÕES:
- Paciente encaminhado por unidade básica de saúde
- Primeira consulta com especialista
- Sem alergias medicamentosas conhecidas

====================================
Documento processado eletronicamente em: 05/10/2025 14:30:45
Sistema de OCR: Mano Assistant v3.0`;

    console.log("=== OCR Processado ===");
    console.log("Texto OCR:", manoAssistantState.ocrText);
    return "OCR processado com sucesso!";
}

function extrairDadosPaciente() {
    if (!manoAssistantState.isActive) {
        return "Por favor, ative o Mano Assistant primeiro.";
    }
    
    if (!manoAssistantState.ocrText) {
        return "Nenhum documento OCR disponível. Execute o OCR primeiro.";
    }
    
    // Extract data using regex patterns
    const lines = manoAssistantState.ocrText.split('\n');
    
    let nome = '';
    let cns = '';
    let procedimento = '';
    
    // Search for patterns in the text
    for (let line of lines) {
        const cleanLine = line.trim();
        if (!cleanLine) continue;
        
        // Name patterns
        if (!nome && cleanLine.match(/nome.*completo/i)) {
            const nameMatch = cleanLine.match(/nome.*completo[:\s]*([A-ZÀ-Ú][a-zà-ú]+ [A-ZÀ-Ú][a-zà-ú]+(?: [A-ZÀ-Ú][a-zà-ú]+)*)/i);
            if (nameMatch) nome = nameMatch[1];
        }
        
        // CNS patterns
        if (!cns && cleanLine.match(/cartão.*saúde|cns/i)) {
            const cnsMatch = cleanLine.match(/[\d]{15}/);
            if (cnsMatch) cns = cnsMatch[0];
        }
        
        // Procedure patterns
        if (!procedimento && cleanLine.match(/procedimento.*solicitado/i)) {
            const procMatch = cleanLine.match(/procedimento.*solicitado[:\s]*([A-ZÀ-Ú][a-zà-ú]+.*[A-ZÀ-Ú][a-zà-ú]+)/i);
            if (procMatch) procedimento = procMatch[1];
        }
    }
    
    // If we didn't find specific patterns, use more general searches
    if (!nome) {
        for (let line of lines) {
            const cleanLine = line.trim();
            if (cleanLine.match(/^[A-ZÀ-Ú][a-zà-ú]+ [A-ZÀ-Ú][a-zà-ú]+/) && cleanLine.length > 10) {
                nome = cleanLine;
                break;
            }
        }
    }
    
    if (!cns) {
        const cnsMatch = manoAssistantState.ocrText.match(/[\d\s]{15,}/);
        if (cnsMatch) cns = cnsMatch[0].replace(/\s/g, '');
    }
    
    if (!procedimento) {
        const procMatch = manoAssistantState.ocrText.match(/consulta.*[A-ZÀ-Ú][a-zà-ú]+/i);
        if (procMatch) procedimento = procMatch[0];
    }
    
    // If we still didn't find specific patterns, use defaults
    if (!nome) nome = 'NÃO IDENTIFICADO';
    if (!cns) cns = 'NÃO IDENTIFICADO';
    if (!procedimento) procedimento = 'NÃO IDENTIFICADO';
    
    manoAssistantState.patientData = {
        nome: nome,
        cns: cns,
        procedimento: procedimento
    };
    
    console.log("=== Dados do Paciente Extraídos ===");
    console.log("Nome:", nome);
    console.log("CNS:", cns);
    console.log("Procedimento:", procedimento);
    
    return `Dados extraídos com sucesso!\nNome: ${nome}\nCNS: ${cns}\nProcedimento: ${procedimento}`;
}

function acessarSisreg() {
    if (!manoAssistantState.isActive) {
        return "Por favor, ative o Mano Assistant primeiro.";
    }
    
    console.log("=== Acessando Sisreg III ===");
    console.log("URL: https://sisregiii.saude.gov.br/cgi-bin/index");
    return "Sisreg III acessado com sucesso!";
}

function agendarConsulta() {
    if (!manoAssistantState.isActive) {
        return "Por favor, ative o Mano Assistant primeiro.";
    }
    
    if (!manoAssistantState.patientData) {
        return "Nenhum dado de paciente disponível. Extraia os dados primeiro.";
    }
    
    console.log("=== Agendando Consulta ===");
    console.log("Paciente:", manoAssistantState.patientData.nome);
    console.log("Procedimento:", manoAssistantState.patientData.procedimento);
    console.log("Data: 12/10/2025 às 14:00");
    console.log("Protocolo: 2025001234567");
    
    return `Consulta agendada com sucesso!\nPaciente: ${manoAssistantState.patientData.nome}\nData: 12/10/2025 às 14:00\nProtocolo: 2025001234567`;
}

// Função de integração completa
function demonstracaoIntegracaoCompleta() {
    console.log("=== Demonstração da Integração Completa ===\n");
    
    // 1. Usuário interage com a Flor
    console.log("Usuário: Olá, preciso saber o número da colonoscopia");
    console.log("Flor:", florConsultaSISREG("preciso saber o número da colonoscopia"));
    
    // 2. Usuário pede para conectar com o Mano Assistant
    console.log("\nUsuário: Agora quero usar o Mano Assistant para agendar uma consulta");
    console.log("Flor: Vou ativar o Mano Assistant para você!");
    console.log("Sistema:", ativarManoAssistant());
    
    // 3. Processo de OCR
    console.log("\nFlor: Vamos processar o documento do paciente");
    console.log("Sistema:", processarOCR());
    
    // 4. Extração de dados
    console.log("\nFlor: Agora vou extrair os dados do paciente");
    console.log("Sistema:", extrairDadosPaciente());
    
    // 5. Acesso ao Sisreg
    console.log("\nFlor: Vou acessar o sistema Sisreg III");
    console.log("Sistema:", acessarSisreg());
    
    // 6. Agendamento da consulta
    console.log("\nFlor: Finalmente, vou agendar a consulta");
    console.log("Sistema:", agendarConsulta());
    
    console.log("\n=== Fim da Demonstração ===");
}

// Função para demonstrar cenários de uso
function demonstrarCenariosDeUso() {
    console.log("\n=== Cenários de Uso da Integração ===\n");
    
    console.log("Cenário 1: Paciente quer informações sobre procedimento");
    console.log("--------------------------------------------------");
    console.log("Paciente: Qual é o número do procedimento de mamografia?");
    console.log("Flor:", florConsultaSISREG("número do procedimento de mamografia"));
    
    console.log("\nCenário 2: Profissional de saúde precisa agendar consulta");
    console.log("--------------------------------------------------------");
    console.log("Profissional: Preciso agendar uma consulta cardiológica");
    console.log("Flor: Vou ativar o Mano Assistant para ajudar com o agendamento");
    console.log("Sistema:", ativarManoAssistant());
    console.log("Flor: Agora vamos processar o documento do paciente");
    console.log("Sistema:", processarOCR());
    console.log("Flor: Extraindo dados do paciente...");
    console.log("Sistema:", extrairDadosPaciente());
    console.log("Flor: Acessando o Sisreg III...");
    console.log("Sistema:", acessarSisreg());
    console.log("Flor: Agendando a consulta...");
    console.log("Sistema:", agendarConsulta());
    
    console.log("\nCenário 3: Consulta a procedimentos específicos");
    console.log("-----------------------------------------------");
    console.log("Usuário: Quero saber sobre procedimentos de coleta de sangue");
    const resultadosColeta = buscarProcedimentos("coleta");
    console.log("Flor:", formatarRespostaSISREG(resultadosColeta));
    
    console.log("\n=== Fim dos Cenários ===");
}

// Função para mostrar as funcionalidades integradas
function mostrarFuncionalidadesIntegradas() {
    console.log("\n=== Funcionalidades da Integração Completa ===\n");
    
    console.log("1. FLOR - Recepcionista Virtual:");
    console.log("   - Interface amigável e acolhedora");
    console.log("   - Acesso à base de dados SISREG completa");
    console.log("   - Capacidade de integração com sistemas automatizados");
    console.log("   - Respostas personalizadas e humanizadas");
    
    console.log("\n2. SISREG - Base de Procedimentos:");
    console.log("   - 98 procedimentos cadastrados");
    console.log("   - Busca por nome, código ou número");
    console.log("   - Informações precisas e atualizadas");
    console.log("   - Integração direta com a Flor");
    
    console.log("\n3. MANO ASSISTANT - Automação:");
    console.log("   - Processamento OCR de documentos");
    console.log("   - Extração automática de dados de pacientes");
    console.log("   - Integração direta com o Sisreg III");
    console.log("   - Agendamento automatizado de consultas");
    console.log("   - Logs detalhados de todas as ações");
    
    console.log("\n4. INTEGRAÇÃO ENTRE OS SISTEMAS:");
    console.log("   - A Flor pode acionar o Mano Assistant quando necessário");
    console.log("   - O Mano Assistant pode consultar informações SISREG através da Flor");
    console.log("   - Fluxo de trabalho contínuo e sem interrupções");
    console.log("   - Experiência unificada para o usuário final");
}

// Executar todas as demonstrações
console.log("SISTEMA DE INTEGRAÇÃO COMPLETA - FLOR, SISREG E MANO ASSISTANT");
console.log("================================================================\n");

mostrarFuncionalidadesIntegradas();
demonstracaoIntegracaoCompleta();
demonstrarCenariosDeUso();

// Exportar funções para uso em outros contextos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        // Funções da Flor
        florConsultaSISREG,
        extrairTermoBusca,
        buscarProcedimentos,
        formatarRespostaSISREG,
        
        // Funções do Mano Assistant
        ativarManoAssistant,
        desativarManoAssistant,
        processarOCR,
        extrairDadosPaciente,
        acessarSisreg,
        agendarConsulta,
        
        // Funções de demonstração
        demonstracaoIntegracaoCompleta,
        demonstrarCenariosDeUso,
        mostrarFuncionalidadesIntegradas
    };
}