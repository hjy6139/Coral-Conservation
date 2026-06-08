document.querySelectorAll('.box4').forEach(function (box) {
    var imgs = box.querySelectorAll('img');
    if (imgs.length === 0) {
        return;
    }
    if (!box.querySelector('.prev')) {
        var prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'prev';
        prevBtn.setAttribute('aria-label', '上一张');
        prevBtn.textContent = '‹';
        box.appendChild(prevBtn);
    }
    if (!box.querySelector('.next')) {
        var nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'next';
        nextBtn.setAttribute('aria-label', '下一张');
        nextBtn.textContent = '›';
        box.appendChild(nextBtn);
    }
    var index = 0;
    var timer = null;
    var manual = false;
    var interval = 3000;
    var prevBtn = box.querySelector('.prev');
    var nextBtn = box.querySelector('.next');
    function show(i) {
        imgs.forEach(function (img) {
            img.classList.remove('ing');
        });
        index = (i + imgs.length) % imgs.length;
        imgs[index].classList.add('ing');
    }
    function stopAuto() {
        if (timer) {
            clearInterval(timer);
            timer = null;
        }
    }
    function startAuto() {
        if (manual || imgs.length < 2) {
            return;
        }
        stopAuto();
        timer = setInterval(function () {
            show(index + 1);
        }, interval);
    }
    function enterHand() {
        if (manual) {
            return;
        }
        manual = true;
        box.classList.add('hand');
        stopAuto();
    }
    prevBtn.addEventListener('click', function (event) {
        event.stopPropagation();
        enterHand();
        show(index - 1);
    });
    nextBtn.addEventListener('click', function (event) {
        event.stopPropagation();
        enterHand();
        show(index + 1);
    });
    box.addEventListener('click', function () {
        enterHand();
        show(index + 1);
    });
    show(0);
    startAuto();
});
