const password1Field = document.querySelector("#password1");
const password2Field = document.querySelector("#password2");
const generateBtn = document.querySelector("#generate");
const lengthSlider = document.querySelector("#length");
const lengthValue = document.querySelector("#lengthValue");
const includeLetters = document.querySelector("#includeLetters");
const includeNumbers = document.querySelector("#includeNumbers");
const includeSymbols = document.querySelector("#includeSymbols");
const emptyPasswordWarningEl = document.querySelector("#empty-warning");
lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;

 if(includeLetters.checked || includeSymbols.checked || includeNumbers.checked){
   password1Field.value = getRandomPassword();
  password2Field.value = getRandomPassword();
 }
 else{
    emptyPasswordWarningEl.style.display = "block";
    return;
 }
   emptyPasswordWarningEl.style.display = "none";
});

const passwordObject = {
  addLetters: "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ",
  addNumbers: "0123456789",
  addSymbols: "!@#$%^&*()-_=+[]{};:,.<>?/|~",
};
function shuffle(str){
   let temp = [...str]
   let result = []
   for(let i = 0 ; i < str.length; i++){
      let randomIndex = Math.floor(Math.random() * temp.length)
      result.push(temp[randomIndex])
      temp.splice(randomIndex,1)
   }
   return result.join("").trim()
}
function getRandomPassword() {
  let password = "";
  let customPasswordChars = "";
  let leastIncludeLength = 2;
  if (includeLetters.checked) {
    //guarantee atleast two for each case before random pick of for loop which may or may not pick user specified (letter-number-symbol)
    customPasswordChars += passwordObject.addLetters;
    for (let i = 0; i < leastIncludeLength; i++) {
      let randomIndex = Math.floor(
        Math.random() * passwordObject.addLetters.length
      );
      password += passwordObject.addLetters[randomIndex];
    }
  }
  if (includeSymbols.checked) {
    customPasswordChars += passwordObject.addSymbols;
    for (let i = 0; i < leastIncludeLength; i++) {
      let randomIndex = Math.floor(
        Math.random() * passwordObject.addSymbols.length
      );
    password += passwordObject.addSymbols[randomIndex];
    }
  }
  if (includeNumbers.checked) {
    customPasswordChars += passwordObject.addNumbers;
    for (let i = 0; i < leastIncludeLength; i++) {
      let randomIndex = Math.floor(
        Math.random() * passwordObject.addNumbers.length
      );
     password += passwordObject.addNumbers[randomIndex];
    }
  }

  for (let i = 0; i < lengthSlider.value; i++) {
      if (password.length >= lengthSlider.value) {
      break;
    }
    let randomIndex = Math.floor(Math.random() * customPasswordChars.length);
    password += customPasswordChars[randomIndex];
  }

  return shuffle(password);
}
generateBtn.addEventListener("click", () => {
 

 if(includeLetters.checked || includeSymbols.checked || includeNumbers.checked){
  password1Field.value = getRandomPassword();
  password2Field.value = getRandomPassword();
 }
  else{
    emptyPasswordWarningEl.style.display = "block";
    return;
 }
   emptyPasswordWarningEl.style.display = "none";
});
