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