

// Initialize with  Public Key (find this in Account > API Keys)
emailjs.init("redB35vSwvp9vQt1l");

window.onload = function() {
    document.getElementById('contact-form').addEventListener('submit', function(event) {
        event.preventDefault();

        const serviceID = 'service_nz2uell';
        const templateID = 'template_0y3sdzc';

        // 'this' refers to the contact-form element
        emailjs.sendForm(serviceID, templateID, this)
            .then(() => {
                alert('Email sent successfully!');
                this.reset(); // Optional: clears the form after sending
            }, (error) => {
                alert('Failed to send... ' + JSON.stringify(error));
            });
    });
}

