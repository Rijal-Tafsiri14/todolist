document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("taskInput");
  const addBtn = document.getElementById("addBtn");
  const taskList = document.getElementById("taskList");

  loadTasks();

  addBtn.addEventListener("click", addTask);
  taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      addTask();
    }
  });

  function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const taskObj = { text: taskText, done: false };
    createTaskElement(taskObj);
    saveTasks();

    taskInput.value = "";
  }

  function createTaskElement(taskObj) {
    const li = document.createElement("li");

    // teks tugas
    const span = document.createElement("span");
    span.textContent = taskObj.text;
    li.appendChild(span);

    // dropdown status
    const statusSelect = document.createElement("select");
    const optionBelum = new Option("Belum", "belum");
    const optionSelesai = new Option("Selesai", "selesai");
    statusSelect.add(optionBelum);
    statusSelect.add(optionSelesai);

    statusSelect.value = taskObj.done ? "selesai" : "belum";
    if (taskObj.done) li.classList.add("done");

    statusSelect.addEventListener("change", () => {
      li.classList.toggle("done", statusSelect.value === "selesai");
      saveTasks();
    });

    li.appendChild(statusSelect);

    // tombol hapus
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.classList.add("delete");
    deleteBtn.addEventListener("click", () => {
  li.classList.add("removing"); 
  setTimeout(() => {
    li.remove();
    saveTasks();
  }, 300); // tunggu animasi selesai
});

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  }

  function saveTasks() {
    const tasks = [];
    document.querySelectorAll("#taskList li").forEach((li) => {
      tasks.push({
        text: li.querySelector("span").textContent,
        done: li.querySelector("select").value === "selesai",
      });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function loadTasks() {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      const tasks = JSON.parse(saved);
      tasks.forEach((taskObj) => createTaskElement(taskObj));
    }
  }
});
