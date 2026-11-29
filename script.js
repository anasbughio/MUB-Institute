document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "×" : "☰";
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    }));
  }

  const duration = document.getElementById("duration");
  const programme = document.getElementById("programme");
  if (duration && programme) {
    const courses = {
      "1 Year": ["Dispenser", "Emergency Medical Technician", "Laboratory Technician", "O.T. Technician", "Pediatric Technician", "N.C.U Technician", "Blood Transfusion Technician"],
      "2 Years": ["Cardiac Technology", "Laboratory Technology", "Operation Theater Technology", "Health Technician (18 months)"]
    };
    duration.addEventListener("change", () => {
      programme.innerHTML = '<option value="">Select a programme</option>';
      (courses[duration.value] || []).forEach(course => {
        const option = document.createElement("option");
        option.value = course;
        option.textContent = course;
        programme.appendChild(option);
      });
      programme.disabled = !courses[duration.value];
    });
  }

  const receipt = document.getElementById("receipt");
  const receiptName = document.getElementById("receiptName");
  if (receipt && receiptName) {
    receipt.addEventListener("change", () => {
      const file = receipt.files && receipt.files[0];
      receiptName.textContent = file ? file.name : "No file selected";
      if (file && file.size > 10 * 1024 * 1024) {
        receipt.value = "";
        receiptName.textContent = "File is larger than 10 MB. Please choose a smaller file.";
      }
    });
  }

  const form = document.getElementById("admissionForm");
  if (form) {
    const message = document.getElementById("formMessage");
    const submitButton = form.querySelector('button[type="submit"]');
    const showMessage = (text, type) => {
      message.textContent = text;
      message.className = `form-message ${type}`;
      message.setAttribute("role", type === "error" ? "alert" : "status");
      message.setAttribute("aria-live", type === "error" ? "assertive" : "polite");
      message.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    form.addEventListener("reset", () => {
      if (programme) {
        programme.innerHTML = '<option value="">Select duration first</option>';
        programme.disabled = true;
      }
      if (receiptName) receiptName.textContent = "No file selected";
    });

    form.addEventListener("submit", async event => {
      event.preventDefault();

      const files = Array.from(form.querySelectorAll('input[type="file"]'))
        .flatMap(input => Array.from(input.files || []));
      const total = files.reduce((sum, file) => sum + file.size, 0);
      const allowedExtensions = /\.(jpe?g|png|pdf)$/i;

      if (files.some(file => !allowedExtensions.test(file.name))) {
        event.preventDefault();
        showMessage("Please upload the receipt as a JPG, PNG, or PDF file.", "error");
        return;
      }
      if (total > 10 * 1024 * 1024) {
        event.preventDefault();
        showMessage("Your uploaded files exceed the 10 MB total limit. Please upload a smaller file.", "error");
        return;
      }

      showMessage("Sending your application and receipt…", "pending");
      submitButton.disabled = true;

      try {
        const response = await fetch(form.action, {
          method: form.method,
          headers: { Accept: "application/json" },
          body: new FormData(form)
        });
        const result = await response.json();

        if (!response.ok || String(result.success).toLowerCase() !== "true") {
          throw new Error(result.message || "The application could not be submitted.");
        }

        form.reset();
        showMessage("Thank you! Your application and receipt have been submitted successfully. The institute will contact you.", "success");
      } catch (error) {
        showMessage("We could not submit your application. Please check your connection and try again, or contact the institute at 0300 3379667.", "error");
      } finally {
        submitButton.disabled = false;
      }
    });
  }
});
