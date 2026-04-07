let isOpen = false;

function openNav() {
    if (!isOpen) {
   
        let width = window.innerWidth <= 768 ? "85%" : "280px";
        
        document.getElementById("mySidebar").style.width = width;
        document.getElementById("overlay").style.display = "block";
        isOpen = true;
    }
}

function closeNav() {
    if (isOpen) {
        document.getElementById("mySidebar").style.width = "0";
        document.getElementById("overlay").style.display = "none";
        isOpen = false;
    }
}


window.addEventListener('resize', function() {
    if (isOpen && window.innerWidth > 768) {
        document.getElementById("mySidebar").style.width = "280px";
    }
});