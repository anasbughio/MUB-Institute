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
      "1 Year": [
        "Dispenser",
        "ECG Technician",
        "Laboratory Technician",
        "O.T. Technician",
        "Pediatric Technician",
        "X-Ray Technician",
        "Blood Transfusion Technician",
        "Ultrasound Technician",
        "Diploma in Ultrasonography",
        "Diploma in Laboratory Technology",
        "Diploma in Blood Banking & Transfusion Medicine",
        "Diploma in Nursing Assistant",
        "Medical Imaging Technician"
      ],
      "2 Years": [
        "Pharmaceutical Technician",
        "Laboratory Technology",
        "O.T. Technology",
        "Cardiac Technology",
        "Health Technician"
      ],
      "6 Months": [
        "Optometry / Ophthalmic Optician Techniques",
        "Certificate in Phlebotomy"
      ],
      "3 Months": [
        "Certificate in Ultrasonography",
        "Health & Nutrition",
        "Electrolysis & Laser Training",
        "Aesthetic Technologist"
      ]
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
    const returnUrl = new URL("apply.html", window.location.href);
    returnUrl.searchParams.set("submitted", "1");
    form.querySelector("#formReturnUrl").value = returnUrl.toString();

    const currentUrl = new URL(window.location.href);
    if (currentUrl.searchParams.get("submitted") === "1") {
      showMessage("Thank you! Your application and receipt have been submitted successfully. The institute will contact you.", "success");
      currentUrl.searchParams.delete("submitted");
      window.history.replaceState(null, "", currentUrl);
    }

    form.addEventListener("reset", () => {
      if (programme) {
        programme.innerHTML = '<option value="">Select duration first</option>';
        programme.disabled = true;
      }
      if (receiptName) receiptName.textContent = "No file selected";
    });

    form.addEventListener("submit", event => {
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

      showMessage("Uploading your application and receipt…", "pending");
      submitButton.disabled = true;
      submitButton.textContent = "Submitting application…";
    });
  }
});
