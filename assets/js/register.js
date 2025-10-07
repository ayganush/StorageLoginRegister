document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword") ? document.getElementById("confirmPassword").value : "";
    const messageDiv = document.getElementById("registerMessage");

    const usernameRegex = /^[A-Za-z0-9_-]{3,20}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%&!^*()_+=\-]).{8,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!usernameRegex.test(username)) {
        messageDiv.style.color = "red";
        messageDiv.innerText = "Username 3-20 simvol olmalıdır və yalnız hərf, rəqəm, alt xətt (_) və tire (-) istifadə edilə bilər!";
        return;
    }

    if (!emailRegex.test(email)) {
        messageDiv.style.color = "red";
        messageDiv.innerText = "Zəhmət olmasa düzgün email daxil edin";
        return;
    }


    if (!passwordRegex.test(password)) {
        messageDiv.style.color = "red";
        messageDiv.innerText = "Şifrə minimum 8 simvol olmalı, ən azı bir böyük hərf, bir kiçik hərf, bir rəqəm və bir xüsusi simvol (@, #, $, %, &) içerməlidir!";
        return;
    }

    if (password !== confirmPassword) {
        messageDiv.style.color = "red";
        messageDiv.innerText = "Şifrələr eyni deyil!";
        return;
    }

    localStorage.setItem("username", username);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);

    messageDiv.style.color = "green";
    messageDiv.innerText = "Qeydiyyat tamamlandı!";
    document.getElementById("registerForm").reset();

    setTimeout(() => {
        window.location.href = "login.html";
    }, 800);
});
