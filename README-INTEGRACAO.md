# Integração Flor - SISREG

Este projeto demonstra a integração entre a **Flor - Recepcionista Virtual** e o sistema **SISREG - Procedimentos**.

## Visão Geral

A integração permite que a Flor, a recepcionista virtual da USF Apipucos, acesse e utilize a base de dados completa de procedimentos do SISREG para auxiliar os pacientes com informações precisas e rápidas.

## Arquivos Criados

1. **integracao-flor-sisreg.html** - Interface de demonstração da integração
2. **demostracao-integracao.js** - Script com funções de demonstração
3. **README-INTEGRACAO.md** - Este arquivo de documentação

## Funcionalidades da Integração

### Busca de Procedimentos
- Pesquisa por nome do procedimento
- Pesquisa por código SISREG
- Pesquisa por número na lista

### Respostas da Flor
- Número exato do procedimento na lista SISREG
- Nome completo do procedimento
- Código SISREG quando relevante
- Lista de procedimentos relacionados para buscas amplas

## Como Usar

### Interface Web (integracao-flor-sisreg.html)

1. Abra o arquivo `integracao-flor-sisreg.html` em qualquer navegador web
2. Utilize o campo de chat da Flor para perguntar sobre procedimentos:
   - Ex: "Qual é o número da colonoscopia?"
   - Ex: "Procuro informações sobre vacina"
3. Utilize o campo de busca do SISREG para pesquisas diretas:
   - Digite o nome ou código do procedimento
   - Clique em "Buscar" ou pressione Enter

### Demonstração Técnica (demostracao-integracao.js)

1. Execute o script em um ambiente Node.js:
   ```bash
   node demostracao-integracao.js
   ```

2. Ou importe as funções em outro script:
   ```javascript
   const { florConsultaSISREG } = require('./demostracao-integracao.js');
   const resposta = florConsultaSISREG("colonoscopia");
   ```

## Base de Dados

A integração utiliza a base de dados completa com os 98 procedimentos SISREG, incluindo:
- Número do procedimento na lista (1-98)
- Código SISREG oficial
- Nome completo do procedimento

## Benefícios da Integração

1. **Atendimento mais eficiente** - Respostas imediatas sobre procedimentos
2. **Redução de erros** - Informações padronizadas e precisas
3. **Melhor experiência do paciente** - Informações claras e acessíveis
4. **Integração无缝** - A Flor mantém sua personalidade acolhedora enquanto acessa dados técnicos

## Como Funciona Técnicamente

1. A Flor recebe uma pergunta do usuário sobre procedimentos SISREG
2. O sistema extrai o termo de busca da pergunta
3. Realiza uma pesquisa na base de dados de procedimentos
4. Formata uma resposta amigável e informativa
5. Apresenta a resposta ao usuário mantendo a linguagem acolhedora da Flor

## Exemplos de Interações

```
Usuário: "Qual é o número da colonoscopia?"
Flor: "O procedimento "COLONOSCOPIA" tem o número 6 na lista SISREG."

Usuário: "Procuro informações sobre exames de sangue"
Flor: "Encontrei 3 procedimentos relacionados:
       4. COLETA DE MATERIAL P/ EXAME LABORATORIAL
       5. COLETA DE MATERIAL P/ EXAME LABORATORIAL - PRE-NATAL
       89. GRUPO PATOLOGIA CLINICA (EXAMES DE LABORATORIO)"

Usuário: "Qual é o código do procedimento 26?"
Flor: "O procedimento "DENSITOMETRIA" tem o código 0204060028."
```

## Possibilidades de Expansão

1. **Integração com o cronograma** - Conectar com os horários de atendimento
2. **Sistema de agendamento** - Permitir agendamento direto através da Flor
3. **Multilíngue** - Suporte a outros idiomas
4. **Interface de voz** - Expansão das capacidades de reconhecimento de voz
5. **Sistema de feedback** - Coleta de feedback dos pacientes sobre a assistência

## Requisitos

- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- JavaScript habilitado
- Conexão à internet (para funcionalidades avançadas)

## Licença

Este projeto é parte do sistema da USF Apipucos e deve ser utilizado exclusivamente para fins de atendimento à saúde pública.

---
Desenvolvido para a Unidade de Saúde da Família Apipucos - Recife, PE