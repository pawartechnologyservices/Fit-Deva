import React, { useState, useEffect } from 'react';

const Testimonial = () => {
  const [current, setCurrent] = useState(0);

  const testimonials = [
    {
      id: 1,
      text: "My trainer made it clear to me from the beginning that I would have to work extremely hard to get contest ready, but never once suggested that I couldn’t do it.",
      author: "Michale John",
      image: "data:image/jpeg;base64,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"
    },
    {
      id: 2,
      text: "Joining the program completely changed my life. I feel stronger, happier, and more confident than ever before.",
      author: "Sarah Williams",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8RdsUdYf4NijOdfoAn94IAJve-p4RBoA2KA&s.",
    },
    {
      id: 3,
      text: "The dedication from the trainers made it so much easier to push through the difficult days and stay focused on my goals.",
      author: "John Carter",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDAPHTmmVWas1CnkulXrkRuBz4HC2a9VRzbQ&s"
    }
  ];

  const handlePrev = () => {
    setCurrent(current === 0 ? testimonials.length - 1 : current - 1);
  };

  const handleNext = () => {
    setCurrent(current === testimonials.length - 1 ? 0 : current + 1);
  };

  // Auto slide effect every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000); // Change after 5 seconds

    return () => clearInterval(interval); // clear when component unmount
  }, [testimonials.length]);

  const { text, author, image } = testimonials[current];

  return (
    <section style={styles.testimonialSection}>
      <div style={styles.testimonialHeader}>
        <p style={styles.smallHeading}>Happy Clients</p>
        <h2 style={styles.title}>Our Real Testimonials</h2>
        <div style={styles.underline}></div>
      </div>

      <div style={styles.sliderWrapper}>
        {/* Left Arrow */}
        <div style={styles.arrowLeft} onClick={handlePrev}>
          &lt;
        </div>

        <div style={styles.testimonialContent}>
          {/* Left side */}
          <div style={styles.testimonialText}>
            <div style={styles.quoteMark}>❝</div>
            <div style={styles.ratingStars}>⭐⭐⭐⭐⭐</div>
            <p style={styles.testimonialMessage}>{text}</p>
            <p style={styles.testimonialAuthor}>- {author}</p>
          </div>

          {/* Right side */}
          <div style={styles.testimonialImage}>
            <img src={image} alt={author} style={styles.image} />
          </div>
        </div>

        {/* Right Arrow */}
        <div style={styles.arrowRight} onClick={handleNext}>
          &gt;
        </div>
      </div>
    </section>
  );
};

const styles = {
  testimonialSection: {
    backgroundColor: '#f9f3f0',
    padding: '60px 20px',
    fontFamily: "'Arial', sans-serif",
    textAlign: 'center',
    minHeight: '100vh',
    position: 'relative',
  },
  testimonialHeader: {
    marginBottom: '30px',
  },
  smallHeading: {
    fontSize: '1.5rem',
    color: '#730225',
    letterSpacing: '2px',
    marginBottom: '-1rem',
    marginTop: '5px',
    fontFamily: "'Parisienne', cursive",
  },
  title: {
    fontSize: '2.8rem',
    fontWeight: 'bold',
    color: '#730225',
    marginBottom: '-10px',
    marginTop: '20px',
    fontFamily: "'Dancing Script', cursive",
  },
  underline: {
    width: '300px',
    height: '3px',
    backgroundColor: '#730225',
    margin: '0 auto',
  },
  sliderWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  testimonialContent: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: '1200px',
    width: '100%',
    flexWrap: 'wrap',
    padding: '20px',
  },
  testimonialText: {
    flex: '1',
    minWidth: '300px',
    maxWidth: '500px',
    textAlign: 'left',
    padding: '20px',
  },
  quoteMark: {
    fontSize: '4rem',
    color: '#730225',
    marginBottom: '10px',
  },
  ratingStars: {
    fontSize: '1.8rem',
    color: '#ffcc00',
    marginBottom: '15px',
  },
  testimonialMessage: {
    fontSize: '1.3rem',
    // fontStyle: 'italic',
    color: '#730225',
    marginBottom: '20px',
    lineHeight: '1.6',
  },
  testimonialAuthor: {
    fontSize: '1.5rem',
    color: '#730225',
    fontWeight: 'bold',
    marginTop: '10px',
    fontFamily:'cursive', // Cursive font
  },
  testimonialImage: {
    flex: '1',
    minWidth: '300px',
    maxWidth: '400px',
    padding: '20px',
  },
  image: {
    width: '100%',
    height: 'auto',
    objectFit: 'cover',
    borderRadius: '5px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
  },
  arrowLeft: {
    position: 'absolute',
    left: '100px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#730225',
    fontSize: '3rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    zIndex: 10,
  },
  arrowRight: {
    position: 'absolute',
    right: '100px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#730225',
    fontSize: '3rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    zIndex: 10,
  },
};

export default Testimonial;
