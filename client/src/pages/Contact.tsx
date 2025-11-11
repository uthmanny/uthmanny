import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormData } from "@shared/schema";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { SiFiverr } from "react-icons/si";
import { useState } from "react";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    console.log("Form submitted:", data);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    setSubmitSuccess(true);
    form.reset();
    
    setTimeout(() => setSubmitSuccess(false), 5000);
  };

  const socialLinks = [
    { icon: Github, href: "https://github.com", label: "GitHub", testId: "link-contact-github" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn", testId: "link-contact-linkedin" },
    { icon: SiFiverr, href: "https://fiverr.com", label: "Fiverr", testId: "link-contact-fiverr" },
    { icon: Mail, href: "mailto:contact@example.com", label: "Email", testId: "link-contact-email" },
  ];

  return (
    <div className="min-h-screen py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6 md:px-8">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight" data-testid="text-contact-title">
              Get In Touch
            </h1>
            <p className="text-lg text-muted-foreground">
              Have a project in mind? Let's work together to bring your ideas to life.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl" data-testid="text-form-title">Send Me a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Your name"
                            {...field}
                            data-testid="input-name"
                            className="rounded-lg border-2 focus:ring-4 transition-all"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="your.email@example.com"
                            {...field}
                            data-testid="input-email"
                            className="rounded-lg border-2 focus:ring-4 transition-all"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell me about your project..."
                            {...field}
                            data-testid="input-message"
                            className="rounded-lg border-2 focus:ring-4 transition-all min-h-32 resize-none"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {submitSuccess && (
                    <div className="p-4 rounded-lg bg-primary/10 border border-primary/20" data-testid="alert-success">
                      <p className="text-sm text-primary font-medium">
                        Message sent successfully! I'll get back to you soon.
                      </p>
                    </div>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full gap-2"
                    disabled={isSubmitting}
                    data-testid="button-submit"
                  >
                    <Send className="h-4 w-4" />
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <h2 className="text-2xl font-heading font-semibold text-center" data-testid="text-social-title">
              Connect With Me
            </h2>
            <div className="flex justify-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={social.testId}
                  aria-label={social.label}
                >
                  <Button size="icon" variant="outline" className="rounded-full w-14 h-14">
                    <social.icon className="h-6 w-6" />
                  </Button>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
