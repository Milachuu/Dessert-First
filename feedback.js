document.getElementById('feedback-form').addEventListener('submit', function() {


    /* Fetches input of the form */
    const firstName = document.getElementById('name').value;
    const email = document.getElementById('email').value; 
    const phoneNumber = document.getElementById('phone').value;

    const oldHTML = document.getElementById('form-section');
    const newHTML = `<div class="response__container">
        <h1 class="h1-tag">Thank You, <span id="user-name"></span>!</h1>
        <p class="response-message">We appreciate you taking the time to provide us with your feedback. Your input helps us improve our business.</p>
        <p class="response-message">We will reply to you at <span id="user-email"></span> within 1-2 business days.</p>
        <p class="response-message" id="user-phone-section">We will also contact you at <span id="user-phone"></span> if necessary.</p>
        <a href="index.html" class="response__button">Return to Home</a>
    </div>`;

    /* Replace previous HTML code for feedback form with the response HTML structure*/
    oldHTML.innerHTML = newHTML;

    /* Replace span inner text with the user input */
    document.getElementById('user-name').innerText = firstName;
    document.getElementById('user-email').innerText = email;
    document.getElementById('user-phone').innerText = phoneNumber;
});
