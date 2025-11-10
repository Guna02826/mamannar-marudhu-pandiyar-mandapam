import sgMail from "@sendgrid/mail";

export const sendMail = async (name, email, phone, date, message) => {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);

  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const userMsg = {
    to: email,
    from: process.env.EMAIL_USER,
    subject: "Booking Request Registered – Mamannar Marudhu Pandiyar Mandapam",
    text: `Hi ${name}, your booking for ${formattedDate} has been received.`,
    html: `
      <h3>Thank you, ${name}!</h3>
      <p>Your booking details:</p>
      <ul>
        <li><b>Date:</b> ${formattedDate}</li>
        <li><b>Phone:</b> ${phone}</li>
        <li><b>Message:</b> ${message}</li>
      </ul>
      <p>We’ll contact you soon to confirm the arrangements.</p>
      <p>– Mamannar Marudhu Pandiyar Mandapam</p>
    `,
  };

  const adminMsg = {
    to: process.env.EMAIL_USER,
    from: process.env.EMAIL_USER,
    subject: `New Booking from ${name}`,
    text: `New booking from ${name} (${email}) on ${formattedDate}`,
    html: `
      <h3>New Booking Received</h3>
      <ul>
        <li><b>Name:</b> ${name}</li>
        <li><b>Email:</b> ${email}</li>
        <li><b>Phone:</b> ${phone}</li>
        <li><b>Date:</b> ${formattedDate}</li>
        <li><b>Message:</b> ${message}</li>
      </ul>
    `,
  };

  await sgMail.send(userMsg);
  await sgMail.send(adminMsg);
};
