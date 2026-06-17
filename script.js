const STORAGE_KEY = 'todo-tasks'

let tasks = []

function saveTasks(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

function loadTasks(){
  const raw = localStorage.getItem(STORAGE_KEY)
  tasks = raw ? JSON.parse(raw) : []
}

function renderTasks(){
  const list = document.getElementById('task-list')
  list.innerHTML = ''
  tasks.forEach(task => {
    const li = document.createElement('li')
    li.className = 'task'

    const left = document.createElement('div')
    left.className = 'task__left'

    const checkbox = document.createElement('button')
    checkbox.className = 'task__checkbox'
    checkbox.setAttribute('aria-label', task.completed ? 'Mark as not completed' : 'Mark as completed')
    checkbox.innerHTML = task.completed ? '✓' : ''
    checkbox.addEventListener('click', () => toggleComplete(task.id))

    const text = document.createElement('div')
    text.className = 'task__text' + (task.completed ? ' completed' : '')
    text.textContent = task.text

    left.appendChild(checkbox)
    left.appendChild(text)

    const actions = document.createElement('div')
    actions.className = 'task__actions'

    const del = document.createElement('button')
    del.className = 'btn-icon'
    del.setAttribute('aria-label','Delete task')
    del.textContent = '🗑'
    del.addEventListener('click', () => deleteTask(task.id))

    actions.appendChild(del)

    li.appendChild(left)
    li.appendChild(actions)
    list.appendChild(li)
  })
}

function addTask(text){
  const t = { id: Date.now().toString(), text: text.trim(), completed: false }
  if(!t.text) return
  tasks.unshift(t)
  saveTasks()
  renderTasks()
}

function toggleComplete(id){
  const item = tasks.find(t => t.id === id)
  if(!item) return
  item.completed = !item.completed
  saveTasks()
  renderTasks()
}

function deleteTask(id){
  tasks = tasks.filter(t => t.id !== id)
  saveTasks()
  renderTasks()
}

document.addEventListener('DOMContentLoaded', ()=>{
  loadTasks()
  renderTasks()

  const form = document.getElementById('task-form')
  const input = document.getElementById('task-input')

  form.addEventListener('submit', e => {
    e.preventDefault()
    addTask(input.value)
    input.value = ''
    input.focus()
  })
})
