import { Header } from "@/components/sections/header"
import { Hero } from "@/components/sections/hero"
import { Features } from "@/components/sections/features"
import { Pricing } from "@/components/sections/pricing"
import { Faq } from "@/components/sections/faq"
import { Cta } from "@/components/sections/cta"
import { Footer } from "@/components/sections/footer"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 w-full max-w-screen-2xl mx-auto">
        <Hero />
        <Features />
        <Pricing />
        <Faq />
        <div className="p-4 md:p-8">
          <Cta />
        </div>
      </main>
      <Footer />
    </div>
  )
}
