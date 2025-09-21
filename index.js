const form = document.querySelector('form');
const fullName = document.getElementById("name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const subject = document.getElementById("subject");
const message = document.getElementById("message");

function sendEmail () {
    const bodyMessage = `Full Name: ${fullName.value}<br> Email: ${email.value}<br> Phone Number: ${phone.value}<br>
     Message: ${message.value}<br> `;
    Email.send({
        Host: "s1.maildns.net",
        Username: "onasanyaqudus2005@gmail.com",
        Password: "9B579F8CE10F954C9153F81750875C67D57D05FDE0D97D9B7058CF9CD86F7DF13BEB4A99D878FE11673F7DDC20CDB54C",
        To: 'onasanyaqudus2005@gmail.com',
        From: "onasanyaqudus2005@gmail.com",
        Subject: subject.value,
        Body: bodyMessage
    }).then(
        message => {
            if (message == "OK"){
                
            }
        }
    );
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    sendEmail();
});