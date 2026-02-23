import Mailgen from "mailgen";
import nodeMailer from "nodemailer";

const sendEmail = async (options) => {
  const mailGenrerator = new Mailgen({
    theme: "default",
    product: {
      name: "Task manager",
      link: "https://taskmanagerlink.com",
    },
  });
  const emailTextual = mailGenrerator.generatePlaintext(options.mailgenContent);

  const emailHtml = mailGenrerator.generate(options.mailgenContent);

  

  const transporter = nodeMailer.createTransport({
    host: process.env.MAILTRAP_SMTP_HOST,
    port: process.env.MAILTRAP_SMTP_PORT,
    auth: {
      user: process.env.MAILTRAP_SMTP_USER,
      pass: process.env.MAILTRAP_SMTP_PASS,
    },
  });

  const mail = {
    from: "mail.taskmanager@example.com",
    to: options.email,
    subject: options.subject,
    text: emailTextual,
    html: emailHtml,
  };

  try {
    await transporter.sendMail(mail);
  } catch (error) {
    console.error(
      "Email server failed silently. make sure that you are provide your MAILTRAP credential in the .env file",
    );
    console.error("Error:", error);
  }
};

const emailVerificationMailgencontent = (username, verificationURL) => {
  return {
    body: {
      name: username,
      intro: "Welcome to our app! we're happy to interact with you.",
      action: {
        instructions: "Verifiy yourself by click on the button",
        button: {
          color: "#22BC66",
          text: "Confirm you Account",
          link: verificationURL,
        },
      },
      outro:
        "Need help, or have questions? Just reply to this email, we'd love to help.",
    },
  };
};

const passwordResetMailgencontent = (username, passwordResetUrl) => {
  return {
    body: {
      name: username,
      intro: "We got a request to reset the password of your account.",
      action: {
        instructions: "Reset your password by clicked on this button.",
        button: {
          colour: "#22BC66",
          text: "Reset Password",
          link: passwordResetUrl,
        },
      },
      outro:
        "Need help, or have questions? Just reply to this email, we'd love to help.",
    },
  };
};

export {
  emailVerificationMailgencontent,
  passwordResetMailgencontent,
  sendEmail,
};
