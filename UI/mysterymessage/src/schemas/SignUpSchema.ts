import z from "zod";


export const usernameValidation = z
        .string()
        .min(2,"Usename must be atleast 2 characters")
        .max(20, "Username must be no more than 20 characters")
        .regex(/^[a-zA-Z0-9_]+$/,'Usename must not contain special character')


export const signupSchema = z.object({
    username:usernameValidation,
    email:z.string().email({message:'Invalid email address'}),
    password:z.string().min(6,{message:"Password be atlest 6 characters"})
})