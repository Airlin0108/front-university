const API_BASE = "https://university-2-yy3l.onrender.com";
const STUDENTS_URL = `${API_BASE}/students`;
const TOKEN_STORAGE_KEY = "university_auth_token";
const LOGIN_PATH = "index.html";

let authToken = localStorage.getItem(TOKEN_STORAGE_KEY) || "";

document.addEventListener("DOMContentLoaded", async () => {
    if (!authToken) {
        redirectToLogin();
        return;
    }

    setupDashboardActions();
    await loadStudents();
});

function setupDashboardActions() {
    document.getElementById("student-form").addEventListener("submit", async (event) => {
        event.preventDefault();
        await saveStudent();
    });

    document.getElementById("cancel-btn").addEventListener("click", resetStudentForm);
    document.getElementById("logout-btn").addEventListener("click", logout);
}

function showFeedback(message, type = "") {
    const feedback = document.getElementById("feedback");
    feedback.textContent = message;
    feedback.className = `feedback mt-3 text-sm min-h-[20px] ${type}`.trim();
}

function setButtonLoading(buttonId, isLoading, loadingText) {
    const button = document.getElementById(buttonId);
    if (!button) {
        return;
    }
    if (!button.dataset.defaultText) {
        button.dataset.defaultText = button.textContent;
    }
    button.disabled = isLoading;
    button.textContent = isLoading ? loadingText : button.dataset.defaultText;
}

function updateCountChip(count) {
    const chip = document.getElementById("count-chip");
    if (!chip) {
        return;
    }
    chip.textContent = `${count} ${count === 1 ? "registro" : "registros"}`;
}

function logout() {
    authToken = "";
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    redirectToLogin();
}

function redirectToLogin() {
    window.location.href = LOGIN_PATH;
}

async function loadStudents() {
    try {
        const students = await apiFetch(`${STUDENTS_URL}/`, { method: "GET" });
        renderStudents(students);
        showFeedback("");
    } catch (error) {
        showFeedback(error.message, "error");
    }
}

async function saveStudent() {
    const id = document.getElementById("student-id").value;
    const name = document.getElementById("name").value.trim();
    const age = Number.parseInt(document.getElementById("age").value, 10);
    const grade = Number.parseFloat(document.getElementById("grade").value);

    const payload = { name, age, grade };
    const method = id ? "PUT" : "POST";
    const url = id ? `${STUDENTS_URL}/${id}` : `${STUDENTS_URL}/`;

    try {
        setButtonLoading("submit-btn", true, id ? "Guardando..." : "Creando...");
        await apiFetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

        showFeedback(id ? "Estudiante actualizado correctamente." : "Estudiante creado correctamente.", "success");
        resetStudentForm();
        await loadStudents();
    } catch (error) {
        showFeedback(error.message, "error");
    } finally {
        setButtonLoading("submit-btn", false, "Guardando...");
    }
}

function renderStudents(students) {
    const tbody = document.getElementById("students-list");
    tbody.innerHTML = "";
    updateCountChip(students.length);

    if (!students.length) {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td colspan="5" class="px-4 md:px-5 py-8 text-center text-sm text-on-surface-variant">
                Aun no hay estudiantes registrados.
            </td>
        `;
        tbody.appendChild(row);
        return;
    }

    students.forEach((student) => {
        const row = document.createElement("tr");
        row.className = "hover:bg-surface-container-low/60 transition-colors";
        row.innerHTML = `
            <td class="px-4 md:px-5 py-3 text-sm">${student.id}</td>
            <td class="px-4 md:px-5 py-3 text-sm font-medium">${student.name}</td>
            <td class="px-4 md:px-5 py-3 text-sm">${student.age}</td>
            <td class="px-4 md:px-5 py-3 text-sm">${student.grade}</td>
            <td class="px-4 md:px-5 py-3 text-sm">
                <div class="flex flex-wrap gap-2">
                    <button type="button" class="rounded-md border border-outline-variant bg-white px-3 py-1.5 text-xs text-on-surface hover:bg-surface-container-low transition-colors" data-action="edit" data-id="${student.id}">Editar</button>
                    <button type="button" class="rounded-md border border-error/40 bg-error-container px-3 py-1.5 text-xs text-on-error-container hover:opacity-90 transition-opacity" data-action="delete" data-id="${student.id}">Eliminar</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });

    tbody.querySelectorAll("button[data-action='edit']").forEach((button) => {
        button.addEventListener("click", () => {
            const id = Number.parseInt(button.dataset.id, 10);
            const student = students.find((item) => item.id === id);
            if (!student) {
                return;
            }
            document.getElementById("student-id").value = student.id;
            document.getElementById("name").value = student.name;
            document.getElementById("age").value = student.age;
            document.getElementById("grade").value = student.grade;
            showFeedback("Modo edicion activado para el estudiante seleccionado.", "success");
        });
    });

    tbody.querySelectorAll("button[data-action='delete']").forEach((button) => {
        button.addEventListener("click", async () => {
            const id = Number.parseInt(button.dataset.id, 10);
            const ok = confirm("¿Seguro que deseas eliminar este estudiante?");
            if (!ok) {
                return;
            }

            try {
                await apiFetch(`${STUDENTS_URL}/${id}`, { method: "DELETE" });
                await loadStudents();
                showFeedback("Estudiante eliminado correctamente.", "success");
            } catch (error) {
                showFeedback(error.message, "error");
            }
        });
    });
}

function resetStudentForm() {
    document.getElementById("student-id").value = "";
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("grade").value = "";
}

async function apiFetch(url, options = {}) {
    const headers = { ...(options.headers || {}) };
    headers.Authorization = `Bearer ${authToken}`;

    const response = await fetch(url, {
        ...options,
        headers,
    });

    const isJson = response.headers.get("content-type")?.includes("application/json");
    const body = isJson ? await response.json() : null;

    if (!response.ok) {
        if (response.status === 401) {
            logout();
        }
        throw new Error(body?.detail || body?.message || "Error en la operacion");
    }

    return body;
}
