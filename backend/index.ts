
import { Elysia, t } from "elysia";
import cors from "@elysiajs/cors";
import { Resend } from "resend";

const resendApiKey = Bun.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

const contactEmail = Bun.env.CONTACT_TO_EMAIL || Bun.env.SMTP_USER;

const fromEmail =
  Bun.env.RESEND_FROM_EMAIL || "Aurelia Residences <onboarding@resend.dev>";

const allowedOrigins = [
  "http://localhost:3000",
  Bun.env.FRONTEND_URL,
].filter((origin): origin is string => Boolean(origin));

const app = new Elysia()
  .use(
    cors({
      origin: allowedOrigins,
    })
  )

  .get("/", () => ({
    message: "Aurelia Residences Backend is running!",
    status: "Online",
  }))

  .get("/api/health", () => ({
    success: true,
    message: "Backend is healthy",
  }))

  .post(
    "/api/contact",
    async ({ body, set }) => {
      try {
        if (!resend || !contactEmail) {
          set.status = 500;
          return {
            success: false,
            message: "Email configuration is missing.",
          };
        }

        const { name, email, phone, preferredDate, message } = body;

        const result = await resend.emails.send({
          from: fromEmail,
          to: [contactEmail],
          replyTo: email,
          subject: `New Viewing Request from ${name}`,

          text: `
A new private viewing request has been received.

Customer Name: ${name}
Email Address: ${email}
Phone Number: ${phone}
Preferred Viewing Date: ${preferredDate}

Message:
${message || "No additional message provided."}
          `,

          html: `
            <h2>New Private Viewing Request</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Preferred Date:</strong> ${preferredDate}</p>
            <p><strong>Message:</strong> ${message || "No additional message"}</p>
          `,
        });

        if (result.error) {
          throw new Error(result.error.message);
        }

        console.log("Viewing request email sent:", result.data?.id);

        return {
          success: true,
          message: "Your viewing request has been sent successfully!",
        };
      } catch (error) {
        console.error("Email sending failed:", error);

        set.status = 500;

        return {
          success: false,
          message: "Unable to send your request. Please try again.",
        };
      }
    },
    {
      body: t.Object({
        name: t.String({ minLength: 2 }),
        email: t.String({ format: "email" }),
        phone: t.String({ minLength: 7 }),
        preferredDate: t.String({ minLength: 1 }),
        message: t.Optional(t.String()),
      }),
    }
  )
  .listen({
    port: Number(Bun.env.PORT ?? 3001),
    hostname: "0.0.0.0",
  });

console.log(
  `Aurelia backend running at http://${app.server?.hostname}:${app.server?.port}`
);
