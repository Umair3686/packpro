const contactForm = document.getElementById('footerContact');
const contactStatus = document.getElementById('footerContactSuccess');

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const contactLink = document.createElement('a');
    contactLink.href = 'https://we1group.com/packpro/contact';
    contactLink.textContent = 'contact PackPro on the official site';

    contactStatus.replaceChildren('To send your message, ', contactLink, '.');
});
