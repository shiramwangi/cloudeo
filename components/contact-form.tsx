"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, MessageCircle } from "lucide-react"

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const { name, email, company, subject, message } = formData
    const emailBody = `Name: ${name}%0D%0AEmail: ${email}%0D%0ACompany: ${company}%0D%0A%0D%0AMessage:%0D%0A${message}`
    const mailtoLink = `mailto:mrchiiramwangi@gmail.com?subject=${encodeURIComponent(subject)}&body=${emailBody}`
    window.location.href = mailtoLink
  }

  const handleWhatsAppContact = () => {
    const { name, company, message } = formData
    const whatsappMessage = `Hi! I'm ${name || "interested in cloudeo AI"}${company ? ` from ${company}` : ""}. ${message || "I would like to know more about your services."}`
    const whatsappLink = `https://wa.me/254748297138?text=${encodeURIComponent(whatsappMessage)}`
    window.open(whatsappLink, "_blank")
  }

  return (
    <section id="contact-section" className="w-full px-5 py-16 md:py-24 flex justify-center items-center">
      <Card className="w-full max-w-2xl bg-card/50 backdrop-blur-sm border border-border">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl md:text-4xl font-semibold text-foreground">Get in Touch</CardTitle>
          <CardDescription className="text-muted-foreground text-base md:text-lg">
            Ready to transform your business workflows? Contact us today.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleEmailSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                  Name
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="bg-background/50 border-border"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="bg-background/50 border-border"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="company" className="text-sm font-medium text-foreground">
                Company
              </label>
              <Input
                id="company"
                name="company"
                type="text"
                placeholder="Your company"
                value={formData.company}
                onChange={handleInputChange}
                className="bg-background/50 border-border"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="subject" className="text-sm font-medium text-foreground">
                Subject
              </label>
              <Input
                id="subject"
                name="subject"
                type="text"
                placeholder="What's this about?"
                value={formData.subject}
                onChange={handleInputChange}
                required
                className="bg-background/50 border-border"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-foreground">
                Message
              </label>
              <Textarea
                id="message"
                name="message"
                placeholder="Tell us more about your project or questions..."
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={5}
                className="bg-background/50 border-border resize-none"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button type="submit" className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                <Mail className="w-4 h-4" />
                Send Email
              </Button>
              <Button
                type="button"
                onClick={handleWhatsAppContact}
                variant="outline"
                className="flex-1 border-border hover:bg-accent gap-2 bg-transparent"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </Button>
            </div>
          </form>
          <div className="text-center pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Or reach us directly at{" "}
              <a href="mailto:mrchiiramwangi@gmail.com" className="text-primary hover:underline">
                mrchiiramwangi@gmail.com
              </a>{" "}
              or{" "}
              <a
                href="https://wa.me/254748297138"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                +254 748 297 138
              </a>
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
