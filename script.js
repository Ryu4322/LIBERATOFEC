const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
const loader = document.getElementById('loader');
const toTop = document.getElementById('toTop');
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotPanel = document.getElementById('chatbotPanel');
const chatMessages = document.getElementById('chatMessages');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const heroCarousel = document.getElementById('heroCarousel');
const header = document.getElementById('header');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
}

if (loader) {
  window.addEventListener('load', () => {
    loader.classList.add('is-hidden');
  });
}

if (toTop) {
  window.addEventListener('scroll', () => {
    toTop.style.display = window.scrollY > 400 ? 'grid' : 'none';
  });
  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 10);
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll('.fade-in').forEach((element) => {
  observer.observe(element);
});

if (heroCarousel) {
  const slides = heroCarousel.querySelectorAll('.hero__bg');
  let currentIndex = 0;

  if (slides.length > 1) {
    setInterval(() => {
      slides[currentIndex].classList.remove('is-active');
      currentIndex = (currentIndex + 1) % slides.length;
      slides[currentIndex].classList.add('is-active');
    }, 4500);
  }
}

const quickReplies = {
  produtos: 'Temos fécula de mandioca, polvilho doce e polvilho azedo. Quer uma ficha técnica?',
  orcamento: 'Perfeito! Envie sua demanda no formulário e retornaremos com uma proposta.',
  localizacao: 'Estamos no Paraná, com logística para todo o Brasil.',
  whatsapp: 'Nos chame no WhatsApp comercial para atendimento imediato.',
  horario: 'Atendemos de segunda a sexta, das 8h às 18h.',
};

if (chatbotToggle && chatbotPanel) {
  chatbotToggle.addEventListener('click', () => {
    chatbotPanel.classList.toggle('is-open');
  });
}

const addChatMessage = (text, type = 'bot') => {
  if (!chatMessages) return;
  const message = document.createElement('div');
  message.className = `msg msg--${type}`;
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
};

document.querySelectorAll('[data-chat]').forEach((button) => {
  button.addEventListener('click', () => {
    const key = button.getAttribute('data-chat');
    addChatMessage(button.textContent, 'user');
    addChatMessage(quickReplies[key] || 'Vamos conversar!');
  });
});

const openLightbox = (src, alt) => {
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = src;
  lightboxImg.alt = alt || 'Imagem ampliada';
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
};

const closeLightbox = () => {
  if (!lightbox) return;
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
};

document.querySelectorAll('img[data-lightbox="true"]').forEach((img) => {
  img.addEventListener('click', () => {
    openLightbox(img.src, img.alt);
  });
});

if (lightboxClose) {
  lightboxClose.addEventListener('click', closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
}

const faqItems = document.querySelectorAll('.faq__item');
faqItems.forEach((item) => {
  const button = item.querySelector('.faq__question');
  if (!button) return;
  button.addEventListener('click', () => {
    item.classList.toggle('is-open');
  });
});

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav a');

const setActiveLink = (id) => {
  navLinks.forEach((link) => {
    link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
  });
};

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActiveLink(entry.target.id);
      }
    });
  },
  { threshold: 0.35 }
);

sections.forEach((section) => {
  sectionObserver.observe(section);
});