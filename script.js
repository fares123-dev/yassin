window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  const btnTop = document.getElementById("btnTop");

  if (window.scrollY > 50) {
    btnTop.style.display = "block";
  } else {
    btnTop.style.display = "none";
  }

  // Animation
  document.querySelectorAll(".produit-card").forEach((card) => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      card.classList.add("visible");
    }
  });
});

document.getElementById("btnTop").addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

function toggleMenu() {
  const nav = document.getElementById("navLinks");
  nav.classList.toggle("active");
}
function sendToWhatsApp(event) {
  event.preventDefault();

  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (nom && email && message) {
    const text = `👤 الاسم: ${nom}%0A📧 الإيميل: ${email}%0A💬 الرسالة: ${message}`;
    const phone = "212604813410";
    const url = `https://wa.me/${phone}?text=${text}`;
    window.open(url, "_blank");
  } else {
    alert("عفاك عمر جميع الخانات.");
  }
}
function openImage(src) {
  document.getElementById("popup-img").src = src;
  document.getElementById("image-popup").style.display = "flex";
}

function closeImage() {
  document.getElementById("image-popup").style.display = "none";
}
function openImage(src) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  lightboxImg.src = src;
  lightbox.style.display = "flex";
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  lightbox.style.display = "none";
}
