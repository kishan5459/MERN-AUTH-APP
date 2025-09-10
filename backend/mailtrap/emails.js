import { Error } from "mongoose";
import { PASSWORD_RESET_REQUEST_TEMPLATE, PASSWORD_RESET_SUCCESS_TEMPLATE, VERIFICATION_EMAIL_TEMPLATE } from "./emailTemplates.js";
import { sender, mailtrapClient } from "./mailtrap.config.js";

export const sendVerificationEmail = async (email, verificationToken) => {
  const recipient = [{ email }]

  try{
    const response = await mailtrapClient.send({
      from: sender,
      to: recipient,
      subject: "Verify your email",
      html: VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", verificationToken),
      category: "Email Verification"
    })

    console.log("Email sent successfully", response)
  }
  catch(error){
    console.error("Error sending verification email : ", error)
    //throw new Error(`Error sending verification email : ${error}`)
  }
}

export const sendWelcomeEmail = async (email, name) => {
  const recipient = [{ email }]

  try {
    const response = await mailtrapClient.send({
      from: sender,
      to: recipient,
      template_uuid: "e9a1a801-0291-44fc-a1f7-56d8ab4c8b27",
      template_variables: {
        "company_name": "Auth Company",
        "name": name
      }
    })

    console.log("Welcome Email Sent Successfully : ", response)
  } catch (error) {
    console.error("Error sending Welcome email : ", error)
    //throw new Error(`Error sending Welcome email : ${error}`)
  }
}

export const sendPasswordResetEmail = async (email, resetURL) => {
  const recipient = [{ email }]
  try {
    const response = await mailtrapClient.send({
      from: sender,
      to: recipient,
      subject: "Reset Your Password",
      html: PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}", resetURL),
      category: "Password Reset"
    })
    console.log("password reset email sent successfully : ", response)
  } catch (error) {
    console.error("Error sending password reset email : ", error)
    //throw new Error(`Error sending password reset email : ${error}`)
  }
}

export const sendResetSuccessEmail = async (email) => {
  const recipient = [{ email }]
  try {
    const response = await mailtrapClient.send({
      from: sender,
      to: recipient,
      subject: "Password Reset Successful",
      html: PASSWORD_RESET_SUCCESS_TEMPLATE,
      category: "Password Reset"
    })

    console.log("Password Email Sent Successfully : ", response)
  } catch (error) {
    console.error(`Error sending password reset success email ${error}`);
    //throw new Error(`Error sending password reset success email ${error}`)
  }
}

//====================================================