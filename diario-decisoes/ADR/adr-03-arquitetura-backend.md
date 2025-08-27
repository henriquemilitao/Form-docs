<div align="center">

<img alt="Cabeçalho UFMS" src="/.assets/cabecalho_docs.png" />

## [ADR-03] Arquitetura do Backend

</div>

Neste documento:

1.  [Contexto](#contexto)
2.  [Opções](#opções)
3.  [Decisão](#decisão)
4.  [Consequências](#consequências)
5.  [Referências](#referências)
6.  [Revisões](#revisões)

### Contexto

A arquitetura do backend deve ser projetada para receber chamadas do frontend e devolver as informações requisitadas. Dessa forma, a decisão arquitetural deve priorizar a separação de funções e responsabilidades. No contexto de implantação, o sistema backend é responsável por definir e estruturar as regras de negócio, bem como o registro e o acesso aos dados, retornando informações relevantes ao sistema frontend.

### Opções

* **Arquitetura Monolítica de Serviços:** Toda a lógica de negócio, controle de requisições e acesso a dados está centralizada em um único projeto ou serviço.
    * Prós: Simples de implementar, mais rápido para iniciar projetos pequenos e facilita o deploy inicial.
    * Contras: Dificulta a escalabilidade, pode gerar forte acoplamento entre módulos e torna a manutenção complexa conforme o sistema cresce.
* **Arquitetura MVC (Model–View–Controller)**: O backend é organizado em três camadas principais, que separam responsabilidades de forma clara.
    * Prós: Amplamente utilizado e bem documentado, facilita a organização do código, separação de responsabilidades e manutenção.
    * Contras: Projetos complexos tendem a exigir complementos para manter a clareza da arquitetura. Como também, a má estruturação dos arquivos pode piorar a legibilidade e manutenção do código.

### Decisão

A equipe optou pela adoção da arquitetura MVC (Model–View–Controller), com adaptações específicas ao contexto do sistema. Como a aplicação é dividida em dois subsistemas — frontend e backend —, a camada View não será implementada no backend, uma vez que sua função será desempenhada integralmente pelo frontend.

Essa decisão visa aumentar a independência entre os sistemas, favorecendo a escalabilidade futura, além de facilitar a utilização de frameworks e bibliotecas compatíveis com a stack de desenvolvimento escolhida.

No backend, a arquitetura é estruturada da seguinte forma:

Model: responsável pelo acesso e manipulação dos dados, incluindo persistência e regras relacionadas às entidades.

Controller: responsável por intermediar a comunicação com o frontend, processando requisições e retornando respostas por meio de APIs.

View: substituída pelo sistema frontend, que atua como camada de apresentação da aplicação.

Dessa forma, o padrão M(V)C mantém-se coerente com a divisão proposta entre frontend e backend, garantindo clareza na separação de responsabilidades e melhor organização do sistema.

**Data:** 25/08/2025

### Consequências

#### Benefícios

* **Escalabilidade e Manutenção:** A separação entre Model e Controller facilita a evolução do sistema, permitindo a ampliação de regras de negócio e a adaptação do acesso a dados sem impactar diretamente na comunicação com o frontend.

* **Clareza de Responsabilidades:** O Controller centraliza o fluxo de requisições e respostas, enquanto o Model foca no gerenciamento e persistência dos dados, promovendo um código mais organizado e de fácil manutenção.

#### Malefícios

* **Acoplamento Potencial:** Caso mal aplicado, pode haver excesso de lógica nos Controllers, resultando em código difícil de testar e manter. Esse risco será mitigado pela definição de convenções de desenvolvimento e revisões de código.

#### Riscos

* **Evolução Arquitetural:** A adoção inicial do MVC pode demandar ajustes futuros para arquiteturas mais sofisticadas (como Clean Architecture ou Hexagonal), caso o sistema cresça em complexidade.

### Referências

* [Model-View-Controller Pattern](https://martinfowler.com/eaaDev/uiArchs.html#ModelViewController)
* [MVC](https://pt.wikipedia.org/wiki/MVC)

### Revisões

| Versão | Data | Descrição | Responsável |
| :---- | :---- | :---- | :---- |
| 1.0 | 25/08/2025 | Proposta de arquitetura de backend | Matheus Nantes |
| 2.0 | 27/08/2025 | Revisão e reescrita geral do arquivo | Sidney Kenzo |
