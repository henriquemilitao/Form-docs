![UFMS-timbre\_2015.png][image1]

1. # **Introdução**

Este documento registra os requisitos gerais do sistema de controle de vendas de máquinas industriais da empresa Panan, na forma de requisitos textuais do produto. 

G4 \- Sistema de controle de vendas de máquinas industriais

1\) Tiago Giarranti Guidorizzi

2\) Matheus Nantes Rezende da Silva

3\) Ian Radtke

4\) Antonio thomaz

5\) Felippe Baes Sales Lara

2. # **Visão Geral do Sistema**

O sistema de controle de vendas de máquinas industriais trata do gerenciamento de estoque, orçamento e venda de produtos, bem como do agendamento de entrega dos produtos vendidos aos clientes. A venda de um produto é solicitada pelo cliente, que pode ser feita presencialmente, por telefone ou por e-mail. No ato da venda também é informado se o produto será disponibilizado imediatamente, ou se a entrega será feita posteriormente, seja por falta de estoque, ou por conta da preferência do cliente. As principais operações que são realizadas na loja são: entrada de produto, orçamento e venda. Diversos relatórios devem ser gerados pelo sistema para gestão do estoque, controle de vendas e rentabilidade, como o relatório de vendas por período, para que assim seja possível estimar quais produtos são os mais recomendados para comprar dos fornecedores, para que não falte no estoque.

3. # **Classes de usuários**

Na presente seção são descritas as várias classes de usuário relevantes para o sistema. 

**Administrador do sistema** – Tem a permissão de administração geral do sistema. Pode gerenciar funcionários, delegar permissão de administrador a outros funcionários, e possui permissão para realizar todas as demais ações do sistema.

**Colaborador**– Classe geral que reúne os demais funcionários que não têm funções específicas.

**Faturamento** – Tem a permissão de emitir notas fiscais e autorizar a credibilidade de clientes(para pagamento com cheque).

**Vendedor** \- Tem permissão de acessar produtos, baixar (criar)  vendas e emitir notas fiscais.

**Cadastro** \- Tem permissão de cadastrar clientes/fornecedores e colaboradores, tem função de liberar vendas e analisar risco;

**Tesouraria** \- Visão geral dos dados financeiros da empresa;

4. # **Definição de conceitos** 

Nesta seção são descritos os principais conceitos relevantes para o domínio do sistema. 

**Produto**– item que é registrado no sistema, e é atrelado às transações de compra (fora do escopo deste sistema) e venda. 

**Cliente/Fornecedor** – Não é usuário do sistema, apenas tem suas informações armazenadas nele, todo cliente pode ser tanto pessoa física quanto jurídica, fornecedores podem ser apenas pessoas jurídicas

**Orçamento** – Evento onde o cliente especifica quais produtos ele deseja comprar em um momento futuro, e os valores referentes a tais produtos são definidos.

**Venda**– Evento onde o cliente define quais produtos ele deseja comprar, e define como o pagamento será realizado.

**Pagamento**– Pagamento que o cliente deve fazer referente aos produtos comprados e serviços fornecidos.

**Id** \- Identificação;

**SQL** \- Structured Query Language;

![][image2]

5. # **Requisitos de Software**

Nesta seção são descritos os requisitos textuais do produto. Na Seção 5.1 são descritos os requisitos funcionais. Na Seção 5.2 são descritos os requisitos não-funcionais.

1. ## Requisitos funcionais

**CADASTRO** 

