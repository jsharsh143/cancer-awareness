async function fetchQuote() {
  try {
    const res = await fetch("https://api.quotable.io/random");
    const data = await res.json();
    const quoteEl = document.getElementById("quote");
    quoteEl.style.opacity = 0;
    setTimeout(() => {
      quoteEl.textContent = `"${data.content}" — ${data.author}`;
      quoteEl.style.opacity = 1;
    }, 400);
  } catch (error) {
    console.error("Error fetching quote:", error);
    document.getElementById("quote").textContent = "Failed to load quote.";
  }
}

document.getElementById("new-quote").addEventListener("click", fetchQuote);
window.addEventListener("load", fetchQuote);
