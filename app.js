window.onerror = function(message, source, line, column, error) {
  alert(
    "Ошибка JavaScript:\n" +
    message +
    "\nСтрока: " + line
  );
};
import {
  initializeApp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInAnonymously,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
const firebaseConfig = {
  apiKey: "AIzaSyB6mu7NQP031OX4N2yGMiACzkuNkZz1VE0",
  authDomain: "contorynk-d3e11.firebaseapp.com",
  projectId: "contorynk-d3e11",
  storageBucket: "contorynk-d3e11.firebasestorage.app",
  messagingSenderId: "832937661259",
  appId: "1:832937661259:web:e90e31d28a4f6c6a6b4ece"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

const chat = document.getElementById("chat");
const input = document.getElementById("message");
const send = document.getElementById("send");

function addMessage(text, type) {
  const message = document.createElement("div");

  message.textContent = text;
  message.style.padding = "14px";
  message.style.margin = "12px 0";
  message.style.borderRadius = "14px";
  message.style.background =
    type === "user" ? "var(--accent-color)" : "#293548";
  message.style.maxWidth = "85%";
  message.style.marginLeft =
    type === "user" ? "auto" : "0";

  chat.appendChild(message);
}

send.addEventListener("click", () => {
  const text = input.value.trim();

  if (!text) return;

  document.querySelector(".welcome")?.remove();

  addMessage(text, "user");
  input.value = "";
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") send.click();
});

// Окно настроек
const menuButton = document.getElementById("menu");
const settingsWindow = document.getElementById("settings");
const closeSettings = document.getElementById("close-settings");
console.log("Кнопка закрытия:", closeSettings);         
console.log("Окно настроек:", settingsWindow);
console.log("Кнопка меню:", menuButton);

// Страницы настроек
const settingsMain = document.getElementById("settings-main");
const appearancePage = document.getElementById("appearance-page");
const appearanceButton = document.getElementById("appearance-button");
const backSettings = document.getElementById("back-settings");
const profileButton = document.getElementById("profile-button");
const profilePage = document.getElementById("profile-page");
const backProfile = document.getElementById("back-profile");
// Открытие раздела "Внешний вид"
if (appearanceButton && settingsMain && appearancePage) {
  appearanceButton.addEventListener("click", () => {
    settingsMain.hidden = true;
    appearancePage.hidden = false;
  });
}

// Возврат к главному меню настроек
if (backSettings && settingsMain && appearancePage) {
  backSettings.addEventListener("click", () => {
    appearancePage.hidden = true;
    settingsMain.hidden = false;
  });
}
// Открытие профиля
profileButton.addEventListener("click", () => {
  settingsMain.hidden = true;
  profilePage.hidden = false;
});

// Возврат из профиля
backProfile.addEventListener("click", () => {
  profilePage.hidden = true;
  settingsMain.hidden = false;
});
// Открытие настроек
menuButton.addEventListener("click", () => {
  settingsWindow.hidden = false;
});

// Закрытие настроек
closeSettings.addEventListener("click", () => {
  settingsWindow.hidden = true;
  settingsMain.hidden = false;
  appearancePage.hidden = true;
  profilePage.hidden = true;
});

// Закрытие при нажатии на затемнённую область
settingsWindow.addEventListener("click", (event) => {
  if (event.target === settingsWindow) {
    settingsWindow.hidden = true;
  }
});

// Переключение темы
document.querySelectorAll("[data-theme]").forEach(button => {
  button.addEventListener("click", () => {
    const theme = button.dataset.theme;

    document.body.dataset.theme = theme;
    localStorage.setItem("cantorynk-theme", theme);
  });
});

// Изменение цвета интерфейса
document.querySelectorAll("[data-color]").forEach(button => {
  button.addEventListener("click", () => {
    const color = button.dataset.color;

    document.documentElement.style.setProperty(
      "--accent-color",
      color
    );

    localStorage.setItem("cantorynk-color", color);
  });
});

// Восстановление сохранённых настроек
const savedTheme = localStorage.getItem("cantorynk-theme");
const savedColor = localStorage.getItem("cantorynk-color");

if (savedTheme) {
  document.body.dataset.theme = savedTheme;
}

if (savedColor) {
  document.documentElement.style.setProperty(
    "--accent-color",
    savedColor
  );
}

// Авторизация Cantorynk

const authScreen = document.getElementById("auth-screen");
const authEmail = document.getElementById("auth-email");
const authPassword = document.getElementById("auth-password");
const authError = document.getElementById("auth-error");

const emailLogin = document.getElementById("email-login");
const emailRegister = document.getElementById("email-register");
const googleLogin = document.getElementById("google-login");
const guestLogin = document.getElementById("guest-login");

// Проверка элементов профиля
if (profileButton && profilePage && backProfile) {

  profileButton.addEventListener("click", () => {
    settingsMain.hidden = true;
    profilePage.hidden = false;
  });

  backProfile.addEventListener("click", () => {
    profilePage.hidden = true;
    settingsMain.hidden = false;
  });

}

// Вход по почте
emailLogin.addEventListener("click", async () => {
  authError.textContent = "";

  try {
    await signInWithEmailAndPassword(
      auth,
      authEmail.value.trim(),
      authPassword.value
    );
  } catch (error) {
    authError.textContent = "Ошибка входа: " + error.message;
  }
});

// Регистрация
emailRegister.addEventListener("click", async () => {
  authError.textContent = "";

  try {
    await createUserWithEmailAndPassword(
      auth,
      authEmail.value.trim(),
      authPassword.value
    );
  } catch (error) {
    authError.textContent = "Ошибка регистрации: " + error.message;
  }
});

// Google
googleLogin.addEventListener("click", async () => {
  authError.textContent = "";

  try {
    await signInWithPopup(auth, googleProvider);
  } catch (error) {
    authError.textContent = "Ошибка Google: " + error.message;
  }
});

// Гостевой вход
guestLogin.addEventListener("click", async () => {
  authError.textContent = "";

  try {
    await signInAnonymously(auth);
  } catch (error) {
    authError.textContent = "Ошибка гостевого входа: " + error.message;
  }
});

// Проверка авторизации
onAuthStateChanged(auth, (user) => {
  authScreen.hidden = !!user;
});

const authScreen = document.getElementById("auth-screen");
const authEmail = document.getElementById("auth-email");
const authPassword = document.getElementById("auth-password");
const authError = document.getElementById("auth-error");

const emailLogin = document.getElementById("email-login");
const emailRegister = document.getElementById("email-register");
const googleLogin = document.getElementById("google-login");
const guestLogin = document.getElementById("guest-login");

// Вход по почте
emailLogin.addEventListener("click", async () => {
  authError.textContent = "";

  try {
    await signInWithEmailAndPassword(
      auth,
      authEmail.value.trim(),
      authPassword.value
    );
  } catch (error) {
    authError.textContent = "Ошибка входа: " + error.message;
  }
});

// Регистрация
emailRegister.addEventListener("click", async () => {
  authError.textContent = "";

  try {
    await createUserWithEmailAndPassword(
      auth,
      authEmail.value.trim(),
      authPassword.value
    );
  } catch (error) {
    authError.textContent = "Ошибка регистрации: " + error.message;
  }
});

// Вход через Google
googleLogin.addEventListener("click", async () => {
  authError.textContent = "";

  try {
    await signInWithPopup(auth, googleProvider);
  } catch (error) {
    authError.textContent = "Ошибка Google: " + error.message;
  }
});

// Гостевой вход
guestLogin.addEventListener("click", async () => {
  authError.textContent = "";

  try {
    await signInAnonymously(auth);
  } catch (error) {
    authError.textContent = "Ошибка гостевого входа: " + error.message;
  }
});

// Проверка авторизации
onAuthStateChanged(auth, (user) => {
  authScreen.hidden = !!user;
});
console.log("Firebase auth:", auth);
console.log("Кнопка входа:", document.getElementById("email-login"));
console.log("Кнопка регистрации:", document.getElementById("email-register"));
console.log("Кнопка Google:", document.getElementById("google-login"));
console.log("Гостевая кнопка:", document.getElementById("guest-login"));
