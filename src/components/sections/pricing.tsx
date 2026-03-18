"use client"

import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

const tiers = [
  {
    name: "Starter",
    price: "$49",
    description: "Perfect for individuals starting with AI agents.",
    features: ["Up to 5 Agents", "1,000 requests/month", "Community Support", "Basic Analytics"],
    cta: "Start Free Trial",
    popular: false
  },
  {
    name: "Pro",
    price: "$199",
    description: "For small teams scaling their AI operations.",
    features: ["Up to 50 Agents", "50,000 requests/month", "Priority Support", "Advanced Analytics", "Custom Integrations"],
    cta: "Get Started",
    popular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Dedicated support and infrastructure for large teams.",
    features: ["Unlimited Agents", "Unlimited requests", "24/7 Phone Support", "Dedicated Success Manager", "Custom SLAs", "SSO/SAML"],
    cta: "Contact Sales",
    popular: false
  }
]

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container px-4 md:px-8 mx-auto max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20 space-y-4"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Simple, transparent pricing
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground font-medium">
            Choose the perfect plan for your needs. No hidden fees or surprise charges.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2, duration: 0.5, type: "spring", stiffness: 100 }}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              className={`relative flex flex-col p-10 rounded-3xl border ${
                tier.popular 
                  ? 'border-primary/50 shadow-2xl lg:-mt-8 lg:mb-8 bg-background z-10 ring-1 ring-primary/20' 
                  : 'bg-secondary/20 shadow-lg'
              }`}
            >
              {tier.popular && (
                <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 px-6 py-1.5 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground text-sm font-bold uppercase tracking-wider rounded-full shadow-lg">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-3xl font-bold mb-3">{tier.name}</h3>
                <p className="text-muted-foreground text-lg min-h-[56px] leading-relaxed">{tier.description}</p>
              </div>
              
              <div className="mb-10 flex items-baseline text-6xl font-extrabold tracking-tight">
                {tier.price}
                {tier.price !== "Custom" && <span className="text-2xl text-muted-foreground font-medium ml-2">/mo</span>}
              </div>
              
              <ul className="space-y-5 mb-10 flex-1">
                {tier.features.map((feature, i) => (
                  <motion.li 
                    key={feature} 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + i * 0.1, duration: 0.3 }}
                    className="flex items-start gap-4"
                  >
                    <div className="mt-1 bg-primary/20 p-1 rounded-full text-primary shrink-0">
                      <Check className="h-4 w-4 stroke-[3]" />
                    </div>
                    <span className="text-foreground/90 font-medium text-lg leading-tight">{feature}</span>
                  </motion.li>
                ))}
              </ul>
              
              <Button
                variant={tier.popular ? "default" : "outline"}
                size="lg"
                className={`w-full h-14 text-lg font-semibold rounded-2xl transition-all duration-300 ${
                  tier.popular 
                    ? 'bg-primary hover:bg-primary/90 shadow-[0_0_20px_rgba(var(--color-primary),0.3)] hover:shadow-[0_0_30px_rgba(var(--color-primary),0.5)]' 
                    : 'border-2 hover:bg-secondary'
                }`}
              >
                {tier.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
