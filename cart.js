// sélectionner tous les boutons +
let plusBtns = document.querySelectorAll(".fa-plus-circle");

// sélectionner tous les boutons -
let minusBtns = document.querySelectorAll(".fa-minus-circle");

// sélectionner les boutons supprimer
let deleteBtns = document.querySelectorAll(".fa-trash-alt");

// sélectionner les boutons like
let likeBtns = document.querySelectorAll(".fa-heart");

// fonction pour calculer le total
function updateTotal() {
  let prices = document.querySelectorAll(".unit-price");
  let quantities = document.querySelectorAll(".quantity");
  let total = 0;

  for (let i = 0; i < prices.length; i++) {
    total += prices[i].innerText * quantities[i].innerText;
  }

  document.querySelector(".total").innerText = total + " $";
}

// augmenter quantité
plusBtns.forEach(btn => {
  btn.addEventListener("click", function () {
    let quantity = btn.nextElementSibling;
    quantity.innerText++;
    updateTotal();
  });
});

// diminuer quantité
minusBtns.forEach(btn => {
  btn.addEventListener("click", function () {
    let quantity = btn.previousElementSibling;

    if (quantity.innerText > 0) {
      quantity.innerText--;
    }

    updateTotal();
  });
});

// supprimer article
deleteBtns.forEach(btn => {
  btn.addEventListener("click", function () {
    let card = btn.closest(".card-body");
    card.remove();
    updateTotal();
  });
});

// bouton like
likeBtns.forEach(btn => {
  btn.addEventListener("click", function () {
    btn.classList.toggle("liked");
  });
});