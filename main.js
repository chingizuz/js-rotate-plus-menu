var btn = document.querySelector('.btn');
var plus = document.querySelector('.plus');
var text = document.querySelector('.text');

btn.addEventListener('click', function(){
    if(text.classList.contains('showtext')){
        text.classList.remove('showtext');
        plus.classList.remove('rotateplus');
        btn.classList.remove('btn--close');
    } else {
        text.classList.add('showtext');
        plus.classList.add('rotateplus');
        btn.classList.add('btn--close');
    }
});