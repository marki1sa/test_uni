let slider = document.querySelector('.slider_container');
if (slider) {
    let images = slider.querySelector('.slider_images');
    let slides = slider.querySelectorAll('.slider_images img');
    let prev_btn = slider.querySelector('.slider_prev');
    let next_btn = slider.querySelector('.slider_next');
    let index = 0;
    let total = slides.length;

    function update() {
        images.style.transform = 'translateX(-' + (index * 100) + '%)';
    }

    function next() {
        index = (index + 1) % total;
        update();
    }

    function prev() {
        index = (index - 1 + total) % total;
        update();
    }

    if (next_btn) next_btn.onclick = next;
    if (prev_btn) prev_btn.onclick = prev;

    setInterval(next, 3000);
}