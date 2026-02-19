/* SWITCH FORMS */
function showSignup(){
  document.getElementById("loginBox").classList.add("hidden");
  document.getElementById("signupBox").classList.remove("hidden");
}

function showLogin(){
  document.getElementById("signupBox").classList.add("hidden");
  document.getElementById("loginBox").classList.remove("hidden");
}

/* SIGNUP */
function signup(){

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const pass = document.getElementById("password").value.trim();
  const confirm = document.getElementById("confirm").value.trim();

  if(name === "" || email === "" || pass === "" || confirm === ""){
    alert("Please fill all fields");
    return;
  }

  if(pass !== confirm){
    alert("Passwords do not match");
    return;
  }

  const user = { name, email, pass };

  localStorage.setItem("user", JSON.stringify(user));

  alert("Signup successful!");
  showLogin();
}

/* LOGIN */
function login(){

  const email = document.getElementById("loginEmail").value.trim();
  const pass = document.getElementById("loginPassword").value.trim();

  const savedUser = JSON.parse(localStorage.getItem("user"));

  if(!savedUser){
    alert("No user found. Please signup first.");
    return;
  }

  if(email === savedUser.email && pass === savedUser.pass){
    alert("Login successful!");
  }else{
    alert("Invalid email or password");
  }
}
