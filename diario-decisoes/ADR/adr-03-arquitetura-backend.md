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
6.  [Versões](#versões)
7.  [Revisões](#revisões)

### Contexto

A arquitetura do backend deve ser projetada para receber chamadas do frontend e devolver as informações requisitadas. Dessa forma, a decisão arquitetural deve priorizar a separação de funções e responsabilidades. No contexto de implantação, o sistema backend é responsável por definir e estruturar as regras de negócio, bem como o registro e o acesso aos dados, retornando informações relevantes ao sistema frontend.

### Opções

* **Arquitetura Monolítica de Serviços:** Toda a lógica de negócio, controle de requisições e acesso a dados está centralizada em um único projeto ou serviço.
    * Prós: Simples de implementar, mais rápido para iniciar projetos pequenos e facilita o deploy inicial.
    * Contras: Dificulta a escalabilidade, pode gerar forte acoplamento entre módulos e torna a manutenção complexa conforme o sistema cresce.
* **Arquitetura Controller-Service-Repository (CSR):** Arquitetura Controller–Service–Repository (CSR): O código é organizado em três camadas principais: Controllers para receber e expor requisições, Services para centralizar a lógica de negócio e Repositories para lidar com o acesso e persistência dos dados.
    * Prós: Facilita a separação de responsabilidades, melhora a legibilidade e manutenção do código e permite maior escalabilidade.
    * Contras: Requer mais estrutura inicial, pode adicionar sobrecarga em projetos muito simples e exige disciplina na separação das camadas.

### Decisão

Foi decidido que adotaremos a arquitura Controller–Service–Repository, o padrão CSR organiza o código em três camadas bem definidas:

Controller: responsável por expor a funcionalidade da aplicação através de endpoints e receber as requisições dos consumidores;

Service: concentra as regras de negócio, garantindo que a lógica da aplicação fique desacoplada da interface e da persistência de dados;

Repository: encapsula o acesso ao banco de dados, cuidando das operações de busca, inserção e atualização.

A escolha por esse padrão foi motivada pelo alto número de funcionalidades e entidades do sistema, o que exige uma estrutura clara e bem organizada. Com ele, cada entidade mantém seus próprios endpoints, serviços e repositórios de forma independente, reduzindo o acoplamento e facilitando a manutenção. Além disso, a separação das responsabilidades traz benefícios como testabilidade, escalabilidade e reutilização de código, fatores importantes para garantir a qualidade da aplicação.

**Data:** 01/10/2025

### Consequências

#### Benefícios

* **Escalabilidade e Manutenção:** A divisão em Controller, Service e Repository torna a aplicação mais modular. Isso permite evoluir regras de negócio ou trocar a camada de persistência sem impacto direto na comunicação com o frontend.

* **Clareza de Responsabilidades:** Cada camada possui um papel bem definido: o Controller lida com as requisições e respostas, o Service concentra a lógica de negócio e o Repository gerencia o acesso ao banco de dados. Essa separação favorece um código mais compreensível, reutilizável e de fácil manutenção.

#### Malefícios

* **Complexidade:** A estrutura em três camadas pode parecer excessiva, já que aumenta a quantidade de arquivos e exige que cada entidade tenha sua própria implementação de cada camada.

#### Riscos

* **Sobrecarga de Camadas:** Caso mal aplicado, pode ocorrer duplicidade de lógica entre Service e Repository, ou acúmulo de responsabilidades no Controller. Esse risco será reduzido e controlado pela adoção de boas práticas, acordos entre os desenvolvedores e revisões de código.

### Referências

* [Controller-Service-Repository](https://tom-collings.medium.com/controller-service-repository-16e29a4684e5)

### Versões

| Versão | Data | Descrição | Responsável |
| :---- | :---- | :---- | :---- |
| 1.0 | 25/08/2025 | Proposta de arquitetura de backend | Matheus Nantes |
| 1.1 | 27/08/2025 | Revisão e reescrita geral do arquivo | Sidney Kenzo |
| 1.2 | 01/10/2025 | Alteração total sobre os padrões arquiteturais | Sidney Kenzo |

### Revisões

| Data |  Responsável |
| :---- | :---- |
| 21/10/2025 | Cauê Moraes |  