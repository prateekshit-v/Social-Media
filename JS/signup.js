const signup = async (event) => {
  if (event) event.preventDefault();
  let username = document.querySelector("#username").value;
  let email = document.querySelector("#email").value;
  let password = document.querySelector("#password").value;
  let confirmPassword = document.querySelector("#confirm_password").value;
  let data = {
    username,
    email,
    password,
    confirmPassword,
  };
  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }
  console.log(data);
  // #TODO: Implement data save logic for the above data fetched
  // #TODO: Implement logic to check if the user already exists
  response = await fetch("/DATA/db.json");
  console.log(response);
};

document.querySelector(".sign__Up").addEventListener("submit", signup);
