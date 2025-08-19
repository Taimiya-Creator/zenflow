import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="animate-fade-in-up container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-bold font-headline tracking-tight mb-4">
          About ZenFlow
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          A tranquil space for sharing and discovering coding knowledge.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h2 className="text-3xl font-headline font-semibold mb-4">Our Mission</h2>
          <p className="text-muted-foreground text-lg mb-4">
            ZenFlow was created with a simple goal: to provide a clean,
            uncluttered, and inspiring platform for developers to read, write,
            and share high-quality technical articles, tutorials, and code
            snippets. We believe that learning and sharing should be a calm and
            focused experience.
          </p>
          <p className="text-muted-foreground text-lg">
            We focus on content that is practical, well-explained, and directly
            applicable to real-world development challenges. Whether you're a
            seasoned professional or just starting your coding journey, ZenFlow
            is your quiet corner of the internet for thoughtful technical content.
          </p>
        </div>
        <div className="flex justify-center">
          <Image
            src="https://placehold.co/600x400.png"
            alt="Team working on code"
            width={600}
            height={400}
            data-ai-hint="team collaboration"
            className="rounded-lg shadow-2xl object-cover"
          />
        </div>
      </div>

      <div className="text-center">
        <h2 className="text-3xl font-headline font-semibold mb-4">Join Our Flow</h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Explore our articles, save useful snippets, and become part of a
          community that values depth and clarity in technical communication.
        </p>
      </div>
    </div>
  );
}
