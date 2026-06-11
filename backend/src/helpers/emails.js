import nodemailer from 'nodemailer'

const emailOlvidePassword = async ({email, nombre, token}) => {

    const transport = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_PASSWORD
        }
    })
    

    const info = await transport.sendMail({
        from: '-> EVENTIFY <-' + process.env.GMAIL_USER + '>',
        to: email,
        subject: 'Reestablece tu Password en Eventify.com',
        text: 'Reestablece tu Password en Eventify.com',
        html: `
            <p>Hola ${nombre}, has solicitado reestablecer tu password en Eventify.com</p>
            <p>Sigue el siguiente enlace para generar un password nuevo: </p>
            <a href="${process.env.FRONTEND_URL}/api/nueva-contrasena/${token}">Nueva Contraseña</a>
            <p>Si tú no solicitaste el cambio de password, puedes ignorar el mensaje</p>
        `
    })

    console.log("Mensaje enviado: %s", info.messageId);
}

export default emailOlvidePassword