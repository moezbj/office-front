import React, { useState } from 'react';
import Carousel from './carrousel';
import './App.css';

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<{
    type: 'idle' | 'loading' | 'success' | 'error';
    message: string;
  }>({ type: 'idle', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: 'loading', message: 'Envoi du message en cours...' });

    try {
      const response = await fetch('https://api-contactv1.netlify.app/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      console.log('data', response)

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Une erreur est survenue lors de l'envoi.");
      }

      setStatus({
        type: 'success',
        message: 'Votre message a été envoyé avec succès ! Nous vous répondrons sous 24h.',
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Impossible d'envoyer le message.";
      setStatus({
        type: 'error',
        message: errorMessage,
      });
    }
  };

  return (
    <div className="page-wrapper">
      {/* Navbar */}
      <nav className="navbar">
        <div className="container">
          <div className="brand">
            <div className="logo-badge">TO</div>
            <div>
              <div className="brand-title">The Office</div>
              <div className="brand-subtitle">Practice Management</div>
            </div>
          </div>
          <div className="nav-links">
            <a href="#apercu">Aperçu</a>
            <a href="#factures-demo">Facturation</a>
            <a href="#totaux-demo">Comptabilité</a>
            <a href="#contact">Contact</a>
          </div>
          <a href="#telecharger" className="btn-primary">Télécharger</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="badge-version">✨ Desktop Electron v1.0 disponible</div>
          <h1>Pilotez votre cabinet médical en toute sérénité.</h1>
          <p>
            Rendez-vous, suivi patient, facturation instantanée et comptabilité des dépenses : tout votre cabinet centralisé dans une application fluide et sécurisée.
          </p>
          <div className="hero-actions">
            <a href="#telecharger" className="btn-primary">📥 Télécharger pour macOS / Windows</a>
            <a href="#apercu" className="btn-secondary">🖥 Découvrir l'interface</a>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">100%</div>
              <div className="stat-label">Local & Confidentiel</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">0 TND</div>
              <div className="stat-label">Frais cachés</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">1 Clic</div>
              <div className="stat-label">Édition de Facture</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">Auto</div>
              <div className="stat-label">Bilan Dépenses / Revenus</div>
            </div>
          </div>
        </div>
      </section>

      {/*  */}
      <section>{/* --- SECTION VIDÉO 1 : FACTURATION --- */}
        <section id="factures-demo" className="section section-video">
          <div className="container">
            <div className="video-feature-grid">
              <div className="video-text-content">
                <span className="feature-tag">Module Facturation</span>
                <h2>Génération de factures conformes & prêtes à l'impression</h2>
                <p>
                  Émettez des factures professionnelles en quelques clics pour vos patients.
                </p>
                <ul className="feature-checklist">
                  <li>Arrêté du montant converti automatiquement en toutes lettres.</li>
                  <li>Gestion de la taxe et du timbre fiscal.</li>
                  <li>Zone intégrée prête pour le cachet et la signature du praticien.</li>
                  <li>Impression directe ou export PDF instantané.</li>
                </ul>
              </div>

              <div className="video-player-wrapper">
                <video
                  src="/factures.mov"
                  className="feature-video"
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                />
              </div>
            </div>
          </div>
        </section>

        {/* --- SECTION VIDÉO 2 : TOTAUX & DÉPENSES --- */}
        <section id="totaux-demo" className="section section-alt section-video">
          <div className="container">
            <div className="video-feature-grid video-reverse">
              <div className="video-text-content">
                <span className="feature-tag">Comptabilité & Dépenses</span>
                <h2>Suivez vos recettes nettes et maîtrisez vos frais de cabinet</h2>
                <p>
                  Obtenez une visibilité en temps réel sur la rentabilité de votre activité médicale.
                </p>
                <ul className="feature-checklist">
                  <li>Filtrage et bilan financier sur une période définie.</li>
                  <li>Enregistrement détaillé des dépenses du cabinet (charges, personnel, matériel).</li>
                  <li>Calcul automatique du sous-total et du résultat net après déduction des frais.</li>
                </ul>
              </div>

              <div className="video-player-wrapper">
                <video
                  src="/totaux.mov"
                  className="feature-video"
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                />
              </div>
            </div>
          </div>
        </section>
        <Carousel />
      </section>

      {/* Aperçu */}
      <section id="apercu" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>Une interface claire et pensée pour le praticien</h2>
            <p>Découvrez l'environnement épuré conçu pour accélérer vos tâches administratives.</p>
          </div>

          <div className="cards-grid">
            <div className="card">
              <div>
                <div className="card-icon">📅</div>
                <h3>Planning & Rendez-vous</h3>
                <p>Créneaux personnalisés (45 min), comptage automatique : Terminés, En attente ou Annulés.</p>
              </div>
              <div className="card-code-box">
                • Calendrier Semaine / Mois<br />
                • Créneaux 08:00 - 19:00<br />
                • Code couleur par statut
              </div>
            </div>

            <div className="card">
              <div>
                <div className="card-icon">📄</div>
                <h3>Factures & Conformité</h3>
                <p>En-tête cabinet, matricule fiscal, calcul de TVA optionnel, montant écrit en toutes lettres et zone de cachet.</p>
              </div>
              <div className="card-code-box">
                • Arrêté en toutes lettres auto<br />
                • Impression directe & PDF<br />
                • Support Devises (TND, EUR, USD)
              </div>
            </div>

            <div className="card">
              <div>
                <div className="card-icon">📊</div>
                <h3>Suivi des Dépenses & Frais</h3>
                <p>Enregistrez vos frais généraux (loyer, matériel, charges) et déduisez-les automatiquement pour obtenir le total net.</p>
              </div>
              <div className="card-code-box">
                • Bilan mensuel & périodique<br />
                • Frais détaillés avec notes<br />
                • Calcul net automatique
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section id="telecharger" className="cta-banner">
        <div className="container">
          <h2>Prêt à moderniser la gestion de votre cabinet ?</h2>
          <p>Téléchargez The Office dès aujourd'hui et reprenez le contrôle de votre temps et de vos factures.</p>
          <a href="#" className="btn-white">📥 Télécharger l'application Desktop</a>
        </div>
      </section>
      {/* --- SECTION CONTACT --- */}
      <section id="contact" className="section-contact">
        <div className="container">
          <div className="contact-header">
            <h2>Contactez-nous</h2>
            <p>Complete this form and we will get back to you in 24 hours</p>
          </div>

          <div className="contact-wrapper">
            {/* Informations de contact à gauche */}
            <div className="contact-info">
              <div className="info-item">
                <span className="info-icon">📞</span>
                <a href="tel:+21652984142">+216 52 984 142</a>
              </div>
              <div className="info-item">
                <span className="info-icon">＠</span>
                <a href="mailto:moezbj.93@gmail.com">moezbj.93@gmail.com</a>
              </div>
            </div>

            {/* Formulaire à droite */}
            <form className="contact-form-card" onSubmit={handleSubmit}>
              {status.type === 'success' && (
                <div className="form-alert form-alert-success" role="alert">
                  <span className="alert-icon">✓</span>
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div className="form-alert form-alert-error" role="alert">
                  <span className="alert-icon">⚠️</span>
                  <span>{status.message}</span>
                </div>
              )}

              <div className="form-row">
                <div className="input-group">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Nom et prénom *"
                    disabled={status.type === 'loading'}
                  />
                </div>
                <div className="input-group">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Email *"
                    disabled={status.type === 'loading'}
                  />
                </div>
              </div>

              <div className="input-group">
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Sujet *"
                  disabled={status.type === 'loading'}
                />
              </div>

              <div className="input-group">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  required
                  placeholder="Votre message *"
                  disabled={status.type === 'loading'}
                ></textarea>
              </div>

              <button
                type="submit"
                className={`btn-submit ${status.type === 'loading' ? 'btn-submitting' : ''}`}
                disabled={status.type === 'loading'}
              >
                {status.type === 'loading' ? 'ENVOI EN COURS...' : 'ENVOYER'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div>© 2026 The Office — Tous droits réservés.</div>
          <div>Practice Management v1.0.0</div>
        </div>
      </footer>
    </div>
  );
}