const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const empty = document.getElementById("empty");

function addTask() {
  const text = input.value.trim();

  if (!text) {
    Swal.fire({
      icon: "warning",
      title: "Oops...",
      text: "Please enter a task!",
      confirmButtonColor: "#00bbf9",
      scrollbarPadding: false
    });
    return;
  }

  const li = document.createElement("li");

  li.innerHTML = `
    <span>${text}</span>
    <div class="actions">
      <button class="delete-btn">✖</button>
    </div>
  `;

  li.querySelector(".delete-btn").onclick = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "Task will be deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ff4d6d",
      cancelButtonColor: "#00bbf9",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        li.remove();
        checkEmpty();

        Swal.fire({
          icon: "success",
          title: "Deleted!",
          text: "Your task has been removed.",
          timer: 1500,
          showConfirmButton: false
        });
      }
    });
  };

  list.appendChild(li);
  input.value = "";
  checkEmpty();
}

function checkEmpty() {
  empty.style.display = list.children.length === 0 ? "block" : "none";
}