<div align="center">

<img alt="Cabeçalho UFMS" src="/.assets/cabecalho_docs.png" />

## [DCR-02] Ferramenta de Gerência de Tarefas

</div>

Neste documento:

1.  [Contexto](#contexto)
2.  [Opções](#opções)
3.  [Decisão](#decisão)
4.  [Consequências](#consequências)
5.  [Referências](#referências)
6.  [Versões](#versões)
7.  [Revisões](#revisões)

### Contexto

Para garantir a eficiência no gerenciamento do backlog e das tarefas do projeto,
é essencial contar com uma ferramenta que centralize o acompanhamento das
atividades. O uso de ferramentas desconectadas pode resultar em falhas de
visibilidade, ineficiência na priorização e dificuldades na rastreabilidade das
ações, comprometendo o progresso e a colaboração entre os membros da equipe. A
busca por uma ferramenta que centralize esses elementos e promova uma
experiência mais fluida é um passo crucial para o sucesso do projeto.

### Opções

Foram consideradas as seguintes opções para a ferramenta de gerenciamento
de tarefas:

- **Jira**:
  - Ferramenta robusta com ampla gama de funcionalidades.
  - Integração possível, mas não tão simples quanto a do Github.
  - Curva de aprendizado mais acentuada.
  - Necessidade de manter Github + Jira para uma solução completa.
- **Trello**:
  - Interface simples e fácil de usar.
  - Visualização intuitiva de tarefas.
  - Falta de integração robusta com o Github, o que prejudica a
    rastreabilidade.
- **Notion**:
  - Interface intuitiva, robusta e com diversar funcionalidades.
  - Visualização e acompanhamentos de tarefas.
  - Falta de integração com o github
  - Problema com falta de padronização em relação ao Núcleo de Engenharia de Software.
- **Github Projects**:
  - Integração nativa e direta com repositórios de código do Github.
  - Funcionalidades como kanban, backlog e rastreabilidade de tarefas.
  - Curva de aprendizado moderada.
  - Centraliza todos os fluxos de trabalho necessários em um único
    ambiente.

### Decisão

A equipe decidiu utilizar o **Github Projects** como ferramenta de gerenciamento  
de tarefas.

Essa escolha foi motivada pela integração nativa com o repositório de código,  
facilitando a colaboração e a rastreabilidade das tarefas. A simplicidade de uso  
e a centralização das funcionalidades em um único ambiente também foram fatores  
decisivos para a equipe.

**Data:** 12/08/2025

### Consequências

#### Benefícios

- **Integração Direta**:
  - A ferramenta centraliza código, tarefas e documentos em um único local.
  - Melhora a rastreabilidade e a colaboração entre a equipe.

- **Visibilidade e Planejamento**:
  - Visualização de backlog e roadmap melhora o planejamento e a
    priorização de tarefas.
  - Acompanhamento do progresso do projeto de forma eficiente.

- **Simplicidade**:

  - A interface intuitiva facilita a adaptação da equipe.
  - Redução da sobrecarga causada pela utilização de várias ferramentas.

- **Eficiência**:
  - A integração entre PRs e tarefas melhora a automação e os fluxos de
    trabalho.

#### Malefícios

- **Adaptação Inicial**:
  - Exigirá algum tempo para a adaptação da equipe, especialmente para
    membros não familiarizados com a ferramenta.
  - Necessidade de treinamento e configuração inicial do ambiente de
    trabalho.

#### Riscos

- **Dificuldades de Adoção**:
  - Pode gerar resistências ou atrasos se não houver um suporte adequado.
  - O risco pode ser mitigado com treinamento/uso contínuo e suporte para os membros
    da equipe.

### Referências

- [Documentação oficial do Github Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects)

### Versões

| Versão | Data     | Descrição      | Responsável |
| ------ | -------- | -------------- | ----------- |
| 1.0    | 12/08/25 | Versão inicial | Gabriel-Benito  |

### Revisões

| Data |  Responsável |
| :---- | :---- |
| 21/10/2025 | Cauê Moraes |  