import { z } from "zod";

const listProductsSchema = z.object({
    nome: z.string().min(3, "O nome do produto deve ter pelo menos 3 caracteres"),
    preco: z.number().positive("O preço deve ser positivo"),
    quantity: z.number().int().positive("A quantidade deve ser positiva"),
    category: z.array(z.string(), "A categoria deve ser descrita em formato de texto").min(1, "O produto deve conter ao minimo uma categoria"),
})

const cartSchema = z.array(
    z.object({
        clientId: z.uuid(),
        products: z.array(listProductsSchema).min(1, "O carrinho deve ter pelo menos 1 produto"),
    })
);


const { success, error } = cartSchema.safeParse([
    {
        clientId: "550e8400-e29b-41d4-a716-446655440000",
        products: [
            {
                nome: "Notebook",
                preco: 3500,
                quantity: 1,
                category: ["Eletrônicos", "Informática"],
            },
            {
                nome: "Mouse Gamer",
                preco: 150,
                quantity: 2,
                category: ["Periféricos"],
            },
        ],
    },
]);

if (!success) {
    console.dir(error.issues[0]?.message);
}