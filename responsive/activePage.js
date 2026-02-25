let togglebtn = document.querySelector(".togglebtn");
let nav = document.querySelector(".navlinks");

function handleClick() {
    togglebtn.classList.toggle("click");
    if (nav) {
        nav.classList.toggle("open");
    } 
}

if (togglebtn) {
    togglebtn.addEventListener("click", handleClick);
}

document.querySelectorAll('.navlinks a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(e){
        if (nav && nav.classList.contains('open')){
            nav.classList.remove('open');
            if (togglebtn) togglebtn.classList.remove('click');
        }
    });
});

let navLinks = document.querySelectorAll(".navlinks a");

navLinks.forEach(link => {
    link.addEventListener("click", function() {
        navLinks.forEach(nav => nav.classList.remove("active"));
        this.classList.add("active");
    });
});


