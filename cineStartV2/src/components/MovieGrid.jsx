import MovieCard from './MovieCard';
import './MovieGrid.css';
import i1 from '../assets/i1.webp';
import i2 from '../assets/i2.webp';
import i3 from '../assets/i3.webp';
import i4 from '../assets/i4.webp';
import p1 from '../assets/p1.webp';
import p2 from '../assets/p2.webp';
import p3 from '../assets/p3.webp';
import p4 from '../assets/p4.webp';
import f1 from '../assets/f1.webp';
import f2 from '../assets/f2.webp';
import f3 from '../assets/f3.webp';
import f4 from '../assets/f4.webp';
import pe1 from '../assets/pe1.webp';
import pe2 from '../assets/pe2.webp';
import pe3 from '../assets/pe3.webp';
import pe4 from '../assets/pe4.webp';
import h1 from '../assets/h1.jpg';
import h2 from '../assets/h2.jpeg';
import h3 from '../assets/h3.jpg';
import h4 from '../assets/h4.jpg';

const MovieGrid = () => {
  const categories = [
    'En cartelera',
    'Próximamente',
    'Favoritas',
    'Preventa'
  ];

  const carteleraMovies = [
    { title: 'Película 1', image: i1, badge: { type: 'dob', text: 'DOB' } },
    { title: 'Película 2', image: i2, badge: { type: 'estreno', text: 'Estreno' } },
    { title: 'Película 3', image: i3, badge: { type: 'dob', text: 'DOB' } },
    { title: 'Película 4', image: i4, badge: null }
  ];

  const proximamenteMovies = [
    { title: 'Película 5', image: p1, badge: { type: 'estreno', text: 'Estreno' } },
    { title: 'Película 6', image: p2, badge: null },
    { title: 'Película 7', image: p3, badge: { type: 'dob', text: 'DOB' } },
    { title: 'Película 8', image: p4, badge: { type: 'estreno', text: 'Estreno' } }
  ];

  const favoritesMovies = [
    { title: 'Película 9', image: f1, badge: null },
    { title: 'Película 10', image: f2, badge: { type: 'estreno', text: 'Estreno' } },
    { title: 'Película 11', image: f3, badge: { type: 'dob', text: 'DOB' } },
    { title: 'Película 12', image: f4, badge: null }
  ];

  const preventaMovies = [
    { title: 'Película 13', image: pe1, badge: { type: 'estreno', text: 'Estreno' } },
    { title: 'Película 14', image: pe2, badge: { type: 'dob', text: 'DOB' } },
    { title: 'Película 15', image: pe3, badge: null },
    { title: 'Película 16', image: pe4, badge: { type: 'estreno', text: 'Estreno' } }
  ];

  const movies = [
    { title: 'Super Mario Galaxy', image: h1, category: 'Aventura / Animación', badge: { type: 'dob', text: 'DOB' } },
    { title: 'Suegros Siniestros', image: h2, category: 'Comedia / Drama', badge: { type: 'estreno', text: 'Estreno' } },
    { title: 'Fin del Mundo', image: h3, category: 'Acción / Suspenso', badge: { type: 'dob', text: 'DOB' } },
    { title: 'La Estación del Terror', image: h4, category: 'Terror / Suspenso', badge: null }
  ];

  return (
    <div className="movie-grid-container">
      <div className="movie-grid-content">
        <h1 className="main-title">Películas</h1>
        {/* Category Buttons like image 2 */}
        <div className="category-tabs">
          {categories.map((cat, index) => (
            <a 
              key={index} 
              href={`#${cat.toLowerCase().replace(/\s+/g, '-')}`} 
              className="category-tab-btn"
            >
              {cat}
            </a>
          ))}
        </div>

        {/* Sections for each category */}
        <div className="sections-container">
          {categories.map((cat, catIndex) => {
            let moviesToShow;
            if (catIndex === 0) moviesToShow = carteleraMovies;
            else if (catIndex === 1) moviesToShow = proximamenteMovies;
            else if (catIndex === 2) moviesToShow = favoritesMovies;
            else moviesToShow = preventaMovies;
            
            return (
              <div 
                key={catIndex} 
                className="movie-section" 
                id={cat.toLowerCase().replace(/\s+/g, '-')}
              >
                <h2 className="section-title">{cat}</h2>
                <div className="movie-grid">
                  {moviesToShow.map((movie, movieIndex) => (
                    <MovieCard 
                      key={movieIndex}
                      title={movie.title}
                      image={movie.image}
                      badge={catIndex < 2 ? movie.badge : null}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MovieGrid;
