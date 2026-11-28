document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-btn');
const navigationContainer = document.querySelector('.three');
const navigationLinks = document.querySelectorAll('#navlin a');

function setMenuOpen(isOpen) {
    navigationContainer.classList.toggle('is-open', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
}

menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
});

navigationLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuButton.focus();
    }
});
let mayowa= 2;
            console.log(mayowa);
            mayowa = 3;
            console.log(mayowa);
            mayowa = mayowa + 2
            console.log(mayowa);            
           console.log(3>5);
           const vic= 5;
           if (vic<3) {
            console.log('hello')
           } else if (vic>=5) {
            console.log('LogOut');
           }
           else {
            console.log('world')
           }
           typeof vic
           console.log(typeof vic); 

