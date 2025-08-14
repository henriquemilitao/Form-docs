<div align="center">

<img alt="Cabeçalho UFMS" src="/.assets/cabecalho_docs.png" />

## [DCR-03] Arquitetura de Contêineres e Banco de Dados

</div>

Neste documento:

1.  [Contexto](#contexto)
2.  [Opções](#opções)
3.  [Decisão](#decisão)
4.  [Consequências](#consequências)
5.  [Referências](#referências)
6.  [Revisões](#revisões)

### Contexto

O projeto precisa de uma infraestrutura que garanta a consistência do ambiente de desenvolvimento, teste e produção. A portabilidade e a escalabilidade da aplicação são cruciais para o sucesso a longo prazo. A escolha de uma arquitetura de contêineres e de um banco de dados adequado é a base para atender a esses requisitos.

### Opções

* **Contêineres:**
    * **Máquina Virtual (VM):** Uma abordagem mais tradicional, onde cada aplicação roda em uma VM separada.
    * **Contêineres (Docker):** Uma abordagem mais leve e moderna, onde a aplicação e suas dependências são empacotadas em um contêiner Docker.
* **Banco de Dados:**
    * **PostgreSQL:** Banco de dados relacional robusto, com suporte a JSON e alta integridade de dados.
    * **MongoDB:** Banco de dados NoSQL, flexível para dados não estruturados.
    * **MySQL:** Banco de dados relacional popular e com bom desempenho.

### Decisão

A equipe decidiu utilizar o **Docker** para a contêinerização, com um contêiner separado para o frontend, backend e banco de dados. O banco de dados escolhido é o **PostgreSQL**.

Essa decisão foi tomada para garantir a **portabilidade** e a **consistência** do ambiente em todas as etapas de desenvolvimento. A separação em contêineres independentes (front, back, banco) permite que cada serviço seja escalado de forma isolada, atendendo aos requisitos de um sistema com 100 entidades e um fluxo de dados síncrono. O PostgreSQL foi escolhido por sua robustez, integridade de dados e vasta comunidade de suporte.

**Data:** 14/08/2025

### Consequências

#### Benefícios

* **Portabilidade:** O Docker garante que a aplicação funcionará em qualquer ambiente, eliminando problemas de configuração.
* **Escalabilidade:** A arquitetura de micro-serviços com contêineres separados permite a escalabilidade de cada parte da aplicação de forma independente.
* **Consistência:** O uso de PostgreSQL garante a integridade e a confiabilidade dos dados, o que é crucial para as transações do sistema.

#### Malefícios

* **Complexidade:** A configuração inicial da infraestrutura com Docker e Kubernetes (no futuro) pode ser mais complexa, mas é um investimento no longo prazo.

#### Riscos

* **Segurança:** A má configuração dos contêineres pode expor dados sensíveis, mas este risco será mitigado com a adoção de boas práticas de segurança, como o uso de chaves e variáveis de ambiente secretas.

### Referências

* [Docker Documentation](https://docs.docker.com/)
* [PostgreSQL Documentation](https://www.postgresql.org/docs/)
* [The Twelve-Factor App](https://12factor.net/): Metodologia para construção de aplicações como serviço.

### Revisões

| Versão | Data | Descrição | Responsável |
| :---- | :---- | :---- | :---- |
| 1.0 | 14/08/2025 | Versão inicial | - Matheus Nantes |
