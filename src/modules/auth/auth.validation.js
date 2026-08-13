import { z } from "zod"

const register_schema = z.object({
    body: z.object({
        email: z.string().email("INVALID EMAIL FORMATE"),
        password: z.string().min(8, "PASSWORD MUST BE 8 CHARACTER")
    })
})

const login_schema = z.object({
    body: z.object({
        email: z.string().email("INVALID EMAIL FORMAT"),
        password: z.string().min(1, "PASSWORD REQUIRED")
    })
})

export default {
    register_schema,
    login_schema
}