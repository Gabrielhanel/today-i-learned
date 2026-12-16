import { z } from "zod";

const userSchema = z.object({ 
    email: z.email("Email inválido"),
    age : z.number().min(18).max(100),
    apelido: z.optional(z.string().min(2, "Minimo 2 caracteres"))
    // podemos tambem usar z.optional(z.string().min(2))
}) 

const { success, error } = userSchema.safeParse({
    email: "john@example.com",
    age: 25,
    apelido: "John"
});

if (!success) {
    console.dir(error.issues[0]?.message);
}