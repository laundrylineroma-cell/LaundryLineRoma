import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

interface FeedbackEmailProps {
  name: string;
  email: string;
  service: string;
  rating: number;
  review?: string;
}

export function FeedbackEmail({
  name,
  email,
  service,
  rating,
  review,
}: FeedbackEmailProps) {
  const stars = "★".repeat(rating) + "☆".repeat(5 - rating);

  return (
    <Html>
      <Head />
      <Preview>New Feedback from {name} - LaundryLine Roma</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Text style={brandName}>LaundryLine Roma</Text>
            <Text style={brandTagline}>Premium Laundry Services</Text>
          </Section>

          <Section style={content}>
            <Heading style={h1}>New Customer Feedback</Heading>
            <Text style={text}>You have received new feedback from a customer:</Text>

            <Section style={section}>
              <Text style={sectionTitle}>Customer Information</Text>
              <Text style={row}>
                <span style={label}>Name:</span> {name}
              </Text>
              <Text style={row}>
                <span style={label}>Email:</span> {email}
              </Text>
            </Section>

            <Section style={section}>
              <Text style={sectionTitle}>Feedback Details</Text>
              <Text style={row}>
                <span style={label}>Service:</span> {service}
              </Text>
              <Text style={row}>
                <span style={label}>Rating:</span> <span style={starsStyle}>{stars}</span>
              </Text>
            </Section>

            {review && (
              <Section style={section}>
                <Text style={sectionTitle}>Comments</Text>
                <Text style={text}>{review}</Text>
              </Section>
            )}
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

export default FeedbackEmail;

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

const starsStyle = {
  fontSize: "20px",
  color: "#f59e0b",
  letterSpacing: "4px",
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
