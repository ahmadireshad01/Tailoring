import { Navigation } from "@/components/navigation"
import { SignupForm } from "@/components/signup-form"
import Link from "next/link"
import { Footer } from "@/components/footer"

export default function SignupPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground">Join Our Community</h2>
            <p className="mt-2 text-muted-foreground">
              Create your account and discover the world of bespoke tailoring
            </p>
          </div>

          <SignupForm />

          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="font-medium text-primary hover:text-primary/80">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
