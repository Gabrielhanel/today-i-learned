# Zod
* Biblioteca de validação de dados pra js e ts
* Permite com que a gente defina os schemas (organizar como queremos que seja os dados)

## Instalando
* Basicamente precisa so de node

* Inicialmente devemos dar um npm init pra criar um package.json
* Após executamos `pnpm add -D typescript tsx tsup @types/node`, para criarmos um ambiente typescript
* Após dar um `npx tsc --init`

* Para instalar o zod, basta rodarmos o comando `pnpm add zod`

## Validações 

## Transformações 

Podemos realizar a transformação de dados usando zod, por exemplo:
No exemplo abaixo, temos o nome e os dias da semana trabalhados, e queremos transformar pra retornar apenas as 3 primeiras letras dos dias da semana

``` ts 
import { z } from "zod";

const userSchema = z.object({
    name: z.string().min(2),
    workDays: z.array (
        z.string().transform(day => day.slice(0,3).toLowerCase())
        // Basicamente nessa transformação acima pegamos os elementos entre as posições 0 e 3 dos dias da semana e mantemos o padrão para lowercase
        )
})

const user = {
    name: "Zé",
    workDays: ["seGunda", "tErça", "quartA", "Quinta"]
}

const { success, data } = userSchema.safeParse(user)
console.log(data)
```

## Refinamento 

* O Zod fornece lógica de validação personalizada por meio de refinamentos. Ele permite adicionar critérios de validação personalizados que não são cobertos pelos métodos integrados do Zod. Observe o exemplo abaixo, onde validamos a url de instagram através do refinamento:

``` ts
import { z } from "zod"

const userSchema = z.object({
    name: z.string().min(2),
    instagram: z.url().refine(url => url.includes('instagram.com'), {message: 'Instagram URL must invlude instagram.com'}).optional()
})

const user = {
    name: "João",
    instagram: "https://www.instagam.com/joao_123/"
}

const { success, error } = userSchema.safeParse(user)
console.log(success, error)
```

No caso acima, declaramos no objeto user uma url incorreta, "instagam.com"

Nesse caso, o zod nos retornou o seguinte erro:

``` bash
false [ZodError: [
  {
    "code": "custom",
    "path": [
      "instagram"
    ],
    "message": "Instagram URL must invlude instagram.com"
  }
]]
```

Caso ajustassemos a url, o mesmo nos retorna undefined (para o caso de erro), ou seja, a validação passa.

* O `.refine()` não serve pra devolver o dado tratado, apenas para realizar a verificação, e, se necessário, disparar o erro.