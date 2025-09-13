import { Card, CardContent } from "@/components/ui/card"

const teamMembers = [
  {
    name: "Giovanni Rossi",
    role: "Master Tailor & Founder",
    image: "/placeholder.svg?key=giovanni",
    bio: "With over 40 years of experience, Giovanni brings authentic Italian craftsmanship to every piece.",
  },
  {
    name: "Alessandro Chen",
    role: "Head of Design",
    image: "/placeholder.svg?key=alessandro",
    bio: "Alessandro combines traditional techniques with contemporary styling to create modern masterpieces.",
  },
  {
    name: "Margaret Thompson",
    role: "Client Relations Director",
    image: "/placeholder.svg?key=margaret",
    bio: "Margaret ensures every client receives personalized attention and exceptional service throughout their journey.",
  },
  {
    name: "James Mitchell",
    role: "Senior Craftsman",
    image: "/placeholder.svg?key=james",
    bio: "James specializes in formal wear and has crafted suits for numerous high-profile clients and special occasions.",
  },
]

export function TeamSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Meet Our Team</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            The skilled artisans and professionals behind every exceptional garment
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <Card
              key={index}
              className="border-border bg-card overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-semibold text-card-foreground mb-1">{member.name}</h3>
                <p className="text-primary font-medium mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground text-pretty">{member.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
