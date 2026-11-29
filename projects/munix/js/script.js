
// counter
document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.count');
    const speed = 50; // Adjust speed for counting
    let hasRun = false;

    const startCounters = () => {
        counters.forEach(counter => {
            const target = +counter.innerText;
            counter.innerText = 0;
            let count = 0;
            const increment = target / speed;

            const updateCount = () => {
                if (count < target) {
                    counter.innerText = Math.ceil(count + increment);
                    count += increment;
                    setTimeout(updateCount, 50);
                } else {
                    counter.innerText = target;
                }
            };

            updateCount();
        });
    };

    window.addEventListener('scroll', () => {
        if (document.documentElement.scrollTop <= 720 && !hasRun) {
            startCounters();
            hasRun = true;
        }
    });
});




