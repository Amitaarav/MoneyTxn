"use server"

import db from "@repo/db/client";
import bcrypt from "bcrypt";

import { signupSchema } from "../schemas";

export async function createAccount(name: string, phone: string, password: string) {
    const { success } = signupSchema.safeParse({ name, phone, password });
    if (!success) {
        return {
            error: "Please enter a valid name, mobile number, and password."
        }
    }

    try {
        const existingUser = await db.user.findFirst({
            where: {
                number: phone
            }
        });

        if (existingUser) {
            return {
                error: "An account with this mobile number already exists."
            }
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await db.user.create({
            data: {
                number: phone,
                password: hashedPassword,
                name: name
            }
        });

        return {
            success: true,
            message: "Account created successfully"
        }
    } catch (e) {
        console.error("Error while creating account:", e);
        return {
            error: "Unable to create your account right now. Please try again."
        }
    }
}
