document.addEventListener("DOMContentLoaded", function (event) {
  kreirajDogadaje();

  const specialCharsRegex = /[!#?$<]/;
  const multilineTextRegex = /^([^!#?$<]{10,1000})$/;
  const mailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const brojRegex = /^\+?\d{8,}$/;

  const today = new Date();

  //REZERVACIJA

  if (window.location.href.includes("rezervacija")) {
    const form = document.querySelector("form");
    const ime = document.querySelector("#ime");
    const prezime = document.querySelector("#prezime");
    const email = document.querySelector("#email");
    const telefon = document.querySelector("#telefon");
    const broj_osoba = document.querySelector("#broj_osoba");
    const datum = document.querySelector("#datum");
    const vrijeme = document.querySelector("#vrijeme");
    const dodatne_usluge = document.querySelector("#dodatne_usluge");
    const napomena = document.querySelector("#napomena");

    const sk1 = document.querySelector("#sk1");
    const sk2 = document.querySelector("#sk2");
    const sk3 = document.querySelector("#sk3");
    const sk4 = document.querySelector("#sk4");
    const sk5 = document.querySelector("#sk5");
    const sk6 = document.querySelector("#sk6");
    const sk7 = document.querySelector("#sk7");
    const sk8 = document.querySelector("#sk8");
    const sk9 = document.querySelector("#sk9");
    const sk10 = document.querySelector("#sk10");

    function provjeri() {
      if (
        sk1.classList.contains("makni") &&
        sk2.classList.contains("makni") &&
        sk3.classList.contains("makni") &&
        sk4.classList.contains("makni") &&
        sk5.classList.contains("makni") &&
        sk6.classList.contains("makni") &&
        sk7.classList.contains("makni") &&
        sk8.classList.contains("makni") &&
        sk9.classList.contains("makni")
      )
        hideError();
    }

    const greska = document.querySelector("#gresk");
    hideError();
    greska.addEventListener("click", hideError);

    function showErrors(lista_greski) {
      greska.innerHTML = lista_greski;
      greska.style.display = "block";
    }

    function showError() {
      //greska.innerHTML = lista_gresaka;
      greska.style.display = "block";
    }

    function hideError() {
      greska.style.display = "none";
    }

    if (datum.value == "") vrijeme.disabled = true;
    else vrijeme.disabled = false;

    datum.addEventListener("change", function () {
      if (datum.value !== "") {
        vrijeme.disabled = false;
      } else {
        vrijeme.disabled = true;
      }
    });

    ime.addEventListener("focusout", function () {
      if (specialCharsRegex.test(ime.value)) {
        //lista_gresaka += "<p>Ime ne smije sadržavati posebne znakove.</p>";
        sk1.classList.remove("makni");
        showError();
        ime.style.border = "1px solid red";
        event.preventDefault();
        return;
      } else {
        ime.style.border = "1px solid green";
        sk1.classList.add("makni");
        provjeri();
      }
    });

    prezime.addEventListener("focusout", function () {
      if (specialCharsRegex.test(prezime.value)) {
        //lista_gresaka += "<p>Prezime ne smije sadržavati posebne znakove.</p>";
        sk2.classList.remove("makni");
        showError();
        prezime.style.border = "1px solid red";
        event.preventDefault();
        return;
      } else {
        prezime.style.border = "1px solid green";
        sk2.classList.add("makni");
        provjeri();
      }
    });

    email.addEventListener("focusout", function () {
      if (!mailRegex.test(email.value)) {
        //lista_gresaka += "<p>E-mail adresa nije u ispravnom formatu.</p>";
        sk3.classList.remove("makni");
        showError();
        email.style.border = "1px solid red";
        event.preventDefault();
        return;
      } else {
        email.style.border = "1px solid green";
        sk3.classList.add("makni");
        provjeri();
      }
    });

    telefon.addEventListener("focusout", function () {
      if (!brojRegex.test(telefon.value)) {
        //lista_gresaka += "<p>Telefonski broj nije u ispravnom formatu.</p>";
        sk4.classList.remove("makni");
        showError();
        telefon.style.border = "1px solid red";
        event.preventDefault();
        return;
      } else {
        telefon.style.border = "1px solid green";
        sk4.classList.add("makni");
        provjeri();
      }
    });

    napomena.addEventListener("focusout", function () {
      if (specialCharsRegex.test(napomena.value)) {
        //lista_gresaka += "<p>Napomena ne smije sadržavati posebne znakove.</p>";
        sk5.classList.remove("makni");
        showError();
        napomena.style.border = "1px solid red";
        event.preventDefault();
        return;
      } else {
        napomena.style.border = "1px solid green";
        sk5.classList.add("makni");
        provjeri();
      }

      if (!multilineTextRegex.test(napomena.value)) {
        //lista_gresaka +=
        // "<p>Napomena mora sadržavati između 10 i 1000 znakova, bez posebnih znakova.</p>";
        sk6.classList.remove("makni");
        showError();
        napomena.style.border = "1px solid red";
        event.preventDefault();
        return;
      } else {
        napomena.style.border = "1px solid green";
        sk6.classList.add("makni");
        provjeri();
      }
    });

    datum.addEventListener("focusout", function () {
      const selectedDate = new Date(datum.value);
      selectedDate.setHours(23, 59, 59, 999);
      if (selectedDate < today) {
        //lista_gresaka += "<p>Odaberite datum koji nije prošao.</p>";
        sk7.classList.remove("makni");
        showError();
        datum.style.border = "1px solid red";
        event.preventDefault();
        return;
      } else {
        datum.style.border = "1px solid green";
        sk7.classList.add("makni");
        provjeri();
      }
    });

    vrijeme.addEventListener("focusout", function () {
      if (!vrijeme.disabled) {
        const selectedTime = new Date(`${datum.value}T${vrijeme.value}`);

        if (selectedTime < today) {
          //lista_gresaka += "<p>Odaberite vrijeme koje nije prošlo.</p>";
          sk8.classList.remove("makni");
          showError();
          vrijeme.style.border = "1px solid red";
          event.preventDefault();
          return;
        } else {
          vrijeme.style.border = "1px solid green";
          sk8.classList.add("makni");
          provjeri();
        }
      } else vrijeme.style.border = "1px solid green";
    });

    broj_osoba.addEventListener("focusout", function () {
      if (broj_osoba.value == 0) {
        //lista_gresaka += "<p>Trebate odabrati barem jednu osobu.</p>";
        sk9.classList.remove("makni");
        showError();
        broj_osoba.style.border = "1px solid red";
        event.preventDefault();
        return;
      } else {
        broj_osoba.style.border = "1px solid green";
        sk9.classList.add("makni");
        provjeri();
      }
    });

    form.addEventListener("submit", function (event) {
      let lista_greski = "";
      if (
        !ime.value ||
        !prezime.value ||
        !email.value ||
        !telefon.value ||
        !broj_osoba.value ||
        !datum.value ||
        !vrijeme.value ||
        !napomena.value
      ) {
        sk10.classList.remove("makni");
        showError();
        if (!ime.value) ime.style.border = "1px solid red";
        if (!prezime.value) prezime.style.border = "1px solid red";
        if (!email.value) email.style.border = "1px solid red";
        if (!telefon.value) telefon.style.border = "1px solid red";
        if (!broj_osoba.value) broj_osoba.style.border = "1px solid red";
        if (!datum.value) datum.style.border = "1px solid red";
        if (!vrijeme.value) vrijeme.style.border = "1px solid red";
        if (!napomena.value) napomena.style.border = "1px solid red";
        event.preventDefault();
        return;
      } else sk10.classList.add("makni");

      broj_osoba.style.border = "1px solid green";

      if (specialCharsRegex.test(ime.value)) {
        lista_greski += "<p>Ime ne smije sadržavati posebne znakove.</p>";
        showError(lista_greski);
        ime.style.border = "1px solid red";
        event.preventDefault();
        return;
      } else ime.style.border = "1px solid green";

      if (specialCharsRegex.test(prezime.value)) {
        lista_greski += "<p>Prezime ne smije sadržavati posebne znakove.</p>";
        showError(lista_greski);
        prezime.style.border = "1px solid red";
        event.preventDefault();
        return;
      } else prezime.style.border = "1px solid green";

      if (!mailRegex.test(email.value)) {
        lista_greski += "<p>E-mail adresa nije u ispravnom formatu.</p>";
        showError(lista_greski);
        email.style.border = "1px solid red";
        event.preventDefault();
        return;
      } else email.style.border = "1px solid green";

      if (!brojRegex.test(telefon.value)) {
        lista_greski += "Telefonski broj nije u ispravnom formatu.";
        showError(lista_greski);
        telefon.style.border = "1px solid red";
        event.preventDefault();
        return;
      } else telefon.style.border = "1px solid green";

      if (specialCharsRegex.test(napomena.value)) {
        lista_greski += "Napomena ne smije sadržavati posebne znakove.";
        showError(lista_greski);
        napomena.style.border = "1px solid red";
        event.preventDefault();
        return;
      } else napomena.style.border = "1px solid green";

      if (!multilineTextRegex.test(napomena.value)) {
        lista_greski +=
          "<p>Napomena mora sadržavati između 10 i 1000 znakova, bez posebnih znakova.</p>";
        showError(lista_greski);
        napomena.style.border = "1px solid red";
        event.preventDefault();
        return;
      } else napomena.style.border = "1px solid green";

      const selectedDate = new Date(datum.value);
      selectedDate.setHours(23, 59, 59, 999);
      if (selectedDate < today) {
        lista_greski += "<p>Odaberite datum koji nije prošao.</p>";
        showError(lista_greski);
        datum.style.border = "1px solid red";
        event.preventDefault();
        return;
      } else datum.style.border = "1px solid green";

      if (!vrijeme.disabled) {
        const selectedTime = new Date(`${datum.value}T${vrijeme.value}`);

        if (
          selectedDate.toDateString() === today.toDateString() &&
          selectedTime < today
        ) {
          lista_greski += "<p>Odaberite vrijeme koje nije prošlo.</p>";
          showError(lista_greski);
          vrijeme.style.border = "1px solid red";
          event.preventDefault();
          return;
        }
      } else vrijeme.style.border = "1px solid green";

      hideError();
      form.submit();
    });
  }

  //KONTAKT

  if (
    !window.location.href.includes("rezervacija") &&
    !window.location.href.includes("autor") &&
    !window.location.href.includes("dokumentacija") &&
    !window.location.href.includes("ponuda1") &&
    !window.location.href.includes("ponuda2") &&
    !window.location.href.includes("ponuda3")
  ) {
    const form = document.querySelector("form");
    const predmet = document.querySelector("#predmet");
    const poruka = document.querySelector("#poruka");

    const sk1 = document.querySelector("#sk1");
    const sk2 = document.querySelector("#sk2");
    const sk3 = document.querySelector("#sk3");

    const greska = document.querySelector("#gresk");
    hideError();
    greska.addEventListener("click", hideError);

    function provjeri() {
      if (sk1.classList.contains("makni") && sk2.classList.contains("makni"))
        hideError();
    }

    function showError() {
      //greska.textContent = poruka;
      greska.style.display = "block";
    }

    function hideError() {
      greska.style.display = "none";
    }

    poruka.addEventListener("focusout", function () {
      if (specialCharsRegex.test(poruka.value)) {
        sk1.classList.remove("makni");
        showError();
        poruka.style.border = "1px solid red";
        event.preventDefault();
        return;
      } else {
        poruka.style.border = "1px solid green";
        sk1.classList.add("makni");
        provjeri();
      }
    });
    predmet.addEventListener("focusout", function () {
      if (specialCharsRegex.test(predmet.value)) {
        sk2.classList.remove("makni");
        showError();
        predmet.style.border = "1px solid red";
        event.preventDefault();
        return;
      } else {
        predmet.style.border = "1px solid green";
        sk2.classList.add("makni");
        provjeri();
      }
    });

    form.addEventListener("submit", function (event) {
      if (!predmet.value || !poruka.value) {
        sk3.classList.remove("makni");
        showError();
        event.preventDefault();
        return;
      }

      if (specialCharsRegex.test(predmet.value)) {
        showError("Predmet ne smije sadržavati posebne znakove.");
        predmet.style.border = "1px solid red";
        event.preventDefault();
        return;
      } else predmet.style.border = "1px solid green";

      if (specialCharsRegex.test(poruka.value)) {
        showError("Poruka ne smije sadržavati posebne znakove.");
        poruka.style.border = "1px solid red";
        event.preventDefault();
        return;
      } else poruka.style.border = "1px solid green";

      if (!provjeriRadio()) {
        showError("Morate odabrati barem jednu opciju.");
        event.preventDefault();
        return;
      }

      hideError();
      form.submit();
    });
  }
});

function kreirajDogadaje() {
  const tableRows = document.querySelectorAll("tr");
  tableRows.forEach((row) => {
    row.addEventListener("mouseover", () => {
      if (window.matchMedia("(max-width: 480px)").matches) {
        zamijeni();
      }
    });
  });
}

function zamijeni() {
  var zam = document.getElementsByClassName("tabla")[0];
  let element =
    "<table class='tablica'><thead><tr class='zgl'><th>Cijena po noćenju</th><th>Dodatne informacije</th></tr></thead><tbody><tr><td>50 &#x20AC;</td><td>Uključen doručak i parking</td></tr><tr><td>75 &#x20AC;</td><td>Uključen doručak, ručak i parking</td></tr><tr><td colspan='2'>10 &#x20AC; po danu</td></tr><tr><td>15 &#x20AC;</td><td>Masaža cijelog tijela</td></tr><tr><td>7 &#x20AC;</td><td>Masaža leđa</td></tr><tr><td>20 &#x20AC;</td><td>Kompletna spa usluga</td></tr><tr><td>60 &#x20AC; po danu</td><td>Uključen projektor i pribor za sastanke</td></tr></tbody></table>";
  zam.innerHTML = element;
}

function provjeriRadio() {
  var radio = document.getElementsByName("query_type");
  for (var i = 0; i < radio.length; i++) {
    if (radio[i].checked) {
      return true;
    }
  }
  return false;
}
