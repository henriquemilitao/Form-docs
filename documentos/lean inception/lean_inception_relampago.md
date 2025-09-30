<div align="center">

<img alt="Cabeçalho UFMS" src="../../.assets/cabecalho_docs.png" />

## Lean Inception Relâmpago

</div>

### 1. Introdução

Este documento registra a metodologia utilizada em workshops de _Inception Relâmpago_[^1] - uma sessão de poucas horas que gera a visão do produto, os objetivos do projeto, personas, e feature mapping. O tempo recomendado pelo autor é de entre três e quatro horas. A metodologia se baseia na [Lean Inception](https://www.caroli.org/lean-inception/).

Algumas atividades foram adaptadas utilizando artefatos do Lean Inception padrão retirados [deste template](https://miro.com/miroverse/lean-inception-workshop/).

 Descrição do autor da Lean Inception Relâmpago: https://www.caroli.org/inception-relampago-template-de-agenda-e-documentos-colaborativos/

### 2. Glossário de termos

|   Termo    | Definição |
| :---------: | -------------- |
| Visão | O entendimento da necessidade do produto guiará as atividades da inception. Os conceitos apresentados inicialmente são apenas uma visão, e a ideia será refinada durante a inception. |
| Personas | Para efetivamente identificar as funcionalidades de um sistema, consideramos importante ter em mente os usuários e seus objetivos. A maneira que normalmente utilizamos para representar estes usuários é através de personas. Uma persona representa um usuário do sistema, descrevendo não só o seu papel, mas também suas necessidades específicas. Isto cria uma representação realística de usuários, auxiliando o time a descrever funcionalidades do ponto de vista de quem interagirá com o produto final. |
| Córnea | A córnea é uma estrutura transparente localizada na parte anterior do globo ocular, ou seja, na frente do olho. Trata-se de um tecido fino, delicado e transparente que nos permite ou não enxergar com nitidez. |
| Bancos de Tecido Ocular Humano (BTOH) | Instituições responsáveis pela captação, processamento, preservação e distribuição de córneas para transplante. |
| Etapas do processo de doação de córneas | Captação, processamento (avaliação microscópica da córnea, a realização de testes microbiológicos), preservação e distribuição para transplante. |
| Custo do processo de doação de córneas | Somatório de valores (custos relacionados ao tempo de armazenamento, custos de equipamentos e insumos, custos relacionado aos profissionais atuantes) que indica o custo total para cada córnea cadastrada no sistema. |
| Exame sorológico | Exame laboratorial que detecta a presença de anticorpos no sangue, indicando se uma pessoa já foi exposta a um determinado agente infeccioso, como vírus ou bactérias. |
| Prontuário eletrônico | Versão digital do tradicional prontuário médico em papel, que armazena informações de saúde de um paciente de forma eletrônica. |
| Triagem física do doador | Processo de avaliação da condição física, incluindo condições oculares (hematoma, trauma) e sistêmicas (infecções, tatuagens, edemas, etc.). |
| Triagem sociodemográfica do doador | Processo de coleta e análise de dados sobre as características sociais e demográficas do doador, como: código de rastreio, data e hora do óbito, raça/cor, data de nascimento , sexo, causa e fisiologia da morte, e local do óbito. |
| Enucleação | Procedimento cirúrgico que envolve a remoção do globo ocular inteiro, incluindo seu conteúdo. |
| Lâmpada de fenda | Instrumento utilizado para avaliação do meio ocular. |



### 3. Agenda

|   Data/Hora    | Duração prevista | Atividade                                    |
| :------------: | :--------------: | -------------------------------------------- |
| 11/08/25 16h30 |      5 min       | Construindo o burn-up da Inception Relâmpago |
|                |      15 min      | Visão do produto                             |
|                |      10 min      | Esclarecendo Objetivos                       |
|                |      10 min      | Identificando Personas                       |
|                |      15 min      | Descobrindo as Features                      |
|                |                  |                                              |
| 18/08/25 17h00 |      30 min      | Revisão técnica das Features                 |
|                |      20 min      | Criação do Feature Mapping                   |

### 4. Visão do produto

|                   |                                            |
| :---------------: | ------------------------------------------ |
|       Para        | `Profissionais do Bancos de Tecido Ocular Humano (enfermeiros, médicos e técnicos) e pesquisadores da área de saúde`                          |
|       Cujo        | `O problema está relacionado à necessidade de registrar de forma estruturada todas as etapas do processo de doação de córneas e calcular seus custos.` |
|         O         | `TRANSCORNEA CUSTOS`                        |
|       É um        | `Software web responsivo`                   |
|        Que        | `Rastreia e gerencia o processo de doação de córneas, desde a captação até a liberação para transplante, e calcula os custos de manutenção.` |
| Diferentemente da | `Sistemas de registros manuais em papel ou planilhas descentralizadas` |
|  O nosso produto  | `Oferece um banco de dados centralizado, com formulários padronizados para cada etapa, garantindo a rastreabilidade completa e a integridade dos dados para fins de gestão, cálculo dos custos envolvidos e pesquisa.` |

#### 4.2. É/Não é, Faz/Não faz

| É                  | Não é                  |
| ------------------ | ---------------------- |
| `Uma ferramenta de registro e rastreabilidade de doações de córnea` | `Um sistema de gestão de filas de transplante` |
| `Uma ferramenta para calcular os custos envolvidos em todo o processo de doação de córneas` | `Um prontuário eletrônico do doador ou receptor` |
| `Um banco de dados para pesquisa sobre doadores e córneas` | `Um tomador de decisões clínicas automatizado` |

| Faz               | Não faz               |
| ----------------- | --------------------- |
| `Registra todas as etapas do processo, desde o cadastro do doador até a liberação do tecido para transplante` | `Gerencia a logística de transporte da equipe ou do tecido` |
| `Armazena e gerencia dados sociodemográficos e clínicos de cada doador` | `Realiza a análise sorológica dos exames` |
| `Permite a avaliação e classificação dos globos oculares e córneas em múltiplos estágios` | `Agenda cirurgias de transplante` |
| `Calcula custos de armazenamento/processamento de cada córnea cadastrada` | `Controla o estoque de insumos do Bancos de Tecido Ocular Humano` |

### 5. Objetivos

| Objetivo maior       | Objetivo       | Descrição |
| -------------------- | -------------- | --------- |
| `Registro de doador` | `Registrar triagem sociodemográfica do doador` | Capturar informações obrigatórias como: código de rastreio, data e hora do óbito, raça/cor, data de nascimento (com cálculo automático de idade), sexo, causa e fisiologia da morte, e local do óbito. |
|                      | `Registrar Triagem física do doador` | Registrar de forma não obrigatória a avaliação física do doador, incluindo condições oculares (hematoma, trauma) e sistêmicas (infecções, tatuagens, edemas, etc.). |
|                      | `Registrar Dados de enucleação.` | Documentar a equipe que realizou a entrevista (OPO, CIHDOT, Banco de Olhos), data, hora e local da enucleação, se a retirada foi unilateral ou bilateral, e o local da coleta de sangue. Inclui o rastreio obrigatório das temperaturas da caixa térmica na saída, no local e no retorno ao banco. |
| `Recepção em banco de olhos`| `Recepção e conferencia` | Executar a conferência obrigatória dos rótulos, da integridade do frasco e registrar a data e hora de chegada do globo ocular no banco. |
|                      | `Avaliação de globo ocular` | Registrar a avaliação obrigatória do globo ocular em lâmpada de fenda, classificando 13 critérios em uma escala de 0 a 4 para determinar o desfecho: "REALIZAR PROCESSAMENTO" ou "DESCARTAR GLOBO". Esta etapa é realizada separadamente para o olho direito e esquerdo. |
|                      | `Processamento e acondicionamento`| Registrar a data e hora do processamento, o profissional responsável (enfermeiro, técnico, médico), e o meio de armazenamento utilizado (ex: OPTISOL-GS). A contagem de 14 dias de validade da córnea inicia-se a partir do acondicionamento. |
| `Avaliação de córnea`| `Primeira avaliação da córnea` | Registrar a primeira avaliação morfológica da córnea preservada, classificando múltiplos parâmetros (ex: defeito epitelial, edema estromal) em uma escala de 0 a 4. O resultado pode ser "REALIZAR REAVALIAÇÃO", "UTILIZAR EM TREINAMENTO" ou "DESCARTAR". |
|                      | `Segunda avaliação da córnea`  | Registrar a segunda avaliação, realizada exclusivamente por oftalmologistas. O tecido é classificado como excelente, bom, regular, ruim ou inaceitável, e o resultado final é definido como óptico, tectônico, treinamento ou descarte. O motivo do descarte deve ser justificado. |
|                      | `Liberação de tecido`          | Registrar a data e hora da liberação, o nome do profissional liberador e o tipo de córnea liberada (óptica ou tectônica). |
|`Transplantação´      | `Registro de agendamento` | Registrar a data e hora do agendamento do transplante e o local que recebeu a córnea. Permitir a inclusão de anexos, como e-mails de comprovação. |
|                      | `Terceira avaliação de cornea`| Registrar uma nova avaliação, caso o tecido retorne ao banco sem ter sido utilizado. O formulário deve ser semelhante ao da segunda avaliação para registrar a reanálise do tecido. |

### 6. Personas 

As personas identificadas são validadas pelo documento de processos. O enfermeiro e o médico são agentes diretos em múltiplas etapas. O administrador, embora não citado, é uma necessidade funcional para a gestão do sistema.

| Persona             | Perfil               | Comportamento           | Necessidades                |
| ------------------- | -------------------- | ----------------------- | --------------------------- |
| `André` | `Profissional de Enfermagem / Técnico` | Responsável pela maior parte do processo operacional. Realiza a captação, preenche os formulários de triagem e enucleação. Recebe o globo no banco de olhos, realiza a avaliação inicial do globo e o processamento da córnea. Pode realizar a primeira avaliação da córnea preservada. | `Interface clara e rápida para preenchimento de formulários em sequência.`, `Avisos sobre prazos críticos (ex: 6h ou 12h para enucleação).`, `Facilidade para registrar temperaturas e receber alertas se fora da faixa de 2°C a 8°C.`, `Visualizar o histórico completo de um doador/córnea.` |
| `Dr. Ricardo` | `Médico Oftalmologista` | Atua como especialista na avaliação do tecido. Realiza a avaliação do globo ocular em lâmpada de fenda, a primeira e, obrigatoriamente, a segunda avaliação da córnea. É responsável pela classificação final que libera o tecido para transplante. | `Interface visual detalhada para inserir as classificações da córnea (escala 0-4) para cada critério.`, `Acesso rápido aos dados do doador e das avaliações anteriores para tomar a decisão final.`, `Campos claros para definir o resultado (óptico, tectônico, descarte) e justificar descartes.` |
| `Sofia` | `Administradora do Sistema / Pesquisadora` | Gerencia o sistema, cadastra usuários (médicos, enfermeiros) e garante a qualidade dos dados. Tem visão completa de todos os registros para fins de gestão e pesquisa. | `Painel para gerenciar usuários e permissões.`, `Ferramentas para exportar dados anonimizados para pesquisa.`, `Capacidade de visualizar logs de auditoria para rastrear quem registrou cada informação.`, `Gerenciar as opções dos formulários (ex: adicionar novos meios de armazenamento).`|


### 7. Referências úteis

- [FunRetrospectives](https://www.funretrospectives.com/)

| Data       | Versão | Descrição                                         | Autor        |
|------------|--------|---------------------------------------------------|--------------|
| 11/08/2025 | 1.0    | Definição da Agenda, Visão do Produto e Objetivos.                             | Lívia Rosa, Cauê Moraes, Matheus Nantes, Sidney Kenzo, Henrique Militão e Gabriel Benito.|
| 18/08/2025 | 1.1    | Complementação dos objetivos, validação de personas e sugestão de features com base no documento de etapas do software. | Cauê Moraes de Almeida |
| 19/08/2025 | 1.2    | Adição do glossário de termos e correções pontuais sem adição de conteúdo                             | Gabriel Benito  |
