JavaScript

function showMessage(message) {
  alert(message);
}

function selectLevel(level) {
  alert("تم اختيار المستوى: " + level);
}

function changeLanguage(language) {
  document.documentElement.lang = language;

  if (language === "ar") {
    alert("مرحبا بك في HAMID BOXING");
  } else if (language === "fr") {
    alert("Bienvenue chez HAMID BOXING");
  } else {
    alert("Welcome to HAMID BOXING");
  }
}

function startTraining() {
  alert("مرحبا بك! اختر برنامجك التدريبي.");
}
