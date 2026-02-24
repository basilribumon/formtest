let form = document.getElementById("registerForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("namee").value.trim();
    let email = document.getElementById("emaile").value.trim();
    let pass = document.getElementById("passe").value.trim();
    let conpass = document.getElementById("conpasse").value.trim();

    if(name === "" || email === "" || pass === "" || conpass === ""){
        alert("Please fill all fields");
        return;
    }

    if(pass.length < 6){
        alert("Password must be at least 6 characters");
        return;
    }

    if(pass !== conpass){
        alert("Passwords do not match");
        return;
    }

    let user = {
        name: name,
        email: email,
        password: pass
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Registered Successfully");

    window.location.href = "login.html";
});