const navmenu = document.querySelector ('.nav-menu');

document.querySelector('.humberger').onclick = () => {
    navmenu.classList.toggle('active');
};

const humberger = document.querySelector('.humberger');

document.addEventListener('click', function(e) {
    if (!humberger.contains(e.target) && !navmenu.contains(e.target)) {
        navmenu.classList.remove('active');
    }
});