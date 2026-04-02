document.addEventListener('DOMContentLoaded', () => {
 console.log ("JS is working");

const slides = document.querySelectorAll('.slide');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
const dotsContainer = document.getElementById('sliderDots');

if (slides.length > 0 && nextBtn && prevBtn) {
   let currentIndex = 0;

    if (dotsContainer) {
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => { currentIndex = i; showSlide(i); });
        dotsContainer.appendChild(dot);
      });
    }

function showSlide(index) {
  slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
      document.querySelectorAll('.dot').forEach((dot, i) => dot.classList.toggle('active', i === index));
    }

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
});

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  showSlide(currentIndex);
});

setInterval(() => {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}, 5000);

showSlide(currentIndex);
}

const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
 navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
 });
}

const faceBtn = document.getElementById("faceBtn");
const lipsBtn = document.getElementById("lipsBtn");
const eyesBtn = document.getElementById("eyesBtn");

if (faceBtn && lipsBtn && eyesBtn) {
 const dynBtns = [faceBtn, lipsBtn, eyesBtn];

    function setActive(btn) {
      dynBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }

    faceBtn.addEventListener("click", () => { setActive(faceBtn, dynBtns); showContent("face"); });
    lipsBtn.addEventListener("click", () => { setActive(lipsBtn, dynBtns); showContent("lips"); });
    eyesBtn.addEventListener("click", () => { setActive(eyesBtn, dynBtns); showContent("eyes"); });
  }

function showContent(section) {
  const content = document.getElementById("content");
  if (!content) return;
  if (section === "face") {
     content.innerHTML = `
	<h4> Face Products </h4>
	<p> Rimmel Multi-Tasker €16.99 <br>
	Maybelline Fit Me Concealer €9.99<br>
	NYX Buttermely Blush €11.99<br>
	Elf Halo Glow Setting Powder €12<br>
	Elf Power Grip Primer €14 </p>
      `;
     } else if (section === "lips") {
       content.innerHTML = `
	<h4> Lip Products </h4>
	<p> NYX Butter Lip Gloss €8.99<br>
	Rimmel Lip Liner €5.99<br>
	Essence Extreme Shine Volume Lipgloss €3.99<br>
	Morphe Colour Pencil €7</p>
      `;
     } else if (section === "eyes") {
       content.innerHTML = `
	<h4> Eye Products</h4>
	<p>Essence Lash Princess Mascara €4.19<br>
	Morphe 6 Pan Eyeshadow Palette €17<br>
	Rimmel Eyeliner Pencil €4.90<br>
	Tatti Lashes Individual Lashes 20g €10.95</p>
       `;
      }
}

document.querySelectorAll(".accordion-btn").forEach(button => {
  button.addEventListener("click", () => {
    const panel = button.nextElementSibling;
    const isOpen = panel.style.display === "block";

      document.querySelectorAll(".panel").forEach(p => (p.style.display = "none"));
      document.querySelectorAll(".accordion-btn").forEach(b => b.classList.remove("active"));

     if (!isOpen) {
        panel.style.display = "block";
        button.classList.add("active");
    }
  });
});

window.playClickAndGo = function(event, url) {
  event.preventDefault();
  const sound = document.getElementById("clickSound");
  if (sound) {
     sound.play().catch(() => { window.location.href = url; });
     sound.onended = () => { window.location.href = url; };
     setTimeout(() => { window.location.href = url; }, 1500);
  } else {
    window.location.href = url;
  }
 };

  const form = document.getElementById('recommendation-form');
  if (form) {
    form.addEventListener('submit', function(event) {
      event.preventDefault();
 
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const skin = document.querySelector('input[name="skin"]:checked');
      const finish = document.querySelector('input[name="finish"]:checked');
 
      document.getElementById('form-error')?.remove();
      document.getElementById('form-success')?.remove();
 
      let errorMessage = '';
      if (!name) errorMessage = 'Please enter your name.';
      else if (!email) errorMessage = 'Please enter your email address.';
      else if (!email.includes('@') || !email.includes('.')) errorMessage = 'Please enter a valid email address.';
      else if (!skin) errorMessage = 'Please select your skin type.';
      else if (!finish) errorMessage = 'Please select your preferred finish.';
 
      if (errorMessage) {
        const error = document.createElement('p');
        error.id = 'form-error';
        error.style.cssText = 'color:#CC0077;font-weight:600;margin-top:10px;';
        error.textContent = errorMessage;
        form.appendChild(error);
        return;
      }
 
      const success = document.createElement('p');
      success.id = 'form-success';
      success.style.cssText = 'color:#2e7d32;font-weight:600;margin-top:10px;';
      success.textContent = 'Response recorded, thank you!';
      form.appendChild(success);
      form.reset();
    });
  }
 
  const apiKey = 'AIzaSyCpdu37q6dOcNaoHRPvLNB9OG6T6FF9HnA';
  const query = 'Irish makeup tutorials';
  const ytURL = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&maxResults=6&type=video&key=${apiKey}`;
  const youtubeContainer = document.getElementById('youtube-results');
 
  if (youtubeContainer) {
    fetch(ytURL)
      .then(r => r.json())
      .then(data => {
        if (data.items && data.items.length > 0) {
          youtubeContainer.style.cssText = 'display:flex;flex-wrap:wrap;gap:16px;justify-content:center;margin-top:16px;';
          data.items.forEach(item => {
            const videoId = item.id.videoId;
            const title = item.snippet.title;
            const thumbnail = item.snippet.thumbnails.medium.url;
            const channel = item.snippet.channelTitle;
 
            const card = document.createElement('a');
            card.href = `https://www.youtube.com/watch?v=${videoId}`;
            card.target = '_blank';
            card.style.cssText = 'display:block;width:260px;border-radius:10px;overflow:hidden;background:#fff;box-shadow:0 4px 14px rgba(153,0,107,0.1);text-decoration:none;transition:transform 0.2s,box-shadow 0.2s;';
            card.onmouseenter = () => { card.style.transform = 'translateY(-4px)'; card.style.boxShadow = '0 8px 24px rgba(153,0,107,0.18)'; };
            card.onmouseleave = () => { card.style.transform = ''; card.style.boxShadow = '0 4px 14px rgba(153,0,107,0.1)'; };
            card.innerHTML = `
              <img src="${thumbnail}" alt="${title}" style="width:100%;display:block;">
              <div style="padding:10px 12px;">
                <p style="font-weight:600;color:#99006B;font-size:0.82rem;margin-bottom:3px;line-height:1.35;background:none;">${title}</p>
                <p style="color:#FF69B4;font-size:0.76rem;margin:0;background:none;">${channel}</p>
              </div>`;
            youtubeContainer.appendChild(card);
          });
        } else {
          youtubeContainer.innerHTML = '<p>No tutorials found right now, check back soon!</p>';
        }
      })
      .catch(() => {
        youtubeContainer.innerHTML = '<p>Could not load tutorials right now.</p>';
      });
  }
 
});













