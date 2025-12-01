const openBtn = document.getElementById('open');
const closeBtn = document.getElementById('close');
const container = document.querySelector('.container');

openBtn.addEventListener('click', function() { 
    container.classList.add('show-nav'); /* When the open button is clicked, add the show-nav class to the container */
});

closeBtn.addEventListener('click', function() { 
    container.classList.remove('show-nav'); /* When the close button is clicked, remove the show-nav class from the container */
});