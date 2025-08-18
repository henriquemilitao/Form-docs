<div align="center">

<img alt="Cabeçalho UFMS" src="/.assets/cabecalho_docs.png" />

## Lean Inception Relâmpago

</div>

### 1. Introdução

Este documento registra a metodologia utilizada em workshops de _Inception Relâmpago_[^1] - uma sessão de poucas horas que gera a visão do produto, os objetivos do projeto, personas, e feature mapping. O tempo recomendado pelo autor é de entre três e quatro horas. A metodologia se baseia na [Lean Inception](https://www.caroli.org/lean-inception/).

Algumas atividades foram adaptadas utilizando artefatos do Lean Inception padrão retirados [deste template](https://miro.com/miroverse/lean-inception-workshop/).

[^1]: Descrição do autor da Lean Inception Relâmpago: https://www.caroli.org/inception-relampago-template-de-agenda-e-documentos-colaborativos/

### 2. Glossário de termos

##### Visão

O entendimento da necessidade do produto guiará as atividades da inception. Os conceitos apresentados inicialmente são apenas uma visão, e a ideia será refinada durante a inception.

##### Objetivos

Cada membro da equipe deve compartilhar o que entende sobre os objetivos do projeto, e isto deve ser discutido para que o time alcance um consenso sobre o que é realmente importante.

##### Personas

Para efetivamente identificar as funcionalidades de um sistema, consideramos importante ter em mente os usuários e seus objetivos. A maneira que normalmente utilizamos para representar estes usuários é através de personas.

Uma persona representa um usuário do sistema, descrevendo não só o seu papel, mas também suas necessidades específicas. Isto cria uma representação realística de usuários, auxiliando o time a descrever funcionalidades do ponto de vista de quem interagirá com o produto final.

##### Features

Feature é um agrupamento de funcionalidades afins. Tal agrupamento nos ajuda com a compreensão sobre o requisito como um todo, bem como das suas partes menores e complementares. O entendimento de feature vai variar de time para time. O importante é que tal agrupamento faça sentido para aquela equipe.

##### Feature Mapping

A partir de um conjunto de features precisamos elaborar um plano de execução. Para isto, adicionamos dados de capacidade da equipe, sequenciamento lógico, prioridade e tempo. O feature mapping é uma representação visual deste plano.

### 3. Agenda

|   Data/Hora    | Duração prevista | Atividade                                    |
| :------------: | :--------------: | -------------------------------------------- |
| 11/08/25 16h30 |      5 min       | Construindo o burn-up da Inception Relâmpago |
|                |      15 min      | Visão do produto                             |
|                |      10 min      | Esclarecendo Objetivos                       |
|                |      10 min      | Identificando Personas                       |
|                |      15 min      | Descobrindo as Features                      |
|                |                  |                                              |
| COLOCAR DATA E HORA |      30 min      | Revisão técnica das Features                 |
|                |      20 min      | Criação do Feature Mapping                   |

### 4. Visão do produto

|                   |                                            |
| :---------------: | ------------------------------------------ |
|       Para        | `Pesquisadores da área de saúde`                          |
|       Cujo        | `O problema está relacionado ao calculo dos custos da captação, processamento preservação e distribuição de córneas para transplante`     |
|         O         | `TRANSCORNEA CUSTOS`                        |
|       É um        | `Software web`                   |
|        Que        | `Calcula os custos de manutenção de córnea e registra informações sobre os doadores.` |
| Diferentemente da | `N/A`            |
|  O nosso produto  | `N/A`                        |

#### 4.2. É/Não é, Faz/Não faz

| É                  | Não é                  |
| ------------------ | ---------------------- |
| `Calculadora de custos para córneas` | ` Tomador de decisões` |
| `Banco de dados sobre doadores e córneas` | ` ... ` |

| Faz               | Não faz               |
| ----------------- | --------------------- |
| `Calcula custos de armazenamento/processamento de cada córnea cadastrada ` | `Armazena e gerencia dados individuais de cada córnea` |
| ` Armazena e gerencia dados individuais de cada córnea ` | `...` |
| ` Armazena e gerencia dados individuais de cada doador ` | `...` |

### 5. Objetivos

| Objetivo maior       | Objetivo       | Descrição |
| -------------------- | -------------- | --------- |
| `Auxiliar na tomada de decisão de custos` | `Armazenar dados de uma córnea` |           |
|                      | `Calcular e retomar o valor de custo` |           |
|                      | `Proporcionar rastreabilidade para cada doador` |           |
| `Padronização dos dados`|  |           |
| `Gerar relatórios para tomada de decisão`| `Visualização facilitada dos dados` |           |



### 6. Personas (A definir)

| Persona             | Perfil               | Comportamento           | Necessidades                |
| ------------------- | -------------------- | ----------------------- | --------------------------- |
| `Gepeto` | `Enfermeiro` | `Cadastra doador, preenche todos os formulários (menos avaliação 2), visualiza dados de todos os processos` | ` Estar cadastrado` |
| `Neymar` | `Médico` | `Cadastra doador, preenche todos os formulários, visualiza dados de todos os processos` | ` Estar cadastrado` |
| `Lula` | `Administrador` | `Cadastra usuários, cadastra doador, preenche todos os formulários, visualiza dados de todos os processos` | `...` |

### 7. Features (A definir)

> ##### Instrução:
>
> 1. Listar os objetivos como títulos das colunas
> 2. Listar as personas como títulos das linhas
> 3. Fazer a seguinte pergunta: o que a persona X precisa no sistema para alcançar o objetivo Y?
> 4. Repetir o passo 3, e reorganizar as features listadas

| Persona       | `Armazenar dados de uma córnea` | `Calcular e retomar o valor de custo` | `Proporcionar rastreabilidade para cada doador` | `Visualização de dados`|
| ------------- | -------------- | -------------- | -------------- |----------------|
| `Gepeto` |     -           |          -      | Registra dados do doador (Triagem demográfica, Triagem física e Dados de Enucleação)             | 
| `Neymar` |                |                |                | |
| `Lula` |                |                |                | |

> _Obs: apesar da atividade começar com objetivos e personas, a lista de features geradas não necessariamente faz um mapeamento entre objetivos e personas. Na minha experiencia, o formato tabular ajuda com o brainstorming, mas não vale a pena mantê-lo._ [^2]

[^2]: _"template de inception relampago - features"_: https://docs.google.com/drawings/d/1A3vENXXopKEs6GWvA7FslOLVy2kojpSbeO1Dcq00q0A/edit




[^3]: Template Lean Inception Workshop | miro.com: https://miro.com/miroverse/lean-inception-workshop/

| Onda |                                                                          |                                                                          |                                                                          |
| :--: | :----------------------------------------------------------------------: | :----------------------------------------------------------------------: | :----------------------------------------------------------------------: |
|  1   | `[feature 1]` (3:construction_worker:/2:dollar:/3:heart:/:green_circle:) | `[feature 2]` (3:construction_worker:/2:dollar:/3:heart:/:green_circle:) | `[feature 3]` (3:construction_worker:/2:dollar:/3:heart:/:green_circle:) |
|  2   |                                 `<MVP>`                                  | `[feature 4]` (3:construction_worker:/2:dollar:/3:heart:/:green_circle:) |                                `<v1.0.0>`                                |
|  3   |                                                                          |                                                                          |                                                                          |
|  4   |                                                                          |                                                                          |                                                                          |

### 9. Referências úteis

- [FunRestrospectives](https://www.funretrospectives.com/)


| Data       | Versão | Descrição                                         | Autor        |
|------------|--------|---------------------------------------------------|--------------|
| 11/08/2025 | 1.0    | Definição da Agenda, Visão do Produto e Objetivos.                             | Lívia Rosa, Cauê Moraes, Matheus Nantes, Sidney Kenzo, Henrique Militão e Gabriel Benito.|
| 18/08/2025 | 1.1    | Novo entendimento sobre o software: funcionalidades e utilidade. | @Todos |
| dd/mm/aaaa | x.x    | [Descrição da versão]                             | [Autor(es)]  |
| dd/mm/aaaa | x.x    | [Descrição da versão]                             | [Autor(es)]  |
| dd/mm/aaaa | x.x    | [Descrição da versão]                             | [Autor(es)]  |