1. \[Funcionário, Vendedor/Gerenciar cliente\] O sistema deve permitir a inclusão, alteração e remoção de Clientes (pessoa jurídica) com os seguintes atributos:  id, nome, razão social\*, CNPJ, CEP, endereço(cidade, bairro, região, rua), numero, telefone comum, telefone celular\*, inscrição estadual , sócios\*; bem como de Clientes (pessoa física) com os seguintes atributos: id, nome, CPF, RG, Emissor RG, Estado civil, Sexo, Data Nascimento (\#\#/\#\#/\#\#\#\#), Nome Pai\*, Nome Mãe\*residência, renda.  
   

2. \[Vendedor/Gerenciar produto\] O sistema deve permitir a inclusão, alteração e remoção produtos, com os seguintes atributos: id, descrição, fornecedor, Categoria (seção, grupo, subgrupo), Data de cadastro, NCM, % de lucro, Custo, Preço Varejo, Usuário Última alteração;

3. \[Administrador do sistema/Gerenciar usuário\] O sistema deve permitir a inclusão, alteração e remoção de Usuário, com os seguintes atributos: Código, Nome(login), Nome Completo, Empresa, classificação(permissões), Senha, Visões, Permissões específicas e gerais (Cadastrar cliente, Cadastrar Usuário);

**VALIDAÇÃO:**

4. \[Usuário/Realizar login\] O sistema deve permitir que o usuário efetue login através dos seguintes atributos: Nome(login) e senha.

5. \[Usuário/Recuperar credenciais\] O sistema deve permitir que o usuário recupere suas credenciais.

**TRANSAÇÕES:**

6. \[Vendedor/Realizar orçamento\] O sistema deve permitir a realização de orçamentos, com os seguintes atributos: id vendedor, Produtos (id, nome, quantidade, valor unitário), desconto (flag), Valor do orçamento, Valor Imposto, nome cliente; (RN1 \- O orçamento deve ser realizado considerando que o pagamento será à vista, cartão de débito ou dinheiro).   
   

7. \[Vendedor/Efetuar venda\]\[Vendedor/Cancelar venda\] O sistema deve permitir a realização e cancelamento de Vendas, com os seguintes atributos: id da venda, nota fiscal, id vendedor, Produtos (id, nome, quantidade, valor unitário), desconto (flag), % de desconto (flag \= T), Valor da venda, Valor Imposto, nome cliente, id cliente (caso o cliente tenha cadastro), forma de pagamento (Dinheiro, boleto, cheque, cartão); (RN2: Vendas realizadas no cartão de crédito parcelado devem possuir um juros gradual no valor total, de acordo com a quantidade de parcelas; RN3- A venda só pode ser cancelada se foi realizada em até 10 dias; RN4- Pagamentos realizados em dinheiro possuem um desconto de 5%).  
   

8. \[Vendedor/Realizar devolução\] O sistema deve permitir a devolução de produtos vendidos, com os seguintes atributos: id da devolução, id da venda, nota fiscal, id vendedor, Produtos(id nome, quantidade), Valor do crédito; (RN5- A devolução só pode ser realizada com produtos que foram comprados há no máximo 30 dias).

**COMPROVANTES E RELATÓRIOS:**

9. \[Tesouraria/Gerar nota fiscal\] O sistema deve permitir a impressão de nota fiscal com os seguintes dados: Nome do cliente, id do cliente, código Filial Valor, Valor imposto, Listagem de produtos com Id, nome, Valor unitário, quantidade, data e hora da venda, código do vendedor;

10. \[Vendedor/Emitir relatório de vendas por período e vendedor\] O sistema deve emitir relatório de vendas por período e vendedor com os seguintes dados: código, nome(login), histórico de vendas no período informado, valor total das vendas do vendedor no período.  
    

11. \[Tesouraria/Emitir relatório de vendas por período\] O sistema deve emitir relatório de todas as vendas realizadas no período informado, com os seguintes dados: histórico de vendas e valor arrecadado com vendas no período informado.  
    

    2. ## Requisitos não-funcionais

**Desempenho:**

1. O sistema deve salvar as informações no banco de dados imediatamente após a conclusão dos cadastros. O tempo limite deve ser de 15s. Após esse tempo, o sistema informa ao usuário que não foi possível estabelecer a conexão com o banco de dados.

2. O sistema deve permitir o acesso simultâneo de até 20 usuários conectados a uma rede local.

**Controle e nível de acesso:**

3. O sistema deve exigir que os usuários façam login.

4. Somente o administrador pode realizar a inclusão, alteração e exclusão de funcionários usuários do sistema, bem como delegar a permissão de administrador a outro funcionário.

5. O sistema deve permitir que somente o funcionário e o administrador façam a inclusão e alteração de clientes.

6. O sistema deve permitir que somente o administrador gere relatórios estatísticos.

7. O sistema deve permitir que o funcionário e o administrador gerem comprovantes de consultas e procedimentos.

8. O sistema deve emitir uma mensagem de erro em caso de acesso não autorizado ou falta de permissão para realizar ações.

**Confiabilidade:**

9. O sistema deve ter capacidade para recuperar os dados perdidos da última operação que realizou em caso de falha.

10. O sistema deve fornecer facilidades para a realização de backups dos dados.

**Disponibilidade:**

11. O sistema deve estar disponível 24hs por dia, 7 dias por semana. 

**Segurança:** 

12. Todas as senhas do sistema devem ser criptografadas. 

13. O sistema de acesso e controle de senhas deve ser fortemente seguro e as senhas trocadas periodicamente. 

14. O sistema deve operar apenas na rede interna onde ele está sendo executado.  

15. O sistema deve diferenciar as permissões de acesso e identificação para diferentes tipos de usuários: administrador do sistema, funcionários e clientes que têm acesso ao sistema.

16.  Não deve ser permitido a mudança de seções ou partes vitais do sistema por quaisquer usuários sem permissão ou sem autorização prévia;

**Manutenibilidade:** 

17. O sistema deve ser implantado em módulos, permitindo a adição, exclusão ou alteração de partes do sistema sem afetar o seu funcionamento total. 

**Portabilidade:**

18. O sistema deve ser capaz de armazenar os dados em base de dados Oracle, Postgree ou MySQL..

![UFMS-timbre\_2015.png][image1]

# 

6. # **Histórico de versões do documento**

Essa seção apresenta o histórico de versões desse documento. 

| Versão | Publicação | Autor(es) | Resumo das alterações |
| :---- | :---- | :---- | :---- |
| 1.0 | 12/08/2025 | \- Matheus Nantes | Teste da alteração inicial geração de commit3 |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

[image1]: ./.assets/image4.png>

[image2]: ./.assets/image5.png>