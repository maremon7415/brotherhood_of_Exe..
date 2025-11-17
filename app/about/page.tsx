export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-b from-primary to-background py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground text-balance mb-6">
            Our Vision
          </h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl text-balance">
            Brotherhood of Excellence is dedicated to elevating esports through competitive eFootball gaming, fostering teamwork, innovation, and excellence.
          </p>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-muted-foreground mb-4">
              We are committed to building a world-class esports organization that develops elite eFootball players through rigorous training, strategic competition, and community engagement.
            </p>
            <p className="text-muted-foreground">
              Our mission extends beyond winning tournaments—we aim to inspire the next generation of competitive gamers and establish Brotherhood as the pinnacle of esports excellence.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Values</h2>
            <ul className="space-y-4">
              {[
                { title: 'Excellence', desc: 'Pursuing mastery in every match' },
                { title: 'Brotherhood', desc: 'United strength through teamwork' },
                { title: 'Integrity', desc: 'Playing with honor and respect' },
                { title: 'Innovation', desc: 'Advancing the esports landscape' },
              ].map((value) => (
                <li key={value.title} className="border-l-2 border-primary pl-4">
                  <h3 className="font-bold text-lg">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="bg-muted py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12">Our Journey</h2>
          <div className="space-y-8">
            {[
              { year: '2023', title: 'Foundation', desc: 'Brotherhood of Excellence established as a competitive eFootball team' },
              { year: '2024', title: 'Growth', desc: 'Expanded roster, won regional championship, established training academy' },
              { year: '2025', title: 'Global', desc: 'Competing in international tournaments, growing community presence' },
            ].map((milestone) => (
              <div key={milestone.year} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                    {milestone.year}
                  </div>
                  <div className="w-1 h-16 bg-border mt-2" />
                </div>
                <div className="pb-8">
                  <h3 className="text-xl font-bold mb-2">{milestone.title}</h3>
                  <p className="text-muted-foreground">{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold mb-12">By the Numbers</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { stat: '50+', label: 'Active Players' },
            { stat: '15+', label: 'Championships' },
            { stat: '10K+', label: 'Community Members' },
            { stat: '95%', label: 'Win Rate' },
          ].map((item) => (
            <div key={item.stat} className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-primary mb-2">{item.stat}</p>
              <p className="text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
