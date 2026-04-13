let _nextId = 1;

/**
 * Resets the internal ID counter. Intended for use in tests only.
 */
export function _resetId() {
  _nextId = 1;
}

/**
 * Creates a new Todo item.
 * @param {string} title
 * @returns {{ id: number, title: string, completed: boolean }}
 */
function createTodo(title) {
  return { id: _nextId++, title: title.trim(), completed: false };
}

/**
 * Adds a todo to the list. Throws if title is empty or whitespace-only.
 * @param {Object[]} todos
 * @param {string} title
 * @returns {Object[]} New array with the added todo.
 */
export function addTodo(todos, title) {
  if (!title || !title.trim()) throw new Error('Title cannot be empty');
  return [...todos, createTodo(title)];
}

/**
 * Removes a todo by its id. Throws if the todo does not exist.
 * @param {Object[]} todos
 * @param {number} id
 * @returns {Object[]} New array without the removed todo.
 */
export function removeTodo(todos, id) {
  const exists = todos.some((t) => t.id === id);
  if (!exists) throw new Error('Todo not found');
  return todos.filter((t) => t.id !== id);
}

/**
 * Toggles the completed state of a todo. Throws if the todo does not exist.
 * @param {Object[]} todos
 * @param {number} id
 * @returns {Object[]} New array with the toggled todo.
 */
export function toggleTodo(todos, id) {
  const exists = todos.some((t) => t.id === id);
  if (!exists) throw new Error('Todo not found');
  return todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
}

/**
 * Filters todos by status.
 * @param {Object[]} todos
 * @param {'all'|'active'|'completed'} filter
 * @returns {Object[]}
 */
export function filterTodos(todos, filter) {
  if (filter === 'active') return todos.filter((t) => !t.completed);
  if (filter === 'completed') return todos.filter((t) => t.completed);
  return todos;
}

/**
 * Returns the count of todos, optionally filtered.
 * @param {Object[]} todos
 * @param {'all'|'active'|'completed'} filter
 * @returns {number}
 */
export function countTodos(todos, filter = 'all') {
  return filterTodos(todos, filter).length;
}
