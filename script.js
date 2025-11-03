// Tombol hamburger dan navbar
const toggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');

// Buka/tutup navbar di HP
toggle.addEventListener('click', () => {
  navbar.classList.toggle('active');
});

// Tutup menu setelah klik link (biar rapi di HP)
navbar.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('active');
  });
});

// Fitur pencarian sederhana
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');

searchBtn.addEventListener('click', () => {
  const query = searchInput.value.trim();
  if (query !== "") {
    alert(`Mencari: ${query}`);
    // Di versi lanjut, kamu bisa arahkan ke halaman pencarian:
    // window.location.href = `search.html?q=${query}`;
  }
});

// ===== Filter Produk Berdasarkan Kategori =====
document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const produkCards = document.querySelectorAll('.produk-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Ubah tombol aktif
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      produkCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
});

// ===== Efek animasi halus di halaman Tentang Kami =====

const aboutSection = document.querySelector('.tentang');

if (aboutSection) {
  window.addEventListener('scroll', () => {
    const sectionTop = aboutSection.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (sectionTop < windowHeight - 150) {
      aboutSection.classList.add('fade-in');
    }
  });
}

// ===== Fitur FAQ Toggle =====
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');

  question.addEventListener('click', () => {
    // Tutup semua yang lain dulu
    faqItems.forEach(i => {
      if (i !== item) {
        i.classList.remove('active');
        i.querySelector('.faq-answer').style.maxHeight = null;
      }
    });

    // Toggle item ini
    item.classList.toggle('active');
    if (item.classList.contains('active')) {
      answer.style.maxHeight = answer.scrollHeight + "px";
    } else {
      answer.style.maxHeight = null;
    }
  });
});
