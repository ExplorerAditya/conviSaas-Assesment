
function loadHomePage() {
    const mainContent = document.getElementById('main-content');

    fetch('homepage.html')
        .then(response => response.text())
        .then(html => {
            mainContent.innerHTML = html;
            attachFormButton();
        })
        .catch(error => {
            console.error('Error loading homepage:', error);
            mainContent.innerHTML = '<p>Error loading content. Please refresh the page.</p>';
        });
}



function loadForm() {
    const mainContent = document.getElementById('main-content');

    fetch('form.html')
        .then(response => response.text())
        .then(html => {
            mainContent.innerHTML = html;
            attachFormSubmit();
        })
        .catch(error => {
            console.error('Error loading form:', error);
            mainContent.innerHTML = '<p>Error loading form. Please try again.</p>';
        });
}




function attachFormButton() {
    const startButton = document.querySelector('.btn-primary');
    if (startButton) {
        startButton.addEventListener('click', function (e) {
            e.preventDefault();
            loadForm();
        });
    }
}




function attachFormSubmit() {
    const form = document.getElementById('registration-form');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const fullName = document.getElementById('fullName').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const fitnessGoal = document.getElementById('fitnessGoal').value;
            alert(`Welcome to FitTrack, ${fullName}!\n\nYour registration is complete.\nGoal: ${fitnessGoal}\n\nWe'll send a confirmation to ${email}`);

            loadHomePage();
        });
    }
}




function setupTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeToggle.addEventListener('click', function () {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}




window.app = {
    loadHomePage: loadHomePage
};
document.addEventListener('DOMContentLoaded', function () {
    loadHomePage();
    setupTheme();
});
