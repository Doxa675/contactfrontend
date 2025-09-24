const form = document.getElementById('form');
// const submitBtn = document.getElementById("contactBtn"); 
const formStatus = document.getElementById("formStatus");

// form.addEventListener("submit", async (e) => {
//     e.preventDefault();

//     // Convert FormData to plain object
//     const formData = new FormData(form);
//     const data = Object.fromEntries(formData.entries());

//     try {
//         const res = await axios.post("https://contactbackend-1qsp.onrender.com/api/contact", data, {
//             headers: {
//                 "Content-Type": "application/json"
//             }
//         });
//         form.reset();
//         Swal.fire({
//             icon: 'success',
//             title: 'Message Sent!',
//             text: 'We will get back to you soon.',
//         });

//     } catch (error) {
//         formStatus.innerText = "❌ Form Submission Failed.";
//         console.error("Submission Error:", error.response?.data || error.message);
//     }
// });


//Handling contact form
const submitBtn = document.getElementById('contactBtn')

submitBtn.addEventListener('submit', async (e) => {
    e.preventDefault()

    //selct all form input elements
    const nameInput = document.querySelector('#name')
    const emailInput = document.querySelector('#email')
    const phoneInput = document.querySelector('#phone')
    const subjectInput = document.querySelector('#subject')
    const messageInput = document.querySelector('#message')

    //Get value from input element
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !email || !phone || !subject || !message) {
        alert('Please fill out all fields');
        return;
    }

    const formData = { name, email, phone, subject, message };

    const apiURL = 'http://localhost:2543/api/contact'

    try {
        const response = await fetch(apiURL, {
            method: 'POST',
            headers: { 'Content-type': 'application/json' },
            body: JSON.stringify(formData),
        });

        if (response.ok) {
            alert('Message sent successfully!');

            //Reset form fields
            nameInput.value = '';
            emailInput.value = '';
            phoneInput.value = '';
            subjectInput.value = '';
            messageInput.value = '';
        } else {
            const error = await response.json();
            alert(`Failed to send the message: ${error.message || 'Unkown error'}`);
        }
    } catch (error) {
        alert(`An error occured: ${error.message}`);
    };


});
