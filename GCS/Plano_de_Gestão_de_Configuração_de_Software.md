<div align="center">
<img src="../.assets/cabecalho_docs.png" alt="UFMS Header">
</div>

**Plano de Gestão de Configuração de Software**  
*Transcornea Custos*

---

### **1. Introdução**

#### **1.1 Objetivo do Documento**

Este documento tem como objetivo estabelecer as diretrizes e práticas para o gerenciamento das configurações e versões do software “Transcornea Custos” durante seu ciclo de vida. O plano garante que as mudanças sejam controladas e rastreadas adequadamente.

#### **1.2 Escopo**

Este plano abrange a gestão de todas as configurações de software e processos relacionados, incluindo o controle de versões, integração contínua, automação de deploys e monitoramento de alterações. Ele descreve as práticas necessárias para garantir que as configurações e versões sejam controladas adequadamente, proporcionando uma base estável para o desenvolvimento e operações do sistema.

#### **1.3 Público-Alvo**

Este plano é destinado a desenvolvedores, equipes de apoio ao desenvolvimento (QA, DevOps), Gerente de Projetos, Orientador e outros envolvidos na manutenção e evolução do software.

---

### **2. Definição e Conceitos**

Esta seção apresenta breves definições dos principais conceitos utilizados na gestão de configuração de software.

* **Gestão de Configuração de Software (GCS)**: Conjunto de práticas para controle de mudanças, versionamento e rastreabilidade de artefatos de software, garantindo estabilidade e consistência ao longo do ciclo de vida do projeto.

* **Controle de Versão**: Processo que gerencia modificações no código-fonte e em outros artefatos do software, permitindo rastreamento de alterações e colaboração eficiente.

* **Versionamento Semântico (SemVer)**: Padrão que define versões de software no formato **X.Y.Z**, onde mudanças de maior impacto aumentam o número **X**, novas funcionalidades compatíveis aumentam **Y**, e correções aumentam **Z**.

* **CI/CD (Continuous Integration / Continuous Deployment)**: Prática de automação para integração frequente do código e entrega contínua de novas versões do software.

#### **2.1 Ferramentas de Desenvolvimento e Qualidade**

Para garantir consistência no ambiente de desenvolvimento e qualidade de código, o projeto utiliza ferramentas específicas que são parte integral da gestão de configuração:

* **Git e GitHub**: Utilizados para controle de versionamento e trabalho remoto/paralelo.

* **ESLint e Prettier**: Garante que o código segue padrões de qualidade e formatação.

* **Husky e Commitizen**: Ferramentas que garantem que os commits sigam um padrão semântico, ajudando a manter um histórico limpo e consistente.

* **Docker**: Ferramenta de conteinerização que permite que o sistema possa ser implantado em qualquer lugar de maneira facilitada.

* **GitHub Actions**: Para automação de workflows, incluindo a verificação de nomenclatura de branches.

---

### **3. Estrutura de Versionamento e Fluxo de Trabalho**

#### **3.1 Sistema de Controle de Versão**

O sistema de controle de versão utilizado será o **Git**. Todos os códigos serão armazenados em repositórios Git, utilizando **GitHub** como plataforma principal.

#### **3.2 Modelo de Branching (GithubFlow)**

O projeto adota um fluxo de trabalho baseado no modelo **GithubFlow** adaptado, centrado em três ramificações principais:

* **`main`**: A branch principal, que sempre reflete a versão de produção estável. Todo código na `main` deve estar testado e pronto para implantação.

* **`dev`**: Esta é a branch de integração principal. Todas as features e bugfixes são desenvolvidos e testados nela antes de serem consolidados em uma release.

* **`feature branches`**: Branches temporárias criadas a partir da `main` para desenvolver novas funcionalidades, correções de bugs ou melhorias.

Além disso, caso sejam necessárias pode ocorrer a criação de branchs dos seguintes tipos:

* **`release`**: Uma branch de release é criada a partir de dev quando um conjunto de features está pronto para ser lançado. Ela serve para testes finais e correções de última hora.

* **`hotfix`**: Caso sejam necessárias, será permitido a criação de branches `hotfix` para resolução de problemas críticos de maneira rápida.

<div align="center">
<img src="https://cdn-wcsm.alura.com.br/2025/04/imagem3-50.png"/>
</div>

---

#### **3.3 Nomenclatura de Branches**

As branches devem seguir um padrão claro para indicar o tipo de trabalho que está sendo realizado.

