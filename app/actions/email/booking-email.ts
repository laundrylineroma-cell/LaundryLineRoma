"use server";

import { render } from "@react-email/render";
import BookingEmail from "@/emails/BookingEmail";
import { getResendClient, getToEmail, getFromEmail, getEmailHeaders } from "./utils";
import { bookingSchema, BookingFormData } from "./schemas";
import {z} from "zod";

export async function sendBookingEmail(formData: BookingFormData) {
  try {
    const validatedData = bookingSchema.parse(formData);

    const emailHtml = await render(
      BookingEmail({
        fullName: validatedData.fullName,
        email: validatedData.email,
        phone: validatedData.phone,
        tourCode: validatedData.tourCode,
        company: validatedData.company,
        hotel: validatedData.hotel,
        date: validatedData.date,
        time: validatedData.time,
        notes: validatedData.notes,
      })
    );

    const plainText = `
        New Booking Request from ${validatedData.fullName}
        LaundryLine Roma - Premium Laundry Services
        
        Customer Information:
        Name: ${validatedData.fullName}
        Email: ${validatedData.email}
        Phone: ${validatedData.phone}
        
        Booking Details:
        Tour Code: ${validatedData.tourCode}
        Company: ${validatedData.company}
        Hotel: ${validatedData.hotel}
        Preferred Date: ${validatedData.date}
        Preferred Time: ${validatedData.time}
        ${validatedData.notes ? `Additional Notes: ${validatedData.notes}` : ''}
        
        ---
        © ${new Date().getFullYear()} LaundryLine Roma. All rights reserved.
        Providing exceptional laundry services to tour groups across Rome.
        Contact us at info@laundrylineroma.com
        `.trim();

    const resend = getResendClient();
    const { data, error } = await resend.emails.send({
      from: `LaundryLine Roma <${getFromEmail()}>`,
      to: [getToEmail()],
      subject: `New Booking Request from ${validatedData.fullName}`,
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
    console.error("Booking email error:", error);
    if (error instanceof z.ZodError) {
      return { success: false, error: "Validation error: " + error.errors[0].message };
    }
    return { success: false, error: "Failed to send booking email" };
  }
}
