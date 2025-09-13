export function LegacySection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img
              src="/luxury-tailor-workshop-with-suits-and-measuring-to.jpg"
              alt="Modern tailoring workshop"
              className="w-full h-[400px] object-cover rounded-lg shadow-lg"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              Building a<span className="text-primary block">Lasting Legacy</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 text-pretty leading-relaxed">
              Today, Gentleman's Cut stands as more than just a tailoring house. We are custodians of a craft that spans
              centuries, guardians of techniques that might otherwise be lost to time. Our workshop buzzes with the same
              energy and passion that Giovanni brought from Milan all those years ago.
            </p>
            <p className="text-lg text-muted-foreground mb-6 text-pretty leading-relaxed">
              We have dressed CEOs for boardroom presentations, grooms for their wedding days, and gentlemen for life's
              most important moments. Each garment carries with it not just fabric and thread, but dreams, aspirations,
              and the confidence that comes from wearing something truly exceptional.
            </p>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              As we look to the future, we remain committed to our founding principles while embracing innovation that
              enhances rather than replaces traditional craftsmanship. The story of Gentleman's Cut continues to be
              written with every satisfied client, every perfect fit, and every moment of pride when a gentleman wears
              our creation.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
