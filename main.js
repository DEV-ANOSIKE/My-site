const searchInput = document.getElementById("search");

searchInput.addEventListener("keyup", function() {
  let filter = searchInput.value.toLowerCase();
  let cards = document.querySelectorAll(".music-card");
  
  cards.forEach(card => {
    let text = card.innerText.toLowerCase();
    card.style.display = text.includes(filter) ? "block" : "none";
  });
});