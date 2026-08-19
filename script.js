const jobForm = document.getElementById("jobForm");
const resume = document.getElementById("resume");
const fileName = document.getElementById("fileName");
const successMessage = document.getElementById("successMessage");

resume.addEventListener("change", function () {
    if (resume.files.length > 0) {
        fileName.textContent = "Selected File: " + resume.files[0].name;
    } else {
        fileName.textContent = "No file selected";
    }
});

jobForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const position = document.getElementById("position").value;
    const experience = document.getElementById("experience").value;
    const agree = document.getElementById("agree").checked;

    const selectedSkills =
        document.querySelectorAll('input[name="skills"]:checked');

    if (
        firstName === "" ||
        lastName === "" ||
        email === "" ||
        phone === "" ||
        position === "" ||
        experience === ""
    ) {
        successMessage.style.color = "red";
        successMessage.textContent =
            "⚠ Please fill in all required details!";
        return;
    }

    if (selectedSkills.length === 0) {
        successMessage.style.color = "red";
        successMessage.textContent =
            "⚠ Please select at least one skill!";
        return;
    }

    if (!resume.files.length) {
        successMessage.style.color = "red";
        successMessage.textContent =
            "⚠ Please upload your resume!";
        return;
    }

    if (!agree) {
        successMessage.style.color = "red";
        successMessage.textContent =
            "⚠ Please confirm the information checkbox!";
        return;
    }

    successMessage.style.color = "green";
    successMessage.textContent =
        "🎉 Application submitted successfully! We will contact you soon.";

    jobForm.reset();
    fileName.textContent = "No file selected";
});