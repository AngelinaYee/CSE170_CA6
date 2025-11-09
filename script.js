const firstTrick = document.querySelectorAll('.magic-trick')[0];

const para = firstTrick.querySelector('p');
const button = firstTrick.querySelector('button');

button.addEventListener('click', function(){
    para.innerHTML = "Abracadabra!"
});

const secondTrick = document.querySelectorAll('.magic-trick')[1];

const para2 = secondTrick.querySelector('p');
const button2 = secondTrick.querySelector('button');

button2.addEventListener('click', function(){
    para2.style.color = "red";
});

const thirdTrick = document.querySelectorAll('.magic-trick')[2];

const para3 = thirdTrick.querySelector('p');
const button3 = thirdTrick.querySelector('button');

button3.addEventListener('click', function(){
    para3.innerHTML='<img src="pic.jpg" alt="Tada image" width="200">';
});