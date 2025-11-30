document.addEventListener("DOMContentLoaded", function() {
    const buttons = document.querySelectorAll('.buttons button');
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active-btn'));
            button.classList.add('active-btn');
        });
    });

    const headings = document.querySelectorAll('.detail-section h3');
    headings.forEach(heading => {
        heading.style.cursor = 'pointer';
        heading.addEventListener('click', () => {
            const content = heading.nextElementSibling;
            if(content) {
                content.style.display = (content.style.display === "none") ? "block" : "none";
            }
        });
    });
});
