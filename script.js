const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput.value;
    
    if (name.trim() === "") {
        alert("Please enter your name!");
        return;
    }
    
    alert(`Hello, ${name}! Your form was submitted successfully.`);
    console.log("Form submitted by:", name);
    contactForm.reset();
});
