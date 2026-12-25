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
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import {
  getAuth,
  signOut,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInAnonymously,
  onAuthStateChanged,
  updateProfile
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
// Подключение Supabase
const SUPABASE_URL = "https://hoaufitvfejikwxoknhl.supabase.co";
const SUPABASE_KEY = "sb_publishable_AjqgUK6vaIzWWYi6NnckaA_7jdLUd1P";

const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY,
  {
    accessToken: async () => {
      const user = auth.currentUser;
      return user ? await user.getIdToken() : null;
    }
  }
);
console.log("SUPABASE URL:", SUPABASE_URL);

console.log(
  "STORAGE URL:",
  `${SUPABASE_URL}/storage/v1/bucket`
);
console.log("Supabase подключён:", !!supabase);
alert("Firebase запущен!");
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

    document.documentElement.style.setProperty(
      "--send-color",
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
const logoutButton = document.getElementById("logout-button");

logoutButton.addEventListener("click", async () => {
  try {
    await signOut(auth);
  } catch (error) {
    alert("Ошибка выхода: " + error.message);
  }
});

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
    authError.textContent =
      "Код: " + error.code +
      " | Сообщение: " + error.message;

    console.error("Google Auth Error:", error);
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


// Проверка авторизации и обновление профиля

const profileEmail = document.getElementById("profile-email");
const profileName = document.getElementById("profile-name");
const profileType = document.getElementById("profile-type");
const avatarSelect = document.getElementById("avatar-select");
const avatarFile = document.getElementById("avatar-file");
const avatarImage = document.getElementById("profile-avatar-image");
const avatarPlaceholder = document.getElementById("profile-avatar-placeholder");
const profileNameInput = document.getElementById("profile-name-input");

// Открытие редактирования ника
profileName.addEventListener("click", () => {
  alert("Нажатие на ник работает!");

  profileNameInput.value = profileName.textContent;

  profileName.style.display = "none";
  profileNameInput.style.display = "block";

  profileNameInput.focus();
});

// Сохранение ника
async function saveNickname() {

async function saveNickname() {
  const nickname = profileNameInput.value.trim();
  const user = auth.currentUser;

  if (!user) {
    alert("Сначала войди в аккаунт.");
    return;
  }

  if (nickname.length < 2 || nickname.length > 24) {
    alert("Никнейм должен содержать от 2 до 24 символов.");
    profileNameInput.focus();
    return;
  }

  try {
    await updateProfile(user, {
      displayName: nickname
    });

    profileName.textContent = nickname;

    profileNameInput.style.display = "none";
    profileName.style.display = "inline-block";

    alert("Никнейм сохранён!");

  } catch (error) {
    console.error("Ошибка сохранения ника:", error);
    alert("Не удалось сохранить никнейм: " + error.message);
  }
}

// Enter сохраняет ник
profileNameInput.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
  profileNameInput.style.display = "none";
  profileName.style.display = "inline-block";
  }

  // Escape отменяет редактирование
  if (event.key === "Escape") {
    profileNameInput.hidden = true;
    profileName.hidden = false;
  }
});
onAuthStateChanged(auth, (user) => {
  alert("Проверка авторизации запущена!");
  if (user) {
    authScreen.hidden = true;
  const filePath = `${user.uid}/avatar`;

const { data } = supabase.storage
  .from("avatars")
  .getPublicUrl(filePath);

avatarImage.onload = () => {
  console.log("Аватар успешно загружен!");
  avatarImage.hidden = false;
  avatarPlaceholder.hidden = true;
};

avatarImage.onerror = () => {
  console.error("Не удалось получить аватар:", data.publicUrl);

  avatarImage.hidden = true;
  avatarPlaceholder.hidden = false;

  alert("Файл найден, но браузер не смог загрузить изображение.");
};

avatarImage.src = data.publicUrl + "?t=" + Date.now();
    console.log("UID:", user.uid);
    console.log("Email:", user.email);
    console.log("Anonymous:", user.isAnonymous);
    console.log("Providers:", user.providerData);

    profileEmail.textContent =
      user.email || "Электронная почта не добавлена";

    profileName.textContent =
      user.displayName ||
      (user.email ? user.email.split("@")[0] : "Гость");

    if (user.isAnonymous) {
      profileType.textContent = "Гостевой аккаунт";
    } else if (
      user.providerData.some(provider =>
        provider.providerId === "google.com"
      )
    ) {
      profileType.textContent = "Google";
    } else {
      profileType.textContent = "Аккаунт с почтой";
    }

  } else {
    authScreen.hidden = false;
  }
});



// Выбор, загрузка и сохранение аватара

avatarSelect.addEventListener("click", () => {
  avatarFile.click();
});

avatarFile.addEventListener("change", async () => {
  const file = avatarFile.files[0];

  if (!file) return;

  const user = auth.currentUser;

  if (!user) {
    alert("Сначала войди в аккаунт.");
    return;
  }

  const allowedTypes = [
    "image/png",
    "image/jpeg",
    "image/webp",
    "image/gif"
  ];

  if (!allowedTypes.includes(file.type)) {
    alert("Поддерживаются PNG, JPG, WEBP и GIF.");
    avatarFile.value = "";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    alert("Размер аватара не должен превышать 5 МБ.");
    avatarFile.value = "";
    return;
  }

  try {
    const filePath = `${user.uid}/avatar`;

    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(filePath, file, {
        upsert: true,
        contentType: file.type
      });

    if (uploadError) {
  console.error("Supabase upload error:", {
    message: uploadError.message,
    statusCode: uploadError.statusCode,
    error: uploadError.error
  });

  alert(
    "Ошибка Supabase:\n" +
    uploadError.message +
    "\nКод: " + uploadError.statusCode
  );

  return;
    }

    const { data } = supabase.storage
      .from("avatars")
      .getPublicUrl(filePath);

    avatarImage.src = data.publicUrl + "?t=" + Date.now();
    avatarImage.hidden = false;
    avatarPlaceholder.hidden = true;

    alert("Аватар сохранён в облаке!");

  } catch (error) {
    console.error("Ошибка загрузки аватара:", error);
    alert("Не удалось сохранить аватар: " + error.message);
  }

  avatarFile.value = "";
});



