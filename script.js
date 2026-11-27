function checkForm() {

  var ok = true;

  // wipe old messages first so they don't stack up
  document.getElementById("name-error").textContent = "";
  document.getElementById("email-error").textContent = "";
  document.getElementById("phone-error").textContent = "";
  document.getElementById("level-error").textContent = "";
  document.getElementById("success").textContent = "";

  var name = document.getElementById("name").value;
  if (name == "") {
    document.getElementById("name-error").textContent = "Please enter your name.";
    ok = false;
  }

  var email = document.getElementById("email").value;
  if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
    document.getElementById("email-error").textContent = "Please enter a real email like name@example.com.";
    ok = false;
  }

  // take out dashes and spaces so 868-555-0123 becomes 8685550123
  var phone = document.getElementById("phone").value;
  var phone2 = phone.split("-").join("");
  var phone3 = phone2.split(" ").join("");
  if (phone3.length < 7 || isNaN(phone3)) {
    document.getElementById("phone-error").textContent = "Please enter a phone number using numbers only like 868-555-0123.";
    ok = false;
  }

  var level = document.getElementById("level").value;
  if (level == "") {
    document.getElementById("level-error").textContent = "Please choose a programme.";
    ok = false;
  }

  if (ok == true) {
    document.getElementById("success").textContent = "Thank you! We will contact you soon.";
    document.getElementById("trial-form").reset();
  }

  return false;
}
