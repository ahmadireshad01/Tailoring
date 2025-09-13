import { Navigation } from "@/components/navigation"
import { LoginForm } from "@/components/login-form"
import Link from "next/link"
import { Footer } from "@/components/footer"

export default function LoginPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground">Welcome Back</h2>
            <p className="mt-2 text-muted-foreground">Sign in to your account to continue your tailoring journey</p>
          </div>

          <LoginForm />

          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link href="/signup" className="font-medium text-primary hover:text-primary/80">
                Sign up here
              </Link>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
