const API_BASE = "https://university-2-yy3l.onrender.com";
const AUTH_REQUEST_OTP_URL = `${API_BASE}/auth/request-otp`;
const AUTH_VERIFY_OTP_URL = `${API_BASE}/auth/verify-otp`;
const TOKEN_STORAGE_KEY = "university_auth_token";
const DASHBOARD_PATH = "dashboard.html";
const OTP_LENGTH = 6;

let authToken = localStorage.getItem(TOKEN_STORAGE_KEY) || "";

document.addEventListener("DOMContentLoaded", () => {
    if (authToken) {
        window.location.href = DASHBOARD_PATH;
        return;
    }

    setupAuthActions();
    setupOtpInputs();
    updateAuthStatus();
});

function setupAuthActions() {
    document.getElementById("request-otp-btn").addEventListener("click", requestOTP);
    document.getElementById("otp-step").addEventListener("submit", verifyOTP);
    document.getElementById("back-email-btn").addEventListener("click", showEmailStep);
    document.getElementById("resend-btn").addEventListener("click", requestOTP);
}

function setupOtpInputs() {
    const otpInputs = getOtpInputs();
    otpInputs.forEach((input, index) => {
        input.addEventListener("input", (event) => {
            const value = event.target.value.replace(/\D/g, "");
            event.target.value = value.slice(0, 1);

            if (event.target.value && index < otpInputs.length - 1) {
                otpInputs[index + 1].focus();
            }
        });

        input.addEventListener("keydown", (event) => {
            if (event.key === "Backspace" && !event.target.value && index > 0) {
                otpInputs[index - 1].focus();
            }
        });

        input.addEventListener("paste", (event) => {
            event.preventDefault();
            const pasted = (event.clipboardData?.getData("text") || "").replace(/\D/g, "").slice(0, OTP_LENGTH);
            for (let i = 0; i < otpInputs.length; i += 1) {
                otpInputs[i].value = pasted[i] || "";
            }

            const targetIndex = Math.min(pasted.length, otpInputs.length - 1);
            otpInputs[targetIndex].focus();
        });
    });
}

function getOtpInputs() {
    return Array.from(document.querySelectorAll(".otp-input"));
}

function updateAuthStatus() {
    const status = document.getElementById("auth-status");
    status.textContent = authToken ? "Autenticado" : "Sin autenticar";
}

function showOtpStep(email) {
    document.getElementById("display-email").textContent = email;
    document.getElementById("email-step").classList.add("hidden");
    document.getElementById("otp-step").classList.remove("hidden");
    clearOtpInputs();
    const firstInput = getOtpInputs()[0];
    if (firstInput) {
        firstInput.focus();
    }
}

function showEmailStep() {
    document.getElementById("otp-step").classList.add("hidden");
    document.getElementById("email-step").classList.remove("hidden");
}

function clearOtpInputs() {
    getOtpInputs().forEach((input) => {
        input.value = "";
    });
}

function getOtpCode() {
    return getOtpInputs().map((input) => input.value).join("");
}

function showFeedback(message, type = "") {
    const feedback = document.getElementById("feedback");
    feedback.textContent = message;
    feedback.className = `feedback ${type}`.trim();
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

async function requestOTP() {
    const email = document.getElementById("email").value.trim().toLowerCase();
    if (!email) {
        showFeedback("Ingresa un correo valido.", "error");
        return;
    }

    try {
        setButtonLoading("request-otp-btn", true, "Enviando...");
        await apiFetch(AUTH_REQUEST_OTP_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
        }, false);
        showFeedback("OTP enviado. Revisa tu correo para continuar.", "success");
        showOtpStep(email);
    } catch (error) {
        showFeedback(error.message, "error");
    } finally {
        setButtonLoading("request-otp-btn", false, "Enviando...");
    }
}

async function verifyOTP(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const code = getOtpCode();

    if (!email || code.length !== OTP_LENGTH) {
        showFeedback("Ingresa correo y codigo OTP de 6 digitos.", "error");
        return;
    }

    try {
        setButtonLoading("verify-otp-btn", true, "Validando...");
        const result = await apiFetch(AUTH_VERIFY_OTP_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, code }),
        }, false);

        authToken = result.token;
        localStorage.setItem(TOKEN_STORAGE_KEY, authToken);
        updateAuthStatus();
        showFeedback("Autenticacion correcta. Redirigiendo...", "success");
        setTimeout(() => {
            window.location.href = DASHBOARD_PATH;
        }, 250);
    } catch (error) {
        showFeedback(error.message, "error");
    } finally {
        setButtonLoading("verify-otp-btn", false, "Validando...");
    }
}

async function apiFetch(url, options = {}, requireAuth = true) {
    const headers = { ...(options.headers || {}) };
    if (requireAuth) {
        if (!authToken) {
            throw new Error("Debes autenticarte con OTP");
        }
        headers.Authorization = `Bearer ${authToken}`;
    }

    const response = await fetch(url, {
        ...options,
        headers,
    });

    const isJson = response.headers.get("content-type")?.includes("application/json");
    const body = isJson ? await response.json() : null;

    if (!response.ok) {
        if (response.status === 401 && requireAuth) {
            localStorage.removeItem(TOKEN_STORAGE_KEY);
            window.location.href = "index.html";
        }
        throw new Error(body?.detail || body?.message || "Error en la operacion");
    }

    return body;
}
