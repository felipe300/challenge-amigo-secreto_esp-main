let list = [];
const randomNumber = Math.floor(Math.random() * list.length) + 0;
let friendList = document.getElementById("listaAmigos");
let result = document.getElementById("resultado");
let friend = document.getElementById("amigo");

function clearInput() {
  document.getElementById("amigo").value = "";
}

function agregarAmigo() {
  const newFriend = friend.value.trim();

  if (newFriend === "") {
    alert("Por favor ingresa el nombre de un amigo.");
  } else {
    if (friend !== "") {
      const li = document.createElement("li");
      li.textContent = newFriend;

      list.push(newFriend);
      friendList.appendChild(li);

      clearInput();
    }
  }
}

function sortearAmigo() {
  if (list.length > 1) {
    result.textContent = list[randomNumber];
    friendList.innerHTML = "";
  } else {
    alert("El sorteo se debe hacer con más de 1 amigo.");
  }
}
