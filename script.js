const SUPABASE_URL = "https://zihwlgdqrbspnerzgjci.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_E0XazlGs91VjY9WBkYb27A_wBeirv3f";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const searchInput = document.getElementById("searchInput");
const programmes = document.querySelectorAll(".programme");
const searchMessage = document.getElementById("searchMessage");

const applicationForm = document.getElementById("applicationForm");
const applicationMessage = document.getElementById("applicationMessage");

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

function showMessage(element, text, color) {
    element.textContent = text;
    element.style.color = color;
}

async function insertRow(table, row) {
    const { error } = await supabaseClient.from(table).insert([row]);
    if (error) {
        throw new Error(error.message);
    }
}

searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    let count = 0;

    programmes.forEach((card) => {
        const matches = card.textContent.toLowerCase().includes(query);
        card.hidden = !matches;
        if (matches) count++;
    });

    searchMessage.textContent = count === 0
        ? "No programme found."
        : `${count} programme(s) found.`;
});

applicationForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const applicationRow = {
        full_name: document.getElementById("applicantName").value.trim(),
        email: document.getElementById("applicantEmail").value.trim(),
        phone: document.getElementById("applicantPhone").value.trim(),
        date_of_birth: document.getElementById("dateOfBirth").value,
        guardian_contact: document.getElementById("guardianPhone").value.trim(),
        entry_route: document.getElementById("entryRoute").value,
        previous_school: document.getElementById("previousSchool").value.trim(),
        completion_year: Number(document.getElementById("completionYear").value),
        notes: document.getElementById("applicantNotes").value.trim(),
        first_choice: document.getElementById("programmeSelect").value,
        second_choice: document.getElementById("secondChoiceSelect").value,
        session: document.getElementById("intakeSession").value,
        declaration_accepted: document.getElementById("declaration").checked
    };

    if (
        !applicationRow.full_name ||
        !applicationRow.email ||
        !applicationRow.phone ||
        !applicationRow.date_of_birth ||
        !applicationRow.guardian_contact ||
        !applicationRow.entry_route ||
        !applicationRow.previous_school ||
        !applicationRow.completion_year ||
        !applicationRow.first_choice ||
        !applicationRow.second_choice ||
        !applicationRow.session
    ) {
        showMessage(applicationMessage, "Please fill in all required fields.", "#8f2d2d");
        return;
    }

    if (!EMAIL_PATTERN.test(applicationRow.email)) {
        showMessage(applicationMessage, "Please enter a valid email address.", "#8f2d2d");
        return;
    }

    if (applicationRow.first_choice === applicationRow.second_choice) {
        showMessage(applicationMessage, "First and second choice programmes must be different.", "#8f2d2d");
        return;
    }

    if (!applicationRow.declaration_accepted) {
        showMessage(applicationMessage, "Please tick the declaration box to continue.", "#8f2d2d");
        return;
    }

    const submitBtn = applicationForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    showMessage(applicationMessage, "Submitting application...", "#263f59");

    try {
        await insertRow("applications", applicationRow);
        applicationForm.reset();
        showMessage(applicationMessage, "Application submitted and saved.", "#1f6b3b");
    } catch {
        showMessage(applicationMessage, "Could not submit application. Check Supabase RLS and keys.", "#8f2d2d");
    } finally {
        submitBtn.disabled = false;
    }
});

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const enquiryRow = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        subject: document.getElementById("subject").value.trim(),
        message: document.getElementById("message").value.trim()
    };

    if (!enquiryRow.name || !enquiryRow.email || !enquiryRow.subject || !enquiryRow.message) {
        showMessage(formMessage, "Please fill in all fields.", "#8f2d2d");
        return;
    }

    if (!EMAIL_PATTERN.test(enquiryRow.email)) {
        showMessage(formMessage, "Please enter a valid email address.", "#8f2d2d");
        return;
    }

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    showMessage(formMessage, "Sending message...", "#263f59");

    try {
        await insertRow("enquiries", enquiryRow);
        contactForm.reset();
        showMessage(formMessage, "Message sent and saved.", "#1f6b3b");
    } catch {
        showMessage(formMessage, "Could not send message. Check Supabase RLS and keys.", "#8f2d2d");
    } finally {
        submitBtn.disabled = false;
    }
});

document.getElementById("year").textContent = new Date().getFullYear();