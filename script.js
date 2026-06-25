// =======================
// Service Selection
// =======================

const services = document.querySelectorAll(".service-item");

services.forEach(item => {

    item.addEventListener("click",()=>{

        services.forEach(x=>x.classList.remove("active"));

        item.classList.add("active");

    });

});

// =======================
// Bottom Navigation
// =======================

const navItems=document.querySelectorAll(".nav-item");

navItems.forEach(nav=>{

    nav.addEventListener("click",()=>{

        navItems.forEach(x=>x.classList.remove("active"));

        nav.classList.add("active");

    });

});

// =======================
// Order Button
// =======================

const btn=document.querySelector(".btn-order");

btn.addEventListener("click",()=>{

    const pickup=document.querySelectorAll("input")[0].value;

    const destination=document.querySelectorAll("input")[1].value;

    if(destination===""){

        alert("Silakan isi tujuan terlebih dahulu.");

        return;

    }

    btn.innerHTML="🔍 Mencari Teman Nebeng...";

    btn.disabled=true;

    setTimeout(()=>{

        alert(
`Berhasil menemukan 3 mahasiswa yang searah!

📍 ${pickup}

➡ ${destination}`
        );

        btn.innerHTML="Cari Teman Nebeng";

        btn.disabled=false;

    },2500);

});

// =======================
// Enter Key Search
// =======================

document.querySelectorAll("input").forEach(input=>{

    input.addEventListener("keypress",(e)=>{

        if(e.key==="Enter"){

            btn.click();

        }

    });

});