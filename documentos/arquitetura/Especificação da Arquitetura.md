<div align="center">

<img alt="Cabeçalho UFMS" src="/.assets/cabecalho_docs.png" />

## Especificação de Arquitetura de Software

</div>

### 1. Introdução

Este documento tem como objetivo descrever a arquitetura do Sistema TRANSCORNEA Custos, seguindo o modelo de visualização arquitetural de software C4[^1].

[^1]: Referência: BROWN, Simon. The C4 model for visualising software architecture – Context, Containers, Components, and Code. Disponível em https://c4model.com/

A equipe optou pelo uso do modelo C4 por sua abordagem clara, hierárquica e incremental na visualização da arquitetura de software. O modelo C4 permite que diferentes níveis de abstração sejam representados de forma estruturada, desde a visão mais ampla do sistema no seu contexto (nível de contexto), passando pelos containers que compõem a aplicação (nível de container), até os componentes internos (nível de componente) e o código-fonte (nível de código). Isso facilita o entendimento da estrutura do sistema por parte dos interessados e desenvolvedores. 


### 2. Escopo

Este documento auxilia os envolvidos no projeto a compreender os aspectos arquiteturais do sistema que são necessários para desenvolver uma solução que atenda as necessidades do proponente. Além de auxiliar equipes futuras no entendimento do projeto.

#### 2.1. Restrições do sistema

- Banco de Dados – PostgreSQL: O banco de dados utilizado será o PostgreSQL. A decisão foi baseada pela sua facilidade de desenvolvimento e implementação, também se destaca a rapidez das operações.

- Frontend – React (com TypeScript): O frontend será desenvolvido utilizando o React, por ser uma tecnologia que trabalha em componentes, esse framework nos possibilita criar interfaces intuitivas, ideal para os diferentes tipos de usuários. Essa escolha também permite maior compatibilidade entre as tecnologias já utilizadas, facilitando a manutenção do sistema.

- Backend – NestJS: O backend será desenvolvido com NestJS, por ser uma tecnologia de alta escalabilidade (ponto destacado pelos proponentes) e modularidade, enquanto ainda oferece suporte para a escolha do banco de dados.

- Padrão Arquitetural – 3-tiers (Frontend, Backend e Banco de dados): O padrão 3-tiers é uma decisão arquitetural desencadeada pela natureza corporativa do ambiente de execução e ser facilmente aplicável para uma aplicação web; para melhorar o acoplamento, foi decidido separar a arquitetura do front e do back, seguindo o padrão 3-tiers.

- Padrão Arquitetural – Single Page Application (Frontend): O Padrão SPA (Single Page Application) foi escolhido por ser um padrão altamente compatível com o framework React, combinando com a arquitetura 3-tiers nas camadas de apresentação e aplicação.

- Padrão Arquitetural - ViewContainer (Frontend): A separação de cada elementeo do frontend em 2 camadas, uma de requisição de dados e tratamento lógico e outra camada de renderização da interface se mostrou extremamente benéfica para a separação das responsabilidades do sistema e facilitar o processo de desenvolvimento e manutenção, tornando o código mais legível e modular.

- Padrão Arquitetural - Controller-Service-Repository (Backend): O padrão CSR (Controller-Service-Repository) consiste em separar o código em 3 categorias, expor a funcionalidade para os consumidores (Controller), regras de negócio (Service), armazenar e buscar dados do banco (Repository); a escolha desse padrão foi motivada pelo elevado número de funcionalidades e entidades. Dessa forma, cada entidade mantém seus próprios endpoints e regras de negócio de forma independente.

### 3. Representação arquitetural

O modelo C4 considera as estruturas estáticas de um sistema de software em termos de containers (aplicativos, armazenamentos de dados, microservices, etc.), componentes e código. Também considera as pessoas que usam os sistemas de software que construímos.

#### 3.1. Nível 1 – Diagrama de Contexto

<p align="center">
  <img alt="Diagrama de Contexto" src="../../diagramas/c4/contexto.jpg" width="800" />
</p>


#### 3.2. Nível 2 – Diagrama de Container

<p align="center">
  <img alt="Diagrama de Contexto" src="../../diagramas/c4/container.jpg" width="800" />
</p>

#### 3.3. Nível 3 – Diagrama de Componentes

### Diagrama back-end:

<p align="center">
  <img alt="Diagrama de Componentes" src="../../diagramas/c4/componente-back.jpg" width="800"  />
</p>

### Diagrama front-end:

<p align="center">
  <img alt="Diagrama de Componentes" src="../../diagramas/c4/componente-front.jpg" width="800" />
</p>


#### 3.4. Nível 4 – Código

### Diagrama DER:

<p align="center">
  <img alt="Diagrama de Contexto" src="../../diagramas/banco de dados/Diagrama BD.png" width="2087" height="1075" />
</p>

### Versões

| Versão | Data | Descrição | Responsável |
| :---- | :---- | :---- | :---- |
| 1.0 | 14/08/2025 | Versão inicial | Sidney Kenzo |
| 1.1 | 21/08/2025 | Correção importante + adição dos padrões MVP e MVC | Sidney Kenzo |
| 1.2 | 22/09/2025 | Adição das imagens | Sidney Kenzo |
| 1.3 | 01/10/2025 | Alteração sobre os padrões arquiteturais | Sidney Kenzo |

### Revisões

| Data |  Responsável |
| :---- | :---- |
| 21/10/2025 | Cauê Moraes |  
