
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {

        console.log('Button clicked!');
    });
});

document.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
   
    console.log('Form submitted!');
});