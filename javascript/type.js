 const coralTypes = {
        'type1': 'type_html/type1.html',
        'type2': 'type_html/type2.html',
        'type3': 'type_html/type3.html',
        'type4': 'type_html/type4.html',
        'type5': 'type_html/type5.html'
    };
    // 批量绑定
    for (const [className, targetUrl] of Object.entries(coralTypes)) {
        const elements = document.getElementsByClassName(className);
        for (let i = 0.0; i < elements.length; i++) {
            elements[i].addEventListener('click', function() {
                window.location.href = targetUrl;
            });
        }
    }
