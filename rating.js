document.addEventListener("DOMContentLoaded", function() {

    const labels = document.querySelectorAll('.rating-numbers label');
    const submitButton = document.querySelector('button[type="submit"]');
    let chosenRating = '';

    labels.forEach(function(label) {
        label.addEventListener('click', function() {
            labels.forEach(l => l.classList.remove('selected-label'));
            label.classList.add('selected-label');
            chosenRating = label.textContent;
            localStorage.setItem('userRating', chosenRating);
        });
    });

    submitButton.addEventListener('click', function(event) {
        event.preventDefault();

        if (chosenRating === '') {
            alert("pls select a rating before submiting!");
        } else {
            window.location.href = 'thankyou.html';
        }
    });
});

document.addEventListener("DOMContentLoaded", function() {
    const savedRating = localStorage.getItem('userRating');

    const ratingSpan = document.getElementById("selected-rating");

    if (savedRating) {
        ratingSpan.textContent = savedRating;
    }
});