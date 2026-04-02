let products = {
    data : [
        {
            title: "title : NCERT",
            author: "author : P JAGADEESH",
            subject: "Basic",
            date: "2022-01-31",
            image: "img/NCER.jpg",
        },
        {
            title: "title : Cryptography",
            author: "author : P.J.BOSE",
            subject: "IT",
            date: "2022-11-11",
            image: "img/crypto.jpg",
        },
        {
            title: "title : DBMS",
            author: "author : KAVERI S",
            subject: "IT",
            date: "2022-12-22",
            image: "img/Database.jpg",
        },
        {
            title: "title : Computer networks and security",
            author: "author : PRIYANKA",
            subject: "CSE",
            date: "2022-03-20",
            image: "img/cns.jpg",
        },
        {
            title: "title : Mental Peace",
            author: "author : Putin",
            subject: "Novel",
            date: "2022-11-10",
            image: "img/Network.jpg",
        },
        {
            title: "title : Artificial Intelligence",
            author: "author : Harish P",
            subject: "ISE",
            date: "2022-12-20",
            image: "img/Os.jpg",
        },
        {
            title: "title : System design",
            author: "author : AmaRNADH.W",
            subject: "CSE",
            date: "2022-12-20",
            image: "img/Sdesign.jpg",
        },
        {
            title: "title : Mathematics",
            author: "author : HARIKRISHNA",
            subject: "Basic",
            date: "2022-01-21",
            image: "img/Maths.jpg",
        },
        {
            title: "title : Harry Potter",
            author: "author : J.K. Rowling",
            subject: "Fantasy",
            date: "1999-12-20",
            image: "img/hp.jpg",
        },
        {
            title: "title : Operating System",
            author: "author : RAMA KRISHNA K",
            subject: "CSE",
            date: "2022-04-20",
            image: "img/Nt.jpg",
        },
        {
            title: "title : Atomic Habbits",
            author: "author : JEEVAN E",
            subject: "Novel",
            date: "1995-12-22",
            image: "img/ah.jpg",
        },
        {
            title: "title : How to win friends and influence people",
            author: "author : LEHAN FAYAZ",
            subject: "Novel",
            date: "2002-02-02",
            image: "img/htw.jpeg",
        },
        {
            title: "title : Image Processing",
            author: "author : BHANU CHANDAR",
            subject: "ISE",
            date: "2021-12-20",
            image: "img/wta.jpg",
        },
        {
            title: "title : Physics",
            author: "author : Nischitha E",
            subject: "Basic",
            date: "2022-12-20",
            image: "img/Ncert.jpg",
        },
        {
            title: "title : UNIX",
            author: "author : Aakash chopra",
            subject: "IT",
            date: "2022-08-08",
            image: "img/Nt.jpg",
        },
    ],
};

// ================= BOOK LOOP =================
for(let i of products.data){
    let card = document.createElement("div");
    card.classList.add("card", i.subject, "hide");

    let imgContainer = document.createElement("div");
    let image = document.createElement("img");
    image.setAttribute("src", i.image);
    imgContainer.appendChild(image);

    let container = document.createElement("div");

    container.innerHTML = `
        <h5>${i.title.toUpperCase()}</h5>
        <h6>${i.author.toUpperCase()}</h6>
        <h6>${i.subject.toUpperCase()}</h6>
        <h6>${i.date}</h6>
    `;

    let btn = document.createElement("button");
    btn.innerText = "Borrow";
    btn.onclick = () => openForm(i.title);

    container.appendChild(btn);
    card.appendChild(imgContainer);
    card.appendChild(container);

    document.getElementById("Books").appendChild(card);
}

// ================= FILTER =================
function filterProduct(value) {
    let elements = document.querySelectorAll(".card");
    elements.forEach((element) =>{
        if(value == "all" || element.classList.contains(value)){
            element.classList.remove("hide");
        } else {
            element.classList.add("hide");
        }
    });
}

// ================= SEARCH =================
document.getElementById("search-input").addEventListener("keyup", () => {
    let input = document.getElementById("search-input").value.toUpperCase();
    let titles = document.querySelectorAll(".card h5");
    let cards = document.querySelectorAll(".card");

    titles.forEach((el, i) => {
        if (el.innerText.includes(input)) {
            cards[i].classList.remove("hide");
        } else {
            cards[i].classList.add("hide");
        }
    });
});

// ================= LOAD =================
window.onload = () => {
    filterProduct("all");
};

// ================= BORROW =================
function openForm(bookName){
    let form = `
    <div id="popupForm">
        <h3>Borrow Book</h3>
        <p>${bookName}</p>
        <input id="studentName" placeholder="Name">
        <input id="standard" placeholder="Standard">
        <button onclick="submitForm('${bookName}')">Submit</button>
        <button onclick="closeForm()">Cancel</button>
    </div>`;
    
    document.body.insertAdjacentHTML("beforeend", form);
}

function submitForm(bookName){
    let name = document.getElementById("studentName").value;
    let std = document.getElementById("standard").value;

    if(!name || !std){
        alert("Fill all fields ❌");
        return;
    }

    fetch("http://127.0.0.1:5000/borrow", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ name, standard: std, book: bookName })
    });

    alert(name + " borrowed " + bookName + " ✅");
    closeForm();
}

function closeForm(){
    document.getElementById("popupForm").remove();
}

// ================= ADMIN =================
let globalData = [];

function loadAdminData(){
    fetch("http://127.0.0.1:5000/getdata")
    .then(res => res.json())
    .then(data => {
        globalData = data;
    });
}

function updateMobile(id, mobile){
    let item = globalData.find(d => d.id === id);
    if(item){
        item.mobile = mobile;
    }

    fetch(`http://127.0.0.1:5000/updateMobile/${id}`, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({mobile: mobile})
    });
}

function sendReminder(id){
    let item = globalData.find(d => d.id === id);

    if(!item || !item.mobile){
        alert("Please enter mobile number first!");
        return;
    }

    alert("Reminder sent to " + item.mobile + " 📩");
}

// ================= CONTACT FORM FIX =================
window.addEventListener("DOMContentLoaded", function(){

    let form = document.getElementById("form");

    if(form){
        form.addEventListener("submit", function(e){
            e.preventDefault();
            alert("Message Sent Successfully ✅");
            form.reset();
        });
    }

});
// ================= AUTO REMINDER CHECK =================
function checkLateUsers(){
    fetch("http://127.0.0.1:5000/getdata")
    .then(res => res.json())
    .then(data => {
        data.forEach(item => {
            if(item.late_days > 0){
                console.log("Late User:", item.name, "Book:", item.book);
            }
        });
    });
}

// page load hote hi run hoga
checkLateUsers();
// ================= SEARCH =================
function searchData(){
    let value = document.getElementById("searchInput").value.toLowerCase();

    let filtered = globalData.filter(item => 
        item.name.toLowerCase().includes(value) ||
        item.book.toLowerCase().includes(value)
    );

    displayData(filtered);
}
// ================= LOGOUT =================
function logout(){
    alert("Logged out successfully ✅");
    window.location.href = "login.html";
}