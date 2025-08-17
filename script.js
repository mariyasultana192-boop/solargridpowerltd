// Smooth scrolling for navigation links
document.querySelectorAll('header nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Scroll to top button (optional)
const scrollButton = document.createElement('button');
scrollButton.textContent = '↑ Top';
scrollButton.id = 'scrollTopBtn';
scrollButton.style.position = 'fixed';
scrollButton.style.bottom = '20px';
scrollButton.style.right = '20px';
scrollButton.style.padding = '10px 15px';
scrollButton.style.backgroundColor = '#ff9800';
scrollButton.style.color = '#fff';
scrollButton.style.border = 'none';
scrollButton.style.borderRadius = '5px';
scrollButton.style.cursor = 'pointer';
scrollButton.style.display = 'none';
document.body.appendChild(scrollButton);

scrollButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Show scroll-to-top button when scrolling down
window.addEventListener('scroll', () => {
  if(window.scrollY > 300) {
    scrollButton.style.display = 'block';
  } else {
    scrollButton.style.display = 'none';
  }
});
