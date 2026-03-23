
function showDetails(title, desc, dur) {
    document.getElementById('detailsBox').style.display = 'block';
    document.getElementById('det-title').innerText = title;
    document.getElementById('det-desc').innerText = desc;
    document.getElementById('det-dur').innerText = dur;
}

function hideDetails() {
    document.getElementById('detailsBox').style.display = 'none';
}
function enrollCourse() {
    var course = document.getElementById("det-title").innerText;
    alert("🎉 Successfully enrolled in " + course);
}
document.getElementById('regForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var name = document.getElementById('regName').value;
    var email = document.getElementById('regEmail').value;
    var pass = document.getElementById('regPass').value;
    var confirm = document.getElementById('regConfirm').value;

    if(name == "" || email == "" || pass == "" || confirm == "") {
        alert("Attention: All fields are required!");
    } else if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address!");
    } else if (pass.length < 6) {
        alert("Security: Password should be at least 6 characters long!");
    } else if (pass !== confirm) {
        alert("Mismatch: Passwords do not match!");
    } else {
        alert("Success! Registration complete for " + name);
        this.reset();
    }
});

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var email = document.getElementById('logEmail').value;
    var pass = document.getElementById('logPass').value;

    if(email == "" || pass == "") {
        alert("Please provide both email and password to login!");
    } else {
        alert("Login successful! Welcome back.");
    }
});

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert("Thank you! Your message has been sent to our Indian Support Team.");
    this.reset();
});
