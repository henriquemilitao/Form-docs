<div align="center">

<img alt="Cabeçalho UFMS" src="/.assets/cabecalho_docs.png" />

## [DCR-01] Estratégia de Gerenciamento de Código e CI/CD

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

Para garantir a escalabilidade, manutenibilidade e colaboração eficiente no projeto, é fundamental estabelecer um padrão robusto para o gerenciamento de código e a automação de `Continuous Integration` e `Continuous Deployment` (CI/CD). A ausência de um fluxo de trabalho padronizado pode levar a um histórico de código inconsistente, falhas na integração e atrasos na entrega de novas funcionalidades.

### Opções

Foram consideradas as seguintes opções para a estratégia de gerenciamento:

* **Abordagem Ad-Hoc:** Sem um padrão definido, cada desenvolvedor gerencia seu fluxo de trabalho individualmente.
    * **Prós:** Flexibilidade inicial.
    * **Contras:** Alto risco de inconsistências no histórico do Git, dificuldade em rastrear bugs e problemas de colaboração.
* **Git Flow:** Um modelo de ramificação mais formal com branches dedicadas para `feature`, `develop`, `release` e `main`.
    * **Prós:** Ideal para projetos com lançamentos agendados e múltiplos ambientes.
    * **Contras:** Mais complexo e com maior sobrecarga de gerenciamento.
* **GitHub Flow:** Um modelo de ramificação mais leve, focado em `Pull Requests` de `feature` para `main`.
    * **Prós:** Simples, rápido e ideal para CI/CD contínuo.
    * **Contras:** Menor controle sobre lançamentos em comparação com o Git Flow.

### Decisão

A equipe decidiu adotar uma estratégia baseada no **GitHub Flow** para o gerenciamento de branches, complementada por **Commits Semânticos** e uma esteira de CI/CD automatizada com **GitHub Actions**.

Essa decisão foi motivada pela simplicidade e pela velocidade que o GitHub Flow proporciona, ideal para um projeto com ciclos de desenvolvimento ágeis. A utilização de Commits Semânticos, validados por ferramentas como o **Husky** e o **Commitizen**, garantirá um histórico de commits limpo e padronizado. A automação via GitHub Actions será a chave para garantir a aplicação dessas regras, além de automatizar testes e deploys.

**Data:** 14/08/2025

### Consequências

#### Benefícios

* **Padronização:** Adoção de um padrão de `branching` e de `commits` que facilita a colaboração e a leitura do histórico do projeto.
* **Automação:** A esteira de CI/CD garante que cada Pull Request seja testado e validado automaticamente antes do merge.
* **Centralização:** O uso de uma única plataforma (GitHub) para código, CI/CD e gestão de tarefas (Github Projects) simplifica o fluxo de trabalho.

#### Malefícios

* **Adaptação Inicial:** A equipe precisará de um curto período de adaptação para se familiarizar com os padrões de commit e de branching.

#### Riscos

* **Falha na Adoção:** O não cumprimento das regras por parte da equipe pode comprometer a consistência do histórico, mas este risco será mitigado com a integração de hooks como o Husky para forçar o padrão.

### Referências

* [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)
* [GitHub Flow](https://docs.github.com/en/get-started/quickstart/github-flow)
* [Husky Documentation](https://typicode.github.io/husky/)

### Versões

| Versão | Data | Descrição | Responsável |
| :---- | :---- | :---- | :---- |
| 1.0 | 14/08/2025 | Versão inicial | - Matheus Nantes |

### Revisões

| Data |  Responsável |
| :---- | :---- |
| 21/10/2025 | Cauê Moraes |  