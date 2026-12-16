import { z } from "zod";

const userSchema = z.string().min(3, "Minimo 3 caracteres").max(20);

const { success, error } = userSchema.safeParse("João");

if (!success) {
    console.dir(error.issues[0]?.message);
}