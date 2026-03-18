"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { motion } from "framer-motion"

const faqs = [
  {
    question: "What is an AI Agent?",
    answer: "An AI Agent is an intelligent software program that can perform tasks autonomously, learn from interactions, and make decisions to help achieve specific goals. It combines artificial intelligence and machine learning to provide personalized assistance and automation."
  },
  {
    question: "How does SkyAgent work?",
    answer: "SkyAgent works by analyzing your requirements, leveraging advanced AI algorithms to understand context, and executing tasks based on your instructions. It can integrate with your workflow, learn from feedback, and continuously improve its performance."
  },
  {
    question: "How secure is my data?",
    answer: "We implement enterprise-grade security measures including end-to-end encryption, secure data centers, and regular security audits. Your data is protected according to industry best practices and compliance standards."
  },
  {
    question: "Can I integrate my existing tools?",
    answer: "Yes, SkyAgent is designed to be highly compatible with popular tools and platforms. We offer APIs and pre-built integrations for seamless connection with your existing workflow tools and systems."
  },
  {
    question: "Is there a free trial available?",
    answer: "Yes, we offer a 14-day free trial that gives you full access to all features. No credit card is required to start your trial, and you can upgrade or cancel at any time."
  },
  {
    question: "How does SkyAgent save me time?",
    answer: "SkyAgent automates repetitive tasks, streamlines workflows, and provides quick solutions to common challenges. This automation and efficiency can save hours of manual work, allowing you to focus on more strategic activities."
  }
]

export function Faq() {
  return (
    <section id="faq" className="flex flex-col items-center justify-center gap-10 pb-20 pt-10 w-full relative bg-secondary/10">
      <div className="w-full h-full p-10 md:p-14">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mx-auto flex flex-col items-center justify-center gap-4"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-center text-balance">Frequently Asked Questions</h2>
          <p className="text-muted-foreground text-center text-balance font-medium text-lg md:text-xl">Answers to common questions about SkyAgent and its features. If you have any other questions, please don't hesitate to contact us.</p>
        </motion.div>
      </div>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="max-w-4xl w-full mx-auto px-6 md:px-10"
      >
        <Accordion type="single" collapsible className="w-full border-b-0 grid gap-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-0 grid gap-2 overflow-hidden">
              <AccordionTrigger className="border-2 bg-background/50 backdrop-blur-sm border-border rounded-xl px-6 py-5 cursor-pointer no-underline hover:no-underline hover:bg-accent/50 transition-all data-[state=open]:ring-2 data-[state=open]:ring-primary/40 data-[state=open]:border-primary/50 text-left text-lg font-semibold shadow-sm">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="p-6 border-2 border-t-0 -mt-3 text-foreground rounded-b-xl bg-accent/30 backdrop-blur-sm">
                <p className="font-medium text-lg leading-relaxed text-muted-foreground pt-4">{faq.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </section>
  )
}
