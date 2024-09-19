import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

const Contact = () => {
  const [modalContent, setModalContent] = useState(null);

  const openModal = (content) => {
    setModalContent(content);
  };

  const closeModal = () => {
    setModalContent(null);
  };

  const redirectToWhatsApp = () => {
    window.open('https://wa.me/+919443932288', '_blank');
  };

  const redirectToLinkedIn = () => {
    window.open('https://www.linkedin.com/in/srini-vash-33b6a5316/', '_blank');
  };

  const redirectToGmail = () => {
    window.open('mailto:srinnivassh@gmail.com', '_self');
  };

  const redirectToInstagram = () => {
    window.open('https://www.instagram.com/srinivash_cb/', '_blank');
  };

  const iconHolderRef = useRef(null);
  const textAnimatRef = useRef(null);
  const modalRef = useRef(null);
  const modalContentRef = useRef(null);
  const pTagRef = useRef(null);

  useEffect(() => {
    // Function to handle animations when an element enters the viewport
    const animateOnScroll = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          if (target.classList.contains('icon_holder')) {
            gsap.fromTo('.icon_holder button', { opacity: 0, y: 50 }, {
              opacity: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.2,
              ease: 'power3.out',
            });
          } else if (target.classList.contains('text_animat')) {
            gsap.fromTo('.text_animat', { opacity: 0, scale: 0 }, {
              opacity: 1,
              scale: 1,
              duration: 1.5,
              delay: 0.5,
              ease: 'elastic.out(1, 0.3)',
            });
          } else if (target.classList.contains('modal') && modalContent) {
            gsap.fromTo('.modal', { opacity: 0 }, { opacity: 1, duration: 0.5 });
            gsap.fromTo('.modal_content', { y: -50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 });
          } else if (target.classList.contains('p_tag')) {
            gsap.fromTo('.p_tag', { opacity: 0, y: 20 }, {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
            });
          }
          observer.unobserve(target); // Stop observing once animated
        }
      });
    };

    const observer = new IntersectionObserver(animateOnScroll, {
      threshold: 0.5, // Trigger animation when 50% of the element is in the viewport
    });

    if (iconHolderRef.current) observer.observe(iconHolderRef.current);
    if (textAnimatRef.current) observer.observe(textAnimatRef.current);
    if (modalRef.current) observer.observe(modalRef.current);
    if (pTagRef.current) observer.observe(pTagRef.current);

    return () => {
      if (iconHolderRef.current) observer.unobserve(iconHolderRef.current);
      if (textAnimatRef.current) observer.unobserve(textAnimatRef.current);
      if (modalRef.current) observer.unobserve(modalRef.current);
      if (pTagRef.current) observer.unobserve(pTagRef.current);
    };
  }, [modalContent]);

  return (
    <div className='contact_main_container'>
      <p className='p_tag' ref={pTagRef}>great things start with small moves</p>
      <div className="icon_holder" ref={iconHolderRef}>
        <button onClick={redirectToLinkedIn}>
          <img src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1726646284/Portfolio/Contact/linkedin_aa3e6y.png" alt="LinkedIn" />
        </button>
        <button onClick={redirectToGmail}>
          <img src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1726646283/Portfolio/Contact/gmail_zzuewj.png" alt="Gmail" />
        </button>
        <button onClick={redirectToInstagram}>
          <img src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1726646284/Portfolio/Contact/instagram_aqa0ur.png" alt="Instagram" />
        </button>
        <button onClick={redirectToWhatsApp}>
          <img src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1726646284/Portfolio/Contact/whatsapp_1_gh08ur.png" alt="WhatsApp" />
        </button>
      </div>
      <span className='text_animat' ref={textAnimatRef}>
        Srinivash
      </span>

      {/* Modal */}
      {modalContent && (
        <div className="modal" ref={modalRef}>
          <div className="modal_content" ref={modalContentRef}>
            <span className="close" onClick={closeModal}>&times;</span>
            <p>{modalContent}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;
