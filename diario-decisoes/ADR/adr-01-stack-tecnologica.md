<div align="center">

<img alt="Cabeçalho UFMS" src="/.assets/cabecalho_docs.png" />

## [ADR-01] Stack Tecnológica: React/TSX e NestJS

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

O projeto requer uma plataforma web com manipulação de dados síncrona e um CRUD básico, com uma estrutura que permita crescimento e manutenibilidade. A escolha de uma stack tecnológica coerente e alinhada com os objetivos do projeto é fundamental para a agilidade no desenvolvimento e a qualidade do produto final.

### Opções

Diversas stacks foram consideradas, incluindo soluções como o **MERN** (MongoDB, Express, React, Node.js) e o **MEAN** (MongoDB, Express, Angular, Node.js). No entanto, o foco foi em uma stack que oferece alta performance e um ecossistema robusto para a criação de APIs e interfaces.

* **Frontend: React/JSX vs. React/TSX**
    * **React/JSX:** Flexível, com ampla adoção.
    * **React/TSX:** Adiciona tipagem estática, reduzindo bugs e melhorando a manutenibilidade em um sistema com 100 entidades e 40 atributos.
* **Backend: Express/Node.js vs. NestJS**
    * **Express:** Framework minimalista, muito flexível.
    * **NestJS:** Framework opinativo e modular, construído em TypeScript. Oferece uma estrutura de arquitetura sólida e injeção de dependência.

### Decisão

A equipe decidiu utilizar **React (com TSX)** para o frontend e **NestJS** para o backend.

Essa escolha foi motivada pela coerência técnica, pois ambos os frameworks são baseados em componentes e em TypeScript. A combinação oferece um ambiente de desenvolvimento produtivo, com tipagem de ponta a ponta e um ecossistema de ferramentas robusto.

* **React/TSX:** A componentização do React é ideal para a interface, e o TypeScript mitiga a complexidade e os erros em um projeto com grande volume de dados. Grandes empresas como **Uber**, **Netflix** e **Airbnb** usam React em larga escala.
* **NestJS:** Sua arquitetura modular (módulos, controladores, serviços) e injeção de dependência simplificam o desenvolvimento de um backend escalável. Empresas como **Adidas** utilizam NestJS em seus microsserviços.

**Conclusão:** A stack escolhida alinha a tecnologia aos requisitos do projeto, garantindo uma base sólida, manutenível e de alto desempenho para o produto final.

### Consequências

#### Benefícios

* **Consistência:** Adoção de TypeScript em ambos os lados do sistema, promovendo maior segurança e previsibilidade.
* **Produtividade:** A estrutura modular e a componentização permitem o reuso de código e aceleram o desenvolvimento.
* **Escalabilidade:** A arquitetura do NestJS e a vasta comunidade do React facilitam a escalabilidade futura.

#### Malefícios

* **Curva de Aprendizado:** Desenvolvedores não familiarizados com TypeScript ou com os padrões do NestJS podem precisar de um tempo inicial de adaptação.

#### Riscos

* **Over-Engineering:** O uso de uma stack robusta pode ser visto como excessivo para um CRUD básico, mas é uma decisão estratégica para garantir a escalabilidade futura.

### Referências

* [Material-UI (MUI) Documentation](https://mui.com/)
* [React Documentation](https://react.dev/)
* [NestJS Documentation](https://docs.nestjs.com/)
* [Estudo de Caso sobre a arquitetura da Netflix com Node.js e TypeScript](https://medium.com/netflix-techblog/netflix-server-side-javascript-and-the-future-of-node-js-in-the-enterprise-5a8220cfc38a)
* [Artigo sobre React na Uber](https://eng.uber.com/react-in-production/)

### Versões

| Versão | Data | Descrição | Responsável |
| :---- | :---- | :---- | :---- |
| 1.0 | 14/08/2025 | Versão inicial | - Matheus Nantes |
| 2.0 | 14/08/2025 | Revisão e alteração para ADR | -Cauê Moraes |

### Revisões

| Data |  Responsável |
| :---- | :---- |
| 21/10/2025 | Cauê Moraes |  