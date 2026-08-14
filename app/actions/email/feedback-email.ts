"use server";

import { render } from "@react-email/render";
import FeedbackEmail from "@/emails/FeedbackEmail";
import { getResendClient, getToEmail, getFromEmail, getEmailHeaders } from "./utils";
import { feedbackSchema, FeedbackFormData } from "./schemas";
import {z} from "zod";

export async function sendFeedbackEmail(formData: FeedbackFormData) {
  try {
    const validatedData = feedbackSchema.parse(formData);

    const emailHtml = await render(
      FeedbackEmail({
        name: validatedData.name,
        email: validatedData.email,
        service: validatedData.service,
        rating: validatedData.rating,
        review: validatedData.review,
      })
    );

    const stars = "★".repeat(validatedData.rating) + "☆".repeat(5 - validatedData.rating);
    const plainText = `
        New Customer Feedback from ${validatedData.name}
        LaundryLine Roma - Premium Laundry Services
        
        Customer Information:
        Name: ${validatedData.name}
        Email: ${validatedData.email}
        
        Feedback Details:
        Service: ${validatedData.service}
        Rating: ${stars}/5
        ${validatedData.review ? `Comments: ${validatedData.review}` : ''}
        
        ---
        © ${new Date().getFullYear()} LaundryLine Roma. All rights reserved.
        Providing exceptional laundry services to tour groups across Rome.
        Contact us at info@laundrylineroma.com
        `.trim();

    const resend = getResendClient();
    const { data, error } = await resend.emails.send({
      from: `LaundryLine Roma <${getFromEmail()}>`,
      to: [getToEmail()],
      subject: `New Feedback from ${validatedData.name}`,
      html: emailHtml,
      text: plainText,
      replyTo: validatedData.email,
      headers: getEmailHeaders(),
    });

    if (error) {
      console.error("Resend error:", error);
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (error) {
    console.error("Feedback email error:", error);
    if (error instanceof z.ZodError) {
      return { success: false, error: "Validation error: " + error.errors[0].message };
    }
    return { success: false, error: "Failed to send feedback email" };
  }
}
