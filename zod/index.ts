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