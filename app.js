const uploadBox = document.querySelector("#dropArea");
const upload = document.querySelector("#fileInput");

const box1 = document.querySelector(".one");
const box2 = document.querySelector(".two");

const remove = document.getElementById("remove");
const change = document.getElementById("change");

const uploadInfo = document.querySelector(".upload-info");

const err1 = document.querySelector(".err1");
const err2 = document.querySelector(".err2");

const email = document.getElementById("email");
const pic = document.getElementById("pic");

const btn = document.querySelector("button");

const main = document.querySelector(".main");
const main2 = document.querySelector(".main2");

const fullName = document.getElementById("full_Name");
const username = document.getElementById("username");

const email2 = document.querySelector("#emailId");
const name2 = document.querySelector("#nameuser");
const username2 = document.querySelector("#username1");
const mainname = document.querySelector("#name");

const avatar = document.querySelector("#avatar");

let file;

// 👉 Box click → file input trigger
uploadBox.addEventListener("click", () => upload.click());

// 👉 File select handler
function handleFileSelect(e) {
  file = e.target.files[0];

  if (file && file.size <= 500 * 1024) {
    err1.style.display = "none";
    uploadInfo.style.display = "block";
    pic.src = URL.createObjectURL(file);

    box1.style.display = "none";
    box2.style.display = "block";
  } else {
    uploadInfo.style.display = "none";
    err1.style.display = "block";
  }
}

// 👉 Listen file input change
upload.addEventListener("change", handleFileSelect);

// 👉 Remove file
remove.addEventListener("click", () => {
  upload.value = "";
  file = "";
  box1.style.display = "block";
  box2.style.display = "none";
});

// 👉 Change file (open again file selector)
change.addEventListener("click", () => upload.click());

// 👉 Email validation
email.addEventListener("input", () => {
  const val = email.value.trim();
  const check = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (check.test(val)) {
    err2.style.display = "none";
    email.style.border = "1.5px solid hsl(245, 19%, 45%)";
  } else {
    err2.style.display = "block";
    email.style.border = "1.5px solid hsla(7, 88%, 67%, 0.77)";
  }
});

// 👉 Form submit check
btn.addEventListener("click", () => {
  let inpts = document.querySelectorAll(".inpt");
  let allClear = true;

  // Inputs validation
  for (let inpt of inpts) {
    if (inpt.value.trim() === "") {
      inpt.style.border = "1.5px solid red";
      allClear = false;
    } else {
      inpt.style.border = "1.5px solid hsl(245, 19%, 45%)";
    }
  }

  // Email error check
  if (err2.style.display === "block") {
    allClear = false;
  }

  // File validation
  if (!file || file.size > 500 * 1024) {
    uploadBox.style.border = "1.5px dashed red";
    allClear = false;
  } else {
    uploadBox.style.border = "1.5px dashed hsl(245, 19%, 45%)";
  }

  // Final step → success
  if (allClear) {
    main.style.display = "none";
    main2.style.display = "flex";

    email2.innerText = email.value;
    name2.innerText = fullName.value;
    username2.innerText = username.value;
    mainname.innerText = fullName.value;

    avatar.src = URL.createObjectURL(file);
  }
});
