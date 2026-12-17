/**
 * Copy for `/contact` and contact/waitlist form UIs.
 * Kept centralized so localization/translation can be added later.
 */
export const contactContent = {
  metadata: {
    title: "Contact — Nodnul",
    description:
      "Get in touch with Nodnul for a product demo, website, mobile app, or automation project.",
  },
  heading: "Talk to us",
  subheading:
    "Tell us what you are working on or ask for a product demo. We reply to every message personally.",
  form: {
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "you@company.com",
    needLabel: "What do you need?",
    needPlaceholder: "Select an option",
    needOptions: [
      { label: "Product demo", value: "Product demo" },
      { label: "Website", value: "Website" },
      { label: "Mobile app", value: "Mobile app" },
      { label: "Automation", value: "Automation" },
      { label: "Other", value: "Other" },
    ],
    messageLabel: "Message",
    messagePlaceholder: "Share a few lines about your goals or timeline...",
    submitLabel: "Send message",
    submittingLabel: "Sending...",
    successMessage: "Thanks — your message has been sent. We will get back to you soon.",
    genericError: "Something went wrong while sending your message. Please try again.",
  },
  waitlistForm: {
    submittingLabel: "Joining...",
    successMessage: "You are on the list. We will email you when Reache opens for early access.",
    genericError: "Unable to join the waitlist right now. Please try again.",
  },
  direct: {
    heading: "Other ways to reach us",
    // TODO: Replace placeholder email with final production contact email
    emailLabel: "Email",
    email: "hello@nodnul.example",
    // TODO: Replace placeholder phone number with final business phone number
    phoneLabel: "Phone (TODO)",
    phone: "+1 (555) 010-0000",
    // TODO: Replace placeholder booking URL with final Cal.com or Calendly link
    bookingLabel: "Schedule a call (TODO)",
    bookingDescription: "Prefer a live chat? Book a 20-minute intro call.",
    bookingCtaLabel: "Book on Cal.com (TODO)",
    bookingHref: "https://cal.com/nodnul-placeholder",
  },
} as const;
