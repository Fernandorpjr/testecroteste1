# Integração Completa - Flor, SISREG e Mano Assistant

Este projeto demonstra a integração completa entre três sistemas importantes:
1. **Flor - Recepcionista Virtual**
2. **SISREG - Procedimentos**
3. **Mano Assistant - Automação do Sisreg III**

## Visão Geral

A integração permite que os três sistemas trabalhem juntos de forma harmoniosa, proporcionando uma experiência unificada para profissionais de saúde e pacientes. A Flor atua como interface principal amigável, o SISREG fornece a base de dados de procedimentos, e o Mano Assistant automatiza tarefas complexas.

## Arquivos Criados

1. **integracao-completa.html** - Interface web completa que integra os três sistemas
2. **demonstracao-integracao-completa.js** - Script com funções de demonstração da integração
3. **README-INTEGRACAO-COMPLETA.md** - Este arquivo de documentação

## Funcionalidades da Integração

### Sistema Flor - Recepcionista Virtual
- Interface amigável e acolhedora
- Acesso à base de dados completa de 98 procedimentos SISREG
- Capacidade de integração com o Mano Assistant
- Respostas personalizadas e humanizadas

### Sistema SISREG - Procedimentos
- Base de dados com 98 procedimentos cadastrados
- Busca por nome, código ou número do procedimento
- Informações precisas e atualizadas
- Integração direta com a Flor

### Sistema Mano Assistant - Automação
- Processamento OCR de documentos
- Extração automática de dados de pacientes
- Integração direta com o Sisreg III
- Agendamento automatizado de consultas
- Logs detalhados de todas as ações

## Como Usar

### Interface Web Completa (integracao-completa.html)

1. Abra o arquivo `integracao-completa.html` em qualquer navegador web
2. Interaja com a Flor através do chat:
   - Ex: "Qual é o número da colonoscopia?"
   - Ex: "Quero usar o Mano Assistant"
3. Utilize a busca do SISREG para pesquisas diretas de procedimentos
4. Ative o Mano Assistant para tarefas automatizadas:
   - Processamento OCR
   - Extração de dados de pacientes
   - Acesso ao Sisreg III
   - Agendamento de consultas

### Demonstração Técnica (demonstracao-integracao-completa.js)

1. Execute o script em um ambiente Node.js:
   ```bash
   node demonstracao-integracao-completa.js
   ```

2. Ou importe as funções em outro script:
   ```javascript
   const { florConsultaSISREG, ativarManoAssistant } = require('./demonstracao-integracao-completa.js');
   ```

## Fluxo de Trabalho Integrado

1. **Atendimento Inicial**: Paciente ou profissional interage com a Flor
2. **Consulta a Procedimentos**: Flor acessa o banco de dados SISREG
3. **Necessidade de Automação**: Se necessário, Flor aciona o Mano Assistant
4. **Processamento de Documentos**: Mano Assistant faz OCR e extrai dados
5. **Acesso ao Sisreg III**: Mano Assistant integra com o sistema oficial
6. **Agendamento**: Consulta é agendada automaticamente
7. **Feedback à Flor**: Informações são repassadas à Flor para comunicação

## Exemplos de Interações

### Cenário 1: Consulta a Procedimentos
```
Usuário: "Qual é o número do procedimento de mamografia?"
Flor: "O procedimento "MAMOGRAFIA BILATERAL PARA RASTREAMENTO" tem o número 76 na lista SISREG."
```

### Cenário 2: Agendamento Automatizado
```
Usuário: "Quero agendar uma consulta cardiológica"
Flor: "Vou ativar o Mano Assistant para ajudar com o agendamento!"
Flor: "Agora vamos processar o documento do paciente"
Flor: "Extraindo dados do paciente..."
Flor: "Acessando o Sisreg III..."
Flor: "Agendando a consulta..."
Flor: "Consulta agendada com sucesso! Paciente: MARIA SILVA SANTOS, Data: 12/10/2025 às 14:00, Protocolo: 2025001234567"
```

### Cenário 3: Busca Avançada
```
Usuário: "Quero saber sobre procedimentos de coleta de sangue"
Flor: "Encontrei 2 procedimentos:
       4. COLETA DE MATERIAL P/ EXAME LABORATORIAL
       5. COLETA DE MATERIAL P/ EXAME LABORATORIAL - PRE-NATAL"
```

## Benefícios da Integração Completa

1. **Experiência Unificada**: Interface única para todas as funcionalidades
2. **Eficiência Aumentada**: Automação de tarefas repetitivas
3. **Redução de Erros**: Informações padronizadas e precisas
4. **Atendimento Humanizado**: Flor mantém a comunicação acolhedora
5. **Produtividade**: Profissionais podem focar no atendimento ao paciente
6. **Integração Seamless**: Os sistemas trabalham juntos sem interrupções

## Arquitetura Técnica

### Camada de Interface (Flor)
- Ponto de contato principal com usuários
- Processamento de linguagem natural
- Roteamento de tarefas para sistemas especializados

### Camada de Dados (SISREG)
- Banco de dados centralizado de procedimentos
- API de consulta otimizada
- Manutenção de informações atualizadas

### Camada de Automação (Mano Assistant)
- Processamento OCR avançado
- Integração com sistemas externos
- Execução de tarefas complexas

### Camada de Integração
- Comunicação entre todos os sistemas
- Sincronização de dados
- Fluxo de trabalho automatizado

## Possibilidades de Expansão

1. **Integração com Cronograma**: Conectar com os horários de atendimento da USF
2. **Sistema de Notificações**: Alertas automáticos para profissionais
3. **Relatórios Estatísticos**: Análise de demanda e procedimentos
4. **Multilíngue**: Suporte a outros idiomas
5. **Interface de Voz**: Expansão das capacidades de reconhecimento de voz
6. **Sistema de Feedback**: Coleta de feedback dos pacientes
7. **Integração com Prontuário Eletrônico**: Acesso a histórico de pacientes

## Requisitos

- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- JavaScript habilitado
- Conexão à internet (para funcionalidades avançadas)

## Segurança e Privacidade

- Todos os dados são processados localmente no navegador
- Nenhuma informação é enviada para servidores externos
- Conformidade com normas de privacidade de dados de saúde
- Proteção de informações sensíveis de pacientes

## Manutenção e Atualizações

- Base de dados SISREG pode ser atualizada conforme necessário
- Interface da Flor pode ser personalizada para diferentes contextos
- Funcionalidades do Mano Assistant podem ser expandidas
- Novas integrações podem ser adicionadas conforme demanda

## Suporte e Contribuições

Este projeto é mantido pela equipe da USF Apipucos e está aberto para:
- Correções de bugs
- Melhorias de usabilidade
- Expansão de funcionalidades
- Traduções e localizações

## Licença

Este projeto é parte do sistema da USF Apipucos e deve ser utilizado exclusivamente para fins de atendimento à saúde pública.

---
Desenvolvido para a Unidade de Saúde da Família Apipucos - Recife, PE
Sistema integrado de atendimento e automação