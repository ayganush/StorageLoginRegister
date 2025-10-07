document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const messageDiv = document.getElementById("loginMessage");

    const storedEmail = localStorage.getItem("email");
    const storedPassword = localStorage.getItem("password");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

     if (!emailRegex.test(email)) {
        messageDiv.style.color = "red";
        messageDiv.innerText = "Zəhmət olmasa düzgün email formatı daxil edin (məs: ad@example.com)";
        return;
    }

   if (!email || !password) {
        messageDiv.style.color = "red";
        messageDiv.innerText = "Zəhmət olmasa bütün sahələri doldurun!";
        return;
    }

    
     if (email === storedEmail && password === storedPassword) {
        messageDiv.style.color = "green";
        messageDiv.innerText = "Daxil olundu!";

     } else {
        messageDiv.style.color = "red";
        messageDiv.innerText = "Email və ya şifrə səhvdir!";
    }
});