import { useEffect, useState } from "react";


const carousel = () => {
    const slides = [
        {
            image: '/calendar.png',
            title: 'Calendrier & Rendez-vous',
            desc: 'Vue hebdomadaire des créneaux de consultation avec suivi des statuts en temps réel.'
        },
        {
            image: '/patients.png',
            title: 'Gestion des Patients',
            desc: 'Base de données patients complète avec matricule, contact et statut de mutuelle/assurance.'
        },

        {
            image: '/parametre.png',
            title: 'Paramètres du Cabinet',
            desc: 'Configuration des horaires, durée des créneaux (45 min), devises et matricule fiscal.'
        }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    };

    // Défilement automatique optionnel toutes les 5 secondes
    useEffect(() => {
        const timer = setInterval(() => {
            nextSlide();
        }, 5000);
        return () => clearInterval(timer);
    }, [currentIndex]);
    return (
        <section id="apercu" className="section section-alt">
            <div className="container">
                <div className="section-header">
                    <h2>Découvrez l'interface en action</h2>
                    <p>Une expérience fluide, optimisée pour un travail quotidien rapide et précis.</p>
                </div>

                <div className="carousel-container">
                    {/* Fenêtre de l'image */}
                    <div className="carousel-window">
                        <img
                            src={slides[currentIndex].image}
                            alt={slides[currentIndex].title}
                            className="carousel-image"
                        />

                        {/* Bouton Précédent */}
                        <button onClick={prevSlide} className="carousel-btn btn-prev" aria-label="Précédent">
                            &#10094;
                        </button>

                        {/* Bouton Suivant */}
                        <button onClick={nextSlide} className="carousel-btn btn-next" aria-label="Suivant">
                            &#10095;
                        </button>
                    </div>

                    {/* Légende du Slide */}
                    <div className="carousel-caption">
                        <h3>{slides[currentIndex].title}</h3>
                        <p>{slides[currentIndex].desc}</p>
                    </div>

                    {/* Indicateurs (dots) */}
                    <div className="carousel-dots">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`dot ${currentIndex === index ? 'active' : ''}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default carousel;