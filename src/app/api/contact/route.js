import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { name, email, phone, service, message } = await request.json();

    // Validate the input
    if (!name || !email || !phone || !message) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }

    // Configure Nodemailer transporter
    // Note: The user needs to set SMTP_EMAIL and SMTP_PASSWORD in their environment variables.
    // For Gmail, SMTP_PASSWORD should be an App Password, not the regular account password.
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.SMTP_EMAIL || 'kavin609@gmail.com', // fallback to target email if not set
        pass: process.env.SMTP_PASSWORD || 'your_app_password_here', // Requires an app password
      },
    });

    // Email options
    const mailOptions = {
      from: process.env.SMTP_EMAIL || 'kavin609@gmail.com',
      to: 'kavin609@gmail.com', // Send to the owner
      replyTo: email, // Reply to the person who submitted the form
      subject: `New Quotation Request: ${service} from ${name}`,
      text: `
        You have received a new quotation request from your website:
        
        Name: ${name}
        Email: ${email}
        Phone: ${phone}
        Service Requested: ${service}
        
        Message / Requirements:
        ${message}
      `,
      html: `
        <h2>New Quotation Request</h2>
        <p>You have received a new quotation request from your website.</p>
        <table style="width:100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px; border: 1px solid #ddd;"><strong>Name:</strong></td>
            <td style="padding: 8px; border: 1px solid #ddd;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #ddd;"><strong>Email:</strong></td>
            <td style="padding: 8px; border: 1px solid #ddd;">${email}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #ddd;"><strong>Phone:</strong></td>
            <td style="padding: 8px; border: 1px solid #ddd;">${phone}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #ddd;"><strong>Service:</strong></td>
            <td style="padding: 8px; border: 1px solid #ddd;">${service}</td>
          </tr>
        </table>
        <h3>Message / Requirements:</h3>
        <p style="white-space: pre-wrap;">${message}</p>
      `,
    };

    // Send the email
    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: 'Email sent successfully!' }, { status: 200 });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json({ error: 'Failed to send email. Please ensure SMTP credentials are correct.' }, { status: 500 });
  }
}
