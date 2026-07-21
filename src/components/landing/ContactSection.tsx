import { Card, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";
import { OFFICE_ADDRESS, OFFICE_HOURS, PHONE_DISPLAY, WHATSAPP_LINK } from "@/lib/constants";

const contactItems = [
  { label: "Phone", value: PHONE_DISPLAY },
  { label: "Address", value: OFFICE_ADDRESS },
  { label: "Office Hours", value: OFFICE_HOURS },
];

export function ContactSection() {
  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Kicker>Contact</Kicker>
          <h2 className="mt-3 font-display text-3xl font-bold text-surface sm:text-4xl">Get In Touch</h2>
          <p className="mt-4 text-muted">
            Have a question about a project or a payment plan? Reach out — we usually reply within
            minutes on WhatsApp.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-3">
          {contactItems.map((item) => (
            <Card key={item.label}>
              <CardBody className="text-center">
                <p className="text-xs font-semibold uppercase tracking-wide text-secondary">
                  {item.label}
                </p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-surface">{item.value}</p>
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button href={WHATSAPP_LINK} variant="primary" size="lg">
            Chat With Us on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
