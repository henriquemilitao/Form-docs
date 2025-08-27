<div align="center">

<img alt="Cabeçalho UFMS" src="/.assets/cabecalho_docs.png" />

## [ADR-04] Arquitetura do Frontend

</div>

Neste documento:

1.  [Contexto](#contexto)
2.  [Opções](#opções)
3.  [Decisão](#decisão)
4.  [Consequências](#consequências)
5.  [Referências](#referências)
6.  [Revisões](#revisões)

### Contexto

A arquitetura do frontend deve ser projetada para ser o **"View"** da nossa arquitetura de serviço (similar ao MVC), responsável por consumir a API do backend e apresentar os dados ao usuário. A escolha de uma arquitetura de componentes é crucial para garantir a modularidade, reusabilidade e manutenibilidade do código, que são essenciais para o desenvolvimento ágil.

### Opções

* **Arquitetura Monolítica de Componentes:** Cada componente React é uma entidade autônoma que gerencia seu próprio estado, lógica e apresentação.
    * **Prós:** Simples e rápido de implementar. Ideal para componentes pequenos e isolados.
    * **Contras:** Pode levar a uma duplicação de lógica e dificultar a reusabilidade de partes da interface, resultando em um código complexo e difícil de manter em componentes maiores.
* **Arquitetura de Contêiner/Apresentação (View/Presenter):** Componentes são divididos em duas categorias:
    * **Componentes de Contêiner (Presenter):** Lidam com a lógica de negócio (chamadas à API, manipulação de estado, etc.) e não contêm marcação (JSX) ou estilos.
    * **Componentes de Apresentação (View):** Recebem dados e callbacks via `props` e são responsáveis apenas por como as coisas se parecem. Não possuem lógica de negócio ou estado.
    * **Prós:** Aumenta a reusabilidade, facilita testes unitários (especialmente em componentes de apresentação) e organiza a complexidade em componentes complexos.
    * **Contras:** Adiciona uma camada de abstração e complexidade, o que pode ser um exagero para componentes simples.

### Decisão

A equipe decidiu adotar uma arquitetura de componentes **híbrida e pragmática**, com o padrão arquitetural **View/Presenter** como a abordagem preferencial para componentes **complexos**.

Essa decisão foi tomada para equilibrar a simplicidade de desenvolvimento com a necessidade de escalabilidade e manutenibilidade. A abordagem híbrida nos permite aplicar o padrão View/Presenter onde ele realmente agrega valor, como em componentes que interagem com a API ou que gerenciam estados complexos. Para componentes mais simples, como botões ou elementos puramente de UI, a arquitetura monolítica é mais eficiente e menos complexa.

O View/Presenter se alinha diretamente com o nosso backend NestJS (que atua como **"Model"** e **"Controller"**). O frontend se torna o nosso **"View"**, e a lógica de apresentação é encapsulada em componentes de apresentação, que recebem os dados do componente contêiner (o **"Presenter"**), que, por sua vez, obtém esses dados da API.

**Data:** 25/08/2025

### Consequências

#### Benefícios

* **Escalabilidade e Manutenção:** O padrão View/Presenter para componentes complexos facilita a divisão de responsabilidades, o que é crucial para a evolução do sistema.
* **Reutilização de Código:** A separação da lógica de apresentação da lógica de negócio permite que os componentes de apresentação sejam reutilizados em diferentes contextos.
* **Eficiência Pragmática:** A abordagem híbrida evita o **over-engineering** em componentes simples, mantendo o desenvolvimento rápido quando a complexidade não se justifica.

#### Malefícios

* **Consistência:** Sem um guia claro, pode haver inconsistência na adoção do padrão, com alguns desenvolvedores aplicando-o de forma diferente ou não aplicando-o onde seria útil. Isso será mitigado com a adoção de revisões de código e padrões de desenvolvimento da equipe.

#### Riscos

* **Complexidade Inicial:** A equipe deve ser treinada no padrão View/Presenter e nas convenções de quando utilizá-lo.

### Referências

* [React: Presentational and Container Components](https://medium.com/@dan_abramov/smart-and-dumb-components-d45e4e69b552)
* [Como Componentizar em React: Uma Abordagem Pragmática](https://dev.to/matheusnantes/como-componentizar-em-react-uma-abordagem-pragmatica-5f9p)
* [O padrão de design View/Presenter no frontend](https://pt.wikipedia.org/wiki/Padr%C3%A3o_View-Presenter)

### Revisões

| Versão | Data | Descrição | Responsável |
| :---- | :---- | :---- | :---- |
| 1.0 | 25/08/2025 | Proposta de arquitetura de frontend com React | Matheus Nantes |
