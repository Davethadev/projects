import NextAuth, { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import axios from "../../../../../api/axios" // Adjust this import path as needed

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: { label: "Email", type: "text" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    return null
                }
                try {
                    const response = await axios.post("/login", {
                        email: credentials.email,
                        password: credentials.password,
                    })
                    if (response?.data?.data?.user && response?.data?.data?.token) {
                        const user = response.data.data.user
                        return {
                            id: user.id,
                            name: user.name,
                            first_name: user.first_name,
                            last_name: user.last_name,
                            email: user.email,
                            phone_number: user.phone_number,
                            home_address: user.home_address,
                            role: user.role,
                            accessToken: response.data.data.token,
                            // Add any other fields from the API response
                        }
                    }
                    return null
                } catch (error) {
                    console.error("Authentication error:", error)
                    return null
                }
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id
                token.name = user.name
                token.first_name = user.first_name
                token.last_name = user.last_name
                token.email = user.email
                token.phone_number = user.phone_number
                token.home_address = user.home_address
                token.role = user.role
                token.accessToken = user.accessToken
                // Add any other fields you want to include in the JWT
            }
            return token
        },
        async session({ session, token }) {
            session.user = {
                id: token.id,
                name: token.name,
                first_name: token.first_name,
                last_name: token.last_name,
                email: token.email,
                phone_number: token.phone_number,
                home_address: token.home_address,
                role: token.role,
                accessToken: token.accessToken,
                // Add any other fields you want to include in the session
            } as any  // Type assertion to avoid TypeScript errors
            return session
        },
    },
    pages: {
        signIn: '/login', // custom login page path
    },
    session: {
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60, // 30 days
    },
    secret: process.env.NEXTAUTH_SECRET, // Make sure this is set in your .env file
    debug: true,
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }