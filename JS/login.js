const login = async (event) => {
  if (event) event.preventDefault();
  const usernameInput = document.querySelector("#username");
  const passwordInput = document.querySelector("#password");
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();
  try {
    const response = await fetch("/DATA/db.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    if (username === data.username && password === data.password) {
      alert("Login Successful");
      window.location.href = "/HTML/index.html";
    } else {
      alert("Invalid Credentials");
    }
  } catch (error) {
    console.error("Error:", error);
    alert("An error occurred. Please try again.");
  } finally {
    usernameInput.value = "";
    passwordInput.value = "";
  }
};

document.querySelector(".login__form").addEventListener("submit", login);
