<div align="center">

<img alt="Cabeçalho UFMS" src="/.assets/cabecalho_docs.png" />

## [DCR-03] Padrões de Design e Componentes: Figma e Material-UI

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

A consistência visual e a experiência do usuário (UX) são críticas para o sucesso de qualquer aplicação. A falta de padronização na interface de usuário pode levar a uma experiência confusa e a um desenvolvimento lento, com retrabalho na criação de componentes.

### Opções

* **Abordagem Ad-Hoc:** Cada desenvolvedor estiliza os componentes conforme a necessidade.
    * **Prós:** Flexibilidade inicial.
    * **Contras:** Inconsistência visual, dificuldade de manutenção, e retrabalho.
* **`Design System` customizado:** Criar um sistema de design do zero.
    * **Prós:** Controle total sobre o design e a marca da empresa.
    * **Contras:** Requer um esforço significativo de design e desenvolvimento.
* **Biblioteca de Componentes:** Utilizar uma biblioteca de componentes como Material-UI.
    * **Prós:** Acelera o desenvolvimento, oferece um design consistente e uma vasta gama de componentes prontos para uso.
    * **Contras:** Menor flexibilidade para designs muito customizados.

### Decisão

A equipe decidiu utilizar o **Figma** para a criação de um `style guide` e o **Material-UI (MUI)** para os componentes e ícones.

Essa escolha foi motivada pela necessidade de uma solução que combine velocidade de desenvolvimento e consistência visual. O Figma servirá como a **fonte de verdade** para os temas, tipografias e paletas de cores. O MUI, por sua vez, fornecerá uma biblioteca de componentes que segue o padrão Material Design, garantindo uma interface coesa e intuitiva.

**Conclusão:** Esta decisão de design alinha a equipe, reduz o tempo de desenvolvimento e garante uma experiência de usuário consistente e profissional.

### Consequências

#### Benefícios

* **Consistência:** A interface do usuário terá um padrão visual unificado, melhorando a experiência do usuário.
* **Produtividade:** O time de desenvolvimento pode utilizar componentes prontos para uso, acelerando o ritmo de entrega de novas funcionalidades.
* **Manutenibilidade:** O `style guide` no Figma e a biblioteca de componentes centralizada facilitam a manutenção e a evolução do design.

#### Malefícios

* **Customização Limitada:** O MUI, apesar de flexível, pode impor algumas restrições de design para layouts muito específicos, mas o `sx` e o `styled` do MUI mitigam esse problema.

#### Riscos

* **Adoção:** O time de design e o de desenvolvimento precisam estar alinhados na utilização do Figma e do MUI, mas este risco será mitigado com a adoção de um `workflow` de design/dev claro.

### Referências

* [Material-UI (MUI) Documentation](https://mui.com/)
* [Figma Documentation](https://help.figma.com/)
* [Design Systems](https://www.nngroup.com/articles/design-systems-101/)

### Versões

| Versão | Data | Descrição | Responsável |
| :---- | :---- | :---- | :---- |
| 1.0 | 14/08/2025 | Versão inicial | Matheus Nantes |

### Revisões

| Data |  Responsável |
| :---- | :---- |
| 21/10/2025 | Cauê Moraes |  