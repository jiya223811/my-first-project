const form = document.getElementById("admissionForm");
    const successMsg = document.getElementById("successMsg");

    form.addEventListener("submit", function(e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const course = document.getElementById("course").value;

      if (!name || !email || !phone || !course) {
        alert("Please fill in all required fields!");
        return;
      }

      successMsg.textContent = "🎉 Your admission form has been submitted successfully!";
      form.reset();

      setTimeout(() => {
        successMsg.textContent = "";
      }, 4000);
    });