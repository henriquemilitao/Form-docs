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

<!-- As tecnologias serão definidas amanhã, e elas ditarão quais padrões arquiteturais serão utilizados -->

- Framework – CakePHP: O backend do sistema será desenvolvido utilizando o framework CakePHP. A escolha foi motivada pela necessidade de compatibilidade e integração com os demais sistemas já utilizados pela equipe de TI dos proponentes, que irá manter o sistema depois de finalizado. Isso facilitará a manutenção e padronização do código dentro do ambiente institucional.

- Banco de Dados – PostgreSQL: O banco de dados utilizado será o PostgreSQL. A decisão foi baseada na infraestrutura já existente na instituição, garantindo melhor suporte e compatibilidade no gerenciamento de dados.

- Frontend – Vue.js: O frontend será desenvolvido utilizando o Vue.js, também devido à adoção dessa tecnologia pela equipe de ti dos proponentes. Essa escolha permite maior compatibilidade entre as tecnologias já utilizadas, facilitando a manutenção do sistema.

- Padrão Arquitetural – MVC (Backend): O padrão MVC (Model-View-Controller) é uma decisão arquitetural desencadeada pela escolha da utilização do framework CakePHP.

- Padrão Arquitetural – MVVM (Frontend): O Padrão MVVM (Model-View-ViewModel) foi escolhido para separar a lógica de negócios da interface do usuário, aproveitando a reatividade do Vue.js.

### 3. Representação arquitetural

O modelo C4 considera as estruturas estáticas de um sistema de software em termos de containers (aplicativos, armazenamentos de dados, microservices, etc.), componentes e código. Também considera as pessoas que usam os sistemas de software que construímos.

#### 3.1. Nível 1 – Diagrama de Contexto

<p align="center">
  <img alt="Diagrama de Contexto" src="/diagramas/c4/contexto.jpg" width="800" />
</p>


#### 3.2. Nível 2 – Diagrama de Container

<p align="center">
  <img alt="Diagrama de Contexto" src="/diagramas/c4/container.jpg" width="800" />
</p>

#### 3.3. Nível 3 – Diagrama de Componentes

### Diagrama sisdigital-back:

<p align="center">
  <img alt="Diagrama de Componentes" src="/diagramas/c4/componente-back.jpg" width="800" />
</p>

### Diagrama sisdigital-front-web:

<p align="center">
  <img alt="Diagrama de Componentes" src="/diagramas/c4/componente-front.jpg" width="800" />
</p>


#### 3.4. Nível 4 – Código

### Diagrama DER:

<p align="center">
  <img alt="Diagrama de Contexto" src="/diagramas/banco-de-dados/der-sisdigital.jpg" width="800" />
</p>


#### 3.5. Diagramas suplementares – Diagrama de Implantação

<p align="center">
  <img alt="Diagrama de Implantação" src="/diagramas/c4/implantacao.jpg" width="800" />
</p><div align="center">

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

<!-- As tecnologias serão definidas amanhã, e elas ditarão quais padrões arquiteturais serão utilizados -->

- Framework – CakePHP: O backend do sistema será desenvolvido utilizando o framework CakePHP. A escolha foi motivada pela necessidade de compatibilidade e integração com os demais sistemas já utilizados pela equipe de TI dos proponentes, que irá manter o sistema depois de finalizado. Isso facilitará a manutenção e padronização do código dentro do ambiente institucional.

- Banco de Dados – PostgreSQL: O banco de dados utilizado será o PostgreSQL. A decisão foi baseada na infraestrutura já existente na instituição, garantindo melhor suporte e compatibilidade no gerenciamento de dados.

- Frontend – Vue.js: O frontend será desenvolvido utilizando o Vue.js, também devido à adoção dessa tecnologia pela equipe de ti dos proponentes. Essa escolha permite maior compatibilidade entre as tecnologias já utilizadas, facilitando a manutenção do sistema.

- Padrão Arquitetural – MVC (Backend): O padrão MVC (Model-View-Controller) é uma decisão arquitetural desencadeada pela escolha da utilização do framework CakePHP.

- Padrão Arquitetural – MVVM (Frontend): O Padrão MVVM (Model-View-ViewModel) foi escolhido para separar a lógica de negócios da interface do usuário, aproveitando a reatividade do Vue.js.

### 3. Representação arquitetural

O modelo C4 considera as estruturas estáticas de um sistema de software em termos de containers (aplicativos, armazenamentos de dados, microservices, etc.), componentes e código. Também considera as pessoas que usam os sistemas de software que construímos.

#### 3.1. Nível 1 – Diagrama de Contexto

<p align="center">
  <img alt="Diagrama de Contexto" src="/diagramas/c4/contexto.jpg" width="800" />
</p>


#### 3.2. Nível 2 – Diagrama de Container

<p align="center">
  <img alt="Diagrama de Contexto" src="/diagramas/c4/container.jpg" width="800" />
</p>

#### 3.3. Nível 3 – Diagrama de Componentes

### Diagrama sisdigital-back:

<p align="center">
  <img alt="Diagrama de Componentes" src="/diagramas/c4/componente-back.jpg" width="800" />
</p>

### Diagrama sisdigital-front-web:

<p align="center">
  <img alt="Diagrama de Componentes" src="/diagramas/c4/componente-front.jpg" width="800" />
</p>


#### 3.4. Nível 4 – Código

### Diagrama DER:

<p align="center">
  <img alt="Diagrama de Contexto" src="/diagramas/banco-de-dados/der-sisdigital.jpg" width="800" />
</p>


#### 3.5. Diagramas suplementares – Diagrama de Implantação

<p align="center">
  <img alt="Diagrama de Implantação" src="/diagramas/c4/implantacao.jpg" width="800" />
</p>