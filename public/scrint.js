console.log("script.js laddad");

const list = document.getElementById("list");
const form = document.getElementById("form");
const input = document.getElementById("text");

// ===== HÄMTA & VISA ALLA OBJEKT =====
async function fetchItems() {
  const res = await fetch("/api/items");
  const items = await res.json();

  console.log("Items från server:", items);

  list.innerHTML = "";

  if (items.length === 0) {
    list.innerHTML = "<li>inga objekt ännu</li>";
    return;
  }

  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item.text + (item.done ? " ✔" : "");

    const doneBtn = document.createElement("button");
    doneBtn.textContent = "Klar";
    doneBtn.onclick = async () => {
      await fetch(`/api/items/${item.id}`, {
        method: "PUT"
      });
      fetchItems();
    };

    const delBtn = document.createElement("button");
    delBtn.textContent = "Ta bort";
    delBtn.onclick = async () => {
      if (confirm("Är du säker?")) {
        await fetch(`/api/items/${item.id}`, {
          method: "DELETE"
        });
        fetchItems();
      }
    };

    li.appendChild(doneBtn);
    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

// ===== SKAPA NYTT OBJEKT =====
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (input.value.length < 3) {
    alert("Minst 3 tecken");
    return;
  }

  await fetch("/api/items", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      text: input.value
    })
  });

  input.value = "";
  fetchItems();
});

// ===== KÖR VID START =====
fetchItems();
