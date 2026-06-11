import React, { useState } from 'react';

// Simple CSS-in-JS for presentation styling
const styles = {
  container: {
    fontFamily: 'system-ui, -apple-system, sans-serif',
    maxWidth: '800px',
    margin: '40px auto',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    backgroundColor: '#fff',
    color: '#333',
    textAlign: 'center',
  },
  slide: {
    minHeight: '300px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
  },
  title: {
    fontSize: '2.5rem',
    color: '#4F46E5',
    marginBottom: '20px',
  },
  content: {
    fontSize: '1.25rem',
    lineHeight: '1.6',
    color: '#4B5563',
    maxWidth: '600px',
  },
  nav: {
    marginTop: '30px',
    display: 'flex',
    justifyContent: 'center',
    gap: '15px',
  },
  button: {
    padding: '10px 20px',
    fontSize: '1rem',
    backgroundColor: '#4F46E5',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
  disabledButton: {
    padding: '10px 20px',
    fontSize: '1rem',
    backgroundColor: '#E5E7EB',
    color: '#9CA3AF',
    border: 'none',
    borderRadius: '6px',
    cursor: 'not-allowed',
  }
};

const Presentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Welcome to JSX Slides!",
      content: "This is a fully interactive presentation built entirely in React using JSX. Click 'Next' to explore how it works."
    },
    {
      title: "Why Use JSX?",
      content: "Unlike static PowerPoint slides, JSX allows you to embed live code, state changes, animations, and interactive components directly into your presentation."
    },
    {
      title: "The Power of State",
      content: "Because this runs on React, you can track user inputs, score quizzes, or change themes on the fly. You're currently viewing slide " + (currentSlide + 1) + " of 4!"
    },
    {
      title: "Ready to Build Your Own?",
      content: "You can modify this code template to add your own topics, styles, and interactive elements. The possibilities are endless!"
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.slide}>
        <h1 style={styles.title}>{slides[currentSlide].title}</h1>
        <p style={styles.content}>{slides[currentSlide].content}</p>
      </div>
      
      <div style={styles.nav}>
        <button 
          onClick={prevSlide} 
          disabled={currentSlide === 0}
          style={currentSlide === 0 ? styles.disabledButton : styles.button}
        >
          Previous
        </button>
        <button 
          onClick={nextSlide} 
          disabled={currentSlide === slides.length - 1}
          style={currentSlide === slides.length - 1 ? styles.disabledButton : styles.button}
        >
          Next
        </button>
      </div>
      <div style={{ marginTop: '15px', fontSize: '0.85rem', color: '#9CA3AF' }}>
        Slide {currentSlide + 1} / {slides.length}
      </div>
    </div>
  );
};

export default Presentation;