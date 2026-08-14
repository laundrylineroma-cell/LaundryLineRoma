import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

interface BookingEmailProps {
  fullName: string;
  email: string;
  phone: string;
  tourCode: string;
  company: string;
  hotel: string;
  date: string;
  time: string;
  notes?: string;
}

export function BookingEmail({
  fullName,
  email,
  phone,
  tourCode,
  company,
  hotel,
  date,
  time,
  notes,
}: BookingEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>New Booking Request from ${fullName} - LaundryLine Roma</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Text style={brandName}>LaundryLine Roma</Text>
            <Text style={brandTagline}>Premium Laundry Services</Text>
          </Section>

          <Section style={content}>
            <Heading style={h1}>New Booking Request</Heading>
            <Text style={text}>You have received a new booking request from a customer:</Text>

            <Section style={section}>
              <Text style={sectionTitle}>Customer Information</Text>
              <Text style={row}>
                <span style={label}>Name:</span> {fullName}
              </Text>
              <Text style={row}>
                <span style={label}>Email:</span> {email}
              </Text>
              <Text style={row}>
                <span style={label}>Phone:</span> {phone}
              </Text>
            </Section>

            <Section style={section}>
              <Text style={sectionTitle}>Booking Details</Text>
              <Text style={row}>
                <span style={label}>Tour Code:</span> {tourCode}
              </Text>
              <Text style={row}>
                <span style={label}>Company:</span> {company}
              </Text>
              <Text style={row}>
                <span style={label}>Hotel:</span> {hotel}
              </Text>
              <Text style={row}>
                <span style={label}>Preferred Date:</span> {date}
              </Text>
              <Text style={row}>
                <span style={label}>Preferred Time:</span> {time}
              </Text>
            </Section>

            {notes && (
              <Section style={section}>
                <Text style={sectionTitle}>Additional Notes</Text>
                <Text style={text}>{notes}</Text>
              </Section>
            )}

            <Button
              href={`mailto:${email}`}
              style={button}
            >
              Reply to Customer
            </Button>
          </Section>

          <Section style={footer}>
            <Text style={footerText}>
              © {new Date().getFullYear()} LaundryLine Roma. All rights reserved.
            </Text>
            <Text style={footerText}>
              Providing exceptional laundry services to tour groups across Rome.
            </Text>
            <Text style={footerText}>
              Contact: info@laundrylineroma.com | Rome, Italy
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export default BookingEmail;

const main = {
  backgroundColor: "#f8fafc",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "0",
  maxWidth: "600px",
  borderRadius: "12px",
  overflow: "hidden",
  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
};

const header = {
  backgroundColor: "#1E40AF",
  padding: "32px 40px",
  textAlign: "center" as const,
};

const brandName = {
  color: "#ffffff",
  fontSize: "28px",
  fontWeight: "bold",
  margin: "0 0 8px",
  letterSpacing: "-0.5px",
};

const brandTagline = {
  color: "#94a3b8",
  fontSize: "14px",
  margin: "0",
};

const content = {
  padding: "40px",
};

const h1 = {
  color: "#1e293b",
  fontSize: "28px",
  fontWeight: "bold",
  margin: "0 0 16px",
  textAlign: "center" as const,
};

const text = {
  color: "#475569",
  fontSize: "16px",
  lineHeight: "24px",
  margin: "0 0 16px",
};

const section = {
  backgroundColor: "#f1f5f9",
  borderRadius: "8px",
  padding: "24px",
  margin: "24px 0",
};

const sectionTitle = {
  color: "#1e293b",
  fontSize: "14px",
  fontWeight: "bold",
  textTransform: "uppercase" as const,
  letterSpacing: "0.5px",
  margin: "0 0 16px",
};

const row = {
  color: "#475569",
  fontSize: "15px",
  lineHeight: "24px",
  margin: "0 0 12px",
};

const label = {
  color: "#1e293b",
  fontWeight: "600",
  marginRight: "8px",
};

const button = {
  backgroundColor: "#3b82f6",
  borderRadius: "8px",
  color: "#ffffff",
  fontSize: "16px",
  fontWeight: "600",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "block",
  width: "100%",
  padding: "16px",
  margin: "32px 0 0",
  border: "none",
};

const footer = {
  backgroundColor: "#f8fafc",
  padding: "24px 40px",
  textAlign: "center" as const,
  borderTop: "1px solid #e2e8f0",
};

const footerText = {
  color: "#64748b",
  fontSize: "13px",
  lineHeight: "20px",
  margin: "0 0 8px",
};