* **`feature/<issue-id>/<breve-descricao>`**: Para novas funcionalidades.
    *Exemplo: `feature/PROJ-123/adicionar-autenticacao`*

* **`bugfix/<issue-id>/<breve-descricao>`**: Para correções de bugs.
    *Exemplo: `bugfix/PROJ-456/corrigir-layout-mobile`*

* **`hotfix/<issue-id>/<breve-descricao>`**: Para correções urgentes em produção.
    *Exemplo: `hotfix/PROJ-789/corrigir-erro-na-pagina-de-login`*

* **`docs/<breve-descricao>`**: Para alterações na documentação.
    *Exemplo: `docs/documentar-api-de-usuarios`*

---

#### **3.4 Padrão de Commits**

Utilizamos o padrão **Conventional Commits** para padronizar as mensagens de commit, tornando o histórico mais legível e permitindo a automação de ferramentas.

### Estrutura do Commit
$\color{lightskyblue}{\text{tipo}}$ $\color{gray}{\text{({escopo, se necessário})}}$ :  $\color{gray}{\text{{breve descrição}}}$


#### Tipos de Commit
| Tipo | Descrição |
|:---|:---|
| $\color{lightskyblue}{\text{feat}}$  | Adiciona uma nova funcionalidade |
| $\color{lightskyblue}{\text{fix}}$ | Corrige um bug |
| $\color{lightskyblue}{\text{docs}}$ | Alterações apenas na documentação |
| $\color{lightskyblue}{\text{style}}$ | Mudanças de formatação ou estilo de código |
| $\color{lightskyblue}{\text{refactor}}$ | Refatoração de código sem mudança de funcionalidade |
| $\color{lightskyblue}{\text{test}}$ | Adiciona ou corrige testes |
| $\color{lightskyblue}{\text{chore}}$ | Tarefas de build, automação ou ferramentas |
| $\color{lightskyblue}{\text{perf}}$ | Melhorias de performance |

#### Exemplo de Mensagens
- `feat(api): adicionado endpoint para cadastro de usuários`
- `fix(ui): corrigido problema de alinhamento no header`
- `docs(readme): atualizado a seção de instalacao`

#### Commit de Merge
Para os commits de `merge` resultantes de um `Pull Request`, o padrão deve ser:
`merge: <breve descrição da mudança> (#PR-NUMBER)`

---

#### **3.5 Fluxo de Trabalho (Workflow)**

1. **Nova Branch**: Crie uma nova branch a partir da `main` para iniciar seu trabalho, **sempre incluindo o ID da issue**.

2. **Desenvolvimento e Commits**: Realize o desenvolvimento na sua branch. Cada commit deve ser claro e descritivo.

3. **Sincronização**: Antes de criar o Pull Request, sincronize sua branch com a `main` para resolver possíveis conflitos.

4. **Pull Request**: Crie um PR da sua `feature branch` para a `main`.

5. **Revisão e Testes**: O PR deve ser revisado por pelo menos **2 membros da equipe**, com a **aprovação obrigatória de um tester**.

6. **Merge**: Após a aprovação, o autor da PR deve realizar o `merge` usando a opção **Squash and Merge**.

### **4. Procedimentos de Backup e Recuperação**

#### **4.1 Backup de Configurações**

Os backups regulares das configurações e do código-fonte serão realizados utilizando o sistema de **Git** (com push para repositórios remotos).

#### **4.2 Plano de Recuperação de Desastres (DRP)**

Em caso de falha, o processo de recuperação envolve:

1. Reverter a última versão estável usando tags no Git.

2. Restaurar configurações de backups do sistema.

3. Validar a integridade do sistema antes de realizar novo deploy.

### **5. Comunicação**

A comunicação entre os membros da equipe do projeto "Transcornea Custos" será realizada por meio das seguintes plataformas:

* **Discord**: Canal principal de comunicação e reuniões entre os membros da equipe.

* **Whatsapp**: Canal para mensagens urgentes e rápidas.

---

### **Histórico de Alterações do Documento**

| Data | Autor | Descrição de Versão | Versão | 
 | :--- | :--- | :--- | :--- | 
| 27/08/2025 | Matheus Nantes | Versão inicial do documento de Gestão de Configuração para o projeto Transcornea Custos. | 1.0.0 | 

---

### Revisões

| Versão | Data | Descrição | Responsável |
| :---- | :---- | :---- | :---- |
| 1.0 | 14/08/2025 | Versão inicial | Sidney Kenzo |

