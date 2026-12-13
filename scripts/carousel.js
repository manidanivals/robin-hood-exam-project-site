// Carousel below the hero. It loops: after the last slide you arrive back at the first.
// It works by adding copies of the slides before and after the real ones. When you scroll
// into the copies, the script quietly jumps back to the matching real slide.
// Swiping, scrolling and the previous and next buttons all work.

const carousel_track = document.querySelector('.carousel_track');

if (carousel_track) {
    const original_slides = Array.from(carousel_track.querySelectorAll('.carousel_slide'));
    const slide_count = original_slides.length;

    function make_copies() {
        return original_slides.map(function (slide) {
            const copy = slide.cloneNode(true);
            copy.setAttribute('aria-hidden', 'true');
            copy.setAttribute('tabindex', '-1');
            return copy;
        });
    }

    // copies before the real slides, and copies after them
    make_copies().forEach(function (copy) { carousel_track.insertBefore(copy, original_slides[0]); });
    make_copies().forEach(function (copy) { carousel_track.appendChild(copy); });

    function slide_gap() {
        return parseFloat(getComputedStyle(carousel_track).columnGap) || 0;
    }

    function set_width() {
        return original_slides[0].offsetWidth * slide_count + slide_gap() * slide_count;
    }

    function start_position() {
        return original_slides[0].offsetLeft;
    }

    // jump without animating, then switch smooth scrolling back on
    function jump_to(position) {
        carousel_track.style.scrollBehavior = 'auto';
        carousel_track.scrollLeft = position;
        carousel_track.style.scrollBehavior = '';
    }

    function keep_inside_real_slides() {
        const start = start_position();
        const width = set_width();
        if (carousel_track.scrollLeft < start - 1) {
            jump_to(carousel_track.scrollLeft + width);
        } else if (carousel_track.scrollLeft >= start + width - 1) {
            jump_to(carousel_track.scrollLeft - width);
        }
    }

    let scroll_timer;
    carousel_track.addEventListener('scroll', function () {
        clearTimeout(scroll_timer);
        scroll_timer = setTimeout(keep_inside_real_slides, 120);
    });

    function scroll_carousel(direction) {
        const slide_step = original_slides[0].offsetWidth + slide_gap();
        carousel_track.scrollBy({ left: direction * slide_step });
    }

    document.querySelector('.carousel_button_previous').addEventListener('click', function () { scroll_carousel(-1); });
    document.querySelector('.carousel_button_next').addEventListener('click', function () { scroll_carousel(1); });

    window.addEventListener('resize', function () { jump_to(start_position()); });

    jump_to(start_position());
}