const finLinks = {
    'f1': 'index.html',
    'f2': 'index.html#coral',
    'btn2': '../index.html#coral',
    'f3': 'change.html',
    'f4': 'p3.html',
    'f5': 'p4.html'
};
for (const [className, targetUrl] of Object.entries(finLinks)) {
    const elements = document.getElementsByClassName(className);
    for (let i = 0; i < elements.length; i++) {
        elements[i].addEventListener('click', function () {
            window.location.href = targetUrl;
        });
    }
}
