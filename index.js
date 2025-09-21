const form = document.getElementById('form');
const submitBtn = document.getElementById("conatctBtn");
const formStatus = document.getElementById("formStatus");



form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(form).entries());

    try {
        const res = await axios.post("https://contactbackend-1qsp.onrender.com/api/contact", data); // ✅ Send data
        form.reset();
        formStatus.innerText = "Form Submitted";
    } catch (error) {
        formStatus.innerText = "Form Not Submitted";
        console.error("Error submitting form:", error);
    }
});
