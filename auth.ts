import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import type { NextAuthConfig } from "next-auth"

// Simple in-memory user store (replace with database in production)
interface User {
  id: string
  email: string
  name: string
  password: string // hashed
}

// In production, this would be your database
const users: Map<string, User> = new Map()

// Helper functions for user management
export async function createUser(
  email: string,
  password: string,
  name: string
): Promise<User | null> {
  if (users.has(email)) {
    return null // User already exists
  }

  const hashedPassword = await bcrypt.hash(password, 10)
  const user: User = {
    id: crypto.randomUUID(),
    email,
    name,
    password: hashedPassword,
  }
  users.set(email, user)
  return user
}

export async function findUserByEmail(email: string): Promise<User | undefined> {
  return users.get(email)
}

export async function verifyPassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

const authConfig: NextAuthConfig = {
  providers: [
    Google,
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        const email = credentials.email as string
        const password = credentials.password as string

        const user = await findUserByEmail(email)
        if (!user) {
          return null
        }

        const isValid = await verifyPassword(password, user.password)
        if (!isValid) {
          return null
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized: async ({ auth }) => {
      return !!auth
    },
  },
}

export const { handlers, signIn, signOut, auth } = NextAuth(authConfig)
