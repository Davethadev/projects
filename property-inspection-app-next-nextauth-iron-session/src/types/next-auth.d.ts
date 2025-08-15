import NextAuth from "next-auth"

declare module "next-auth" {
    interface User {
        id: string
        name: string
        first_name: string
        last_name: string
        email: string
        phone_number: string
        home_address: string
        role: string
        accessToken: string
        // Add any other fields that come from your API response
    }

    interface Session {
        user: User & {
            role: number
            accessToken: string
        }
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        id: string
        name: string
        first_name: string
        last_name: string
        email: string
        phone_number: string
        home_address: string
        role: string
        accessToken: string
        // Add any other fields that you want to store in the JWT
    }
}