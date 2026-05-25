import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';

const apiKey = process.env.RESEND_API_KEY;
const resend = new Resend(apiKey || '');
const fromAddress = process.env.RESEND_FROM_EMAIL || 'Tazvia <onboarding@resend.dev>';
const adminEmail = process.env.RESEND_ADMIN_EMAIL || 'tazviaofficial@gmail.com';

if (!apiKey) {
  throw new Error('RESEND_API_KEY is not configured. Add it to .env.local and restart the server.');
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    // Validate email
    if (!email || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Send confirmation email to subscriber and copy admin
    await resend.emails.send({
      from: fromAddress,
      to: email,
      bcc: adminEmail ? [adminEmail] : undefined,
      subject: 'Welcome to Tazvia Newsletter! 🧃',
      text: `Welcome to Tazvia!\n\nThank you for subscribing to the Tazvia newsletter. You will receive exclusive discounts, product updates, and health tips soon.`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="UTF-8">
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9; border-radius: 8px; }
              .header { background-color: #3B7A24; color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center; }
              .content { background-color: white; padding: 20px; }
              .footer { background-color: #f0f0f0; padding: 15px; text-align: center; font-size: 12px; color: #666; }
              .cta-button { display: inline-block; background-color: #3B7A24; color: white; padding: 12px 30px; border-radius: 25px; text-decoration: none; margin: 20px 0; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Welcome to Tazvia! 🧃</h1>
              </div>
              <div class="content">
                <p>Hi there!</p>
                <p>Thank you for subscribing to the Tazvia Newsletter! You're now part of our community of juice lovers.</p>
                <p>Get ready to receive:</p>
                <ul>
                  <li>✨ Exclusive discounts and special offers</li>
                  <li>🥗 Fresh product updates and new flavors</li>
                  <li>💪 Health tips and nutrition insights</li>
                  <li>🎉 Early access to promotions</li>
                </ul>
                <p>Our premium, 100% natural fruit juices are designed to refresh and energize your daily life. We're excited to share our journey with you!</p>
                <a href="https://www.tazvia.com" class="cta-button">Visit Our Website</a>
                <p>If you have any questions, feel free to reach out to us at <strong>tazviaofficial@gmail.com</strong></p>
              </div>
              <div class="footer">
                <p>© 2026 Tazvia. All rights reserved.</p>
                <p>You're receiving this because you subscribed to our newsletter.</p>
              </div>
            </div>
          </body>
        </html>
      `,
    });

    return NextResponse.json(
      { message: 'Successfully subscribed! Check your email for confirmation.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Subscription error:', error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : 'Failed to process subscription',
      },
      { status: 500 }
    );
  }
}
