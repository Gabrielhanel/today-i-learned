## Exercicio 1

Primeiro. precisamos criar um schema simples para validar uma string que representa um nome de usuario 
As regras são:

- Deve ser uma string
- Deve ter no minimo 3 caracteres
- Deve ter no maximo 20 caracteres 

Como você escreveria esse schema usando zod?

## Exercicio 02

Agora, precisamos criar um schema para validar um objeto que representa um usuario com as seguintes regras:

 - Email - deve ser um email valido
 - idade: deve ser um numero entre 18 e 100
 - apelido: opcional, mas se for fornecido deve ser uma string de no minimo 2 caracteres 

 ## Exercicio 3
 Crie um schema para validar uma lista de produtos em um carrinho de compras. Cada produto deve ter:

  - nome: string com pelo menos 3 caracteres
  - preço: numero positivo
  - quantidade: numero inteiro positivo
  - categorias: array de strings com pelo menos 1 categoria 

  O carrinho em si deve ter: 
  - produtos: array com pelo menos 1 produto
  - clientId: string no formato UUID

## Exercicio 4

Aprenderemos sobre transformações (refinamentos) e validações personalizadas.

Crie um schema para validar um pedido de pizza com as seguintes regras:

1. Tamanho: Deve ser "P", "M" ou "G"
2. Sabor: String com pelo menos 1 caractere 
3. Extras: array de strings opcional
4. Preço: numero que deve ser calculado automaticamente baseado em: 
    - P: R$ 20,00
    - M: R$ 30,00
    - G: R$ 40,00
    - Cada extra adiciona R$ 5,00

    Use o metodo `.transform()` para calcular o preço automaticamente 

## EXERCÍCIO 5:

Validação de Dados Complexos

Vamos criar um schema para validar um formulário de cadastro de desenvolvedor com validações condicionais:

* Nome completo com no mínimo 5 caracteres
* Email válido
* Linguagem de programação principal (obrigatório)
* Senioridade: Junior, Pleno ou Senior
  * Se for Senior, precisa ter:
    * Tempo de experiência (mínimo 5 anos)
    * Pelo menos 2 tecnologias avançadas