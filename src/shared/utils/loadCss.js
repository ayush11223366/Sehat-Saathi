const loadCss = (href, id) => {
    return new Promise((resolve, reject) => {
        if (document.getElementById(id)) return resolve();
        const link = document.createElement('link');
        link.id = id;
        link.rel = 'stylesheet';
        link.href = href;
        link.onload = resolve;
        link.onerror = reject;
        document.head.appendChild(link);
    });
};

export { loadCss };
