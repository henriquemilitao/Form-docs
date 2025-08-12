<div align="center">

<img alt="Cabeçalho UFMS" src="/.assets/cabecalho_docs.png" />

# Padrões de Desenvolvimento e Fluxo de Trabalho

</div>

Este documento descreve as convenções e políticas de desenvolvimento para o projeto, incluindo nosso modelo de ramificação, fluxo de trabalho, padrões de commit e políticas de revisão de código.

---

## 1. Controle de Versão (GitFlow Simplificado)

Utilizamos o **GithubFlow**, um modelo de fluxo de trabalho centrado em duas ramificações principais:

- **`main`**: A branch principal, que sempre reflete a versão de produção estável. Todo código na `main` deve estar testado e pronto para implantação.
- **`feature branches`**: Branches temporárias criadas a partir da `main` para desenvolver novas funcionalidades, correções de bugs ou melhorias.
- **`hotfix`**: Caso sejam necessárias, será permitido a criação de branchs hotfix para resolução de problemas criticos de maneira rápida.

---

## 2. Nomenclatura de Branches

As branches devem seguir um padrão claro para indicar o tipo de trabalho que está sendo realizado.

- **`feature/<issue-id>/<breve-descricao>`**: Para novas funcionalidades.
  *Exemplo: `feature/PROJ-123/adicionar-autenticacao`*
- **`bugfix/<issue-id>/<breve-descricao>`**: Para correções de bugs.
  *Exemplo: `bugfix/PROJ-456/corrigir-layout-mobile`*
- **`hotfix/<issue-id>/<breve-descricao>`**: Para correções urgentes em produção.
  *Exemplo: `hotfix/PROJ-789/corrigir-erro-na-pagina-de-login`*
- **`docs/<breve-descricao>`**: Para alterações na documentação.
  *Exemplo: `docs/documentar-api-de-usuarios`*

---

## 3. Padrão de Commits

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

## 4. Fluxo de Trabalho (Workflow)

1.  **Nova Branch**: Crie uma nova branch a partir da `main` para iniciar seu trabalho, **sempre incluindo o ID da issue**.
2.  **Desenvolvimento e Commits**: Realize o desenvolvimento na sua branch. Cada commit deve ser claro e descritivo.
3.  **Sincronização**: Antes de criar o Pull Request, sincronize sua branch com a `main` para resolver possíveis conflitos.
4.  **Pull Request**: Crie um PR da sua `feature branch` para a `main`. Utilize o [Template de Pull Request](#modelo-de-pull-request) para descrever sua mudança.
5.  **Revisão e Testes**: O PR deve ser revisado por pelo menos **2 membros da equipe**, com a **aprovação obrigatória de um tester**.
6.  **Merge**: Após a aprovação, o autor da PR deve realizar o `merge` usando a opção **Squash and Merge**.

---

## 5. Referenciando Issues e Fechamento Automático

- **Na Branch**: Colocar o ID da issue na branch (ex: `feature/PROJ-123/...`) cria um link visual e de organização.
- **No Pull Request**: Use o corpo do PR para descrever a issue que está sendo resolvida, usando a palavra-chave **`Fechado`**, **`Corrige`** ou **`Resolve`**.
  
  Exemplo: `Este PR adiciona a nova autenticação e resolve a issue PROJ-123.`

- **No Commit de Merge**: A melhor prática é usar a palavra-chave no commit de merge. Quando o PR é mesclado, o commit final na `main` irá automaticamente fechar a issue.
  
  Exemplo de commit de merge: `feat(autenticacao): adiciona autenticação por OAuth (Fecha PROJ-123)`

---

## 6. Modelos (Templates)

### Modelo de Pull Request
```markdown
## O que?
Descreva o que foi adicionado, alterado ou removido.
- [ ] Tarefa 1
- [ ] Tarefa 2
- [ ] Tarefa 3

## Por que?
Explique o motivo da mudança. Por que esta alteração é necessária? Qual problema ela resolve? (Referencie issues, como `#123`).

## Como?
Detalhe as alterações técnicas feitas, como a estrutura do código, as tecnologias utilizadas ou os testes realizados.

### Testes
Descreva como os revisores podem testar a funcionalidade.
