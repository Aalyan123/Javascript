let search = document.querySelector("#search");
let cards = document.querySelectorAll(".card");

let notFound = document.createElement("h2");
notFound.textContent = "Not Found";
notFound.style.display = "none";
notFound.classList.add("noFound");

search.addEventListener("input", function () {
  let input = search.value.toLowerCase();
  let notMatchFound = true;

  cards.forEach(function (card) {
    let job = card.querySelector("p").textContent.toLowerCase();
    let name = card.querySelector("h3").textContent.toLowerCase();

    if (job.includes(input) || name.includes(input)) {
      card.style.display = "block";
      notMatchFound = false;
    } else {
      card.style.display = "none";
    }
  });
  if (notMatchFound) {
    notFound.style.display = "block";
  } else {
    notFound.style.display = "none";
  }
  document.body.appendChild(notFound);
});
