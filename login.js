 document.getElementById("loginBtn").onclick = () => {
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      if (!email || !password) return alert("Email va parolni kiriting!");

      // Admin yoki foydalanuvchi uchun oddiy tekshiruv
      const savedEmail = "user@gmail.com";
      const savedPassword = "1234";

      if (email === savedEmail && password === savedPassword) {
        localStorage.setItem("loggedIn", "true"); // Kirganini saqlaymiz
        window.location.href = "dars 10.html";
      } else {
        alert("Email yoki parol xato!");
      }
    };