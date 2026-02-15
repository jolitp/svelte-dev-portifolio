import { SENDGRID_API_KEY } from "$env/static/private";
import sgMail from "@sendgrid/mail";
import { json } from "@sveltejs/kit";

sgMail.setApiKey(SENDGRID_API_KEY)

export async function POST({ request }) {
  const { 
    contactName, 
    contactMail, 
    informationAboutProject 
  } = await request.json()
  
  if ( !contactMail || !contactName || !informationAboutProject ) {
    json({ 
      message: "Could not send Email. Missing data.",
    }, {
      status: 400,
    })
  }
  
  const message = {
    to: "jolitp@gmail.com",
    from: "jolitp@gmail.com",
    subject: 'Contact form on your portifolio',
    html: 
    `Somebody used the contact form on your website.
    <br />
    Name: ${contactName}
    Email: ${contactMail}
    Information about the project:
    <br />
    ${informationAboutProject}`
  } // const message = {

  try {
    await sgMail.send(message)
    return json({ emailSentSuccessfully: true })
  } catch(error) {
    return json({ error }, { status: 500 })
  }
} // export async function POST({ request }) {