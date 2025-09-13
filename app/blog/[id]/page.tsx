import { Navigation } from "@/components/navigation"
import { BlogPost } from "@/components/blog-post"
import { RelatedArticles } from "@/components/related-articles"
import { Footer } from "@/components/footer"

export default function BlogPostPage({ params }: { params: { id: string } }) {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-8 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlogPost postId={params.id} />
          <RelatedArticles />
        </div>
      </div>
      <Footer />
    </main>
  )
}
