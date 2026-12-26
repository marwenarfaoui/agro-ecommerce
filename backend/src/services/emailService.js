const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendOrderConfirmation = async (toEmail, orderId, orderItems, totalAmount) => {
  try {
    const itemsList = orderItems
      .map(item => `<li>${item.productName} x${item.quantity} - ${item.price}€</li>`)
      .join('');

    const mailOptions = {
      from: `"Agro ECommerce" <${process.env.EMAIL_USER}>`,
      to: toEmail,
      subject: `Confirmation de commande #${orderId}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #4CAF50;">Merci pour votre commande !</h2>
          <p>Votre commande <strong>#${orderId}</strong> a été confirmée avec succès.</p>
          
          <h3>Détails de la commande:</h3>
          <ul>
            ${itemsList}
          </ul>
          
          <p><strong>Montant total: ${totalAmount}€</strong></p>
          
          <p>Vous recevrez un email de suivi dès l'expédition de vos produits agricoles.</p>
          
          <hr />
          <p style="color: #4CAF50; text-align: center;">L'équipe Agro ECommerce</p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Email de confirmation envoyé à ${toEmail}`);
    return true;
  } catch (error) {
    console.error('❌ Erreur lors de l\'envoi email:', error);
    throw error;
  }
};

module.exports = { sendOrderConfirmation };
