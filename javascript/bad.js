 const coralTypes = {
        'stone2': 'bad_html/bad1.html',
        'rubbish': 'bad_html/bad2.html',
    };
    // 批量绑定
    for (const [className, targetUrl] of Object.entries(coralTypes)) {
        const elements = document.getElementsByClassName(className);
        for (let i = 0; i < elements.length; i++) {
            elements[i].addEventListener('click', function() {
                window.location.href = targetUrl;
            });
        }
    }
