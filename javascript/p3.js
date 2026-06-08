document.querySelectorAll('.pp').forEach(function (pp) {
    pp.addEventListener('click', function () {
        this.parentElement.querySelectorAll('.pp2').forEach(function (pp2) {
            pp2.classList.add('show');
        });
    });
});
