window.addEventListener('load', function () {
    if (!location.hash) {
        return;
    }
    var target = document.querySelector(location.hash);
    if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
    }
});
