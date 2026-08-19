import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Transporter Nodemailer
function createTransporter() {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = parseInt(process.env.SMTP_PORT || '587', 10);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    console.warn('⚠️ [Avertissement] SMTP_USER ou SMTP_PASS n\'est pas encore configuré dans le fichier .env');
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass,
    },
  });
}

// Endpoint de vérification de l'état du serveur
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    server: 'The Office Backend',
    smtpConfigured: Boolean(process.env.SMTP_USER && process.env.SMTP_PASS),
  });
});

// Endpoint d'envoi d'email depuis le formulaire de contact
app.post('/api/contact', async (req, res) => {
  console.log('here')
  try {
    const { name, email, subject, message } = req.body;

    // Validation des champs
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        error: 'Veuillez remplir tous les champs obligatoires (nom, email, sujet, message).',
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Veuillez fournir une adresse email valide.',
      });
    }

    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || 'moezbj.93@gmail.com';
    const senderUser = process.env.SMTP_USER;
    const senderPass = process.env.SMTP_PASS;

    if (!senderUser || !senderPass) {
      console.error('❌ Configuration SMTP manquante dans .env (SMTP_USER ou SMTP_PASS manquant)');
      return res.status(500).json({
        success: false,
        error: 'Le service d\'envoi d\'email n\'est pas encore configuré sur le serveur (identifiants SMTP manquants dans .env).',
      });
    }

    const transporter = createTransporter();

    // Contenu HTML soigné du mail
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #0f172a; }
          .card { background-color: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; max-width: 600px; margin: 0 auto; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); }
          .header { background-color: #2563eb; color: #ffffff; padding: 24px; text-align: left; }
          .header h1 { margin: 0; font-size: 20px; font-weight: 700; }
          .header p { margin: 4px 0 0 0; font-size: 13px; opacity: 0.9; }
          .content { padding: 24px; line-height: 1.6; }
          .field { margin-bottom: 16px; }
          .label { font-size: 12px; font-weight: 700; text-transform: uppercase; color: #64748b; margin-bottom: 4px; letter-spacing: 0.05em; }
          .value { font-size: 15px; color: #0f172a; background: #f1f5f9; padding: 10px 14px; border-radius: 6px; border: 1px solid #e2e8f0; }
          .message-box { font-size: 15px; color: #0f172a; background: #ffffff; padding: 14px; border-radius: 6px; border: 1px solid #e2e8f0; white-space: pre-wrap; }
          .footer { background-color: #f8fafc; padding: 16px 24px; font-size: 12px; color: #94a3b8; text-align: center; border-top: 1px solid #e2e8f0; }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="header">
            <h1>Nouveau message de contact</h1>
            <p>The Office — Practice Management</p>
          </div>
          <div class="content">
            <div class="field">
              <div class="label">Expéditeur</div>
              <div class="value"><strong>${escapeHtml(name)}</strong> &lt;${escapeHtml(email)}&gt;</div>
            </div>
            <div class="field">
              <div class="label">Sujet</div>
              <div class="value">${escapeHtml(subject)}</div>
            </div>
            <div class="field">
              <div class="label">Message</div>
              <div class="message-box">${escapeHtml(message)}</div>
            </div>
          </div>
          <div class="footer">
            Cet email a été envoyé automatiquement depuis le formulaire de contact de The Office.
          </div>
        </div>
      </body>
      </html>
    `;

    // Contenu texte brut
    const textContent = `Nouveau message de contact (The Office)\n\nNom: ${name}\nEmail: ${email}\nSujet: ${subject}\n\nMessage:\n${message}`;

    const mailOptions = {
      from: `"${process.env.CONTACT_SENDER_NAME || 'The Office Contact'}" <${senderUser}>`,
      to: receiverEmail,
      replyTo: email,
      subject: `[The Office] ${subject} - ${name}`,
      text: textContent,
      html: htmlContent,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ Email envoyé avec succès : ID ${info.messageId}`);

    return res.status(200).json({
      success: true,
      message: 'Votre message a été envoyé avec succès !',
      messageId: info.messageId,
    });
  } catch (error) {
    console.error('❌ Erreur lors de l\'envoi de l\'email :', error);
    return res.status(500).json({
      success: false,
      error: 'Une erreur est survenue lors de l\'envoi de votre message. Veuillez vérifier votre configuration SMTP.',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
});

// Échappement basique des caractères HTML pour la sécurité
function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

app.listen(PORT, () => {
  console.log(`🚀 Serveur API The Office démarré sur http://localhost:${PORT}`);
  console.log(`📧 Endpoint contact disponible sur http://localhost:${PORT}/api/contact`);
});
