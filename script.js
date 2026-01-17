let count=0;
function increment() {
    count ++;
    document.querySelector('#count').innerText = count;
}

function decrement() {
    count --;
    document.querySelector('#count').innerText = count;

}

function changebg() {
    //random - pseudo random numbers (0-1) - decimal
    let r = Math.trunc(Math.random() *256);
    let g = Math.trunc(Math.random() *256);
    let b = Math.trunc(Math.random() *256);

    const body = document.querySelector('body');
    body.style.cssText =`background-color: rgb(${r} ${g} ${b})` ;

    const h2 = document.querySelector('h2')
    h2.innerHTML = `RGB: (${r} ${g} ${b})`;

}
let mode=document.getElementById('mode');
let body_bg=document.querySelector('body');

let premode='light';
mode.addEventListener('click',()=>{
    if (premode=='light'){
        premode='dark';
        body_bg.classlist.add('dark');
        body_bg.classlist.remove('light');
    }
    else{
        premode='light';
        body_bg.classlist.add('light');
        body_bg.classlist.remove('dark');

    }
});