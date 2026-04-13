import { describe, it, expect, beforeEach } from 'vitest';
import { addTodo, removeTodo, toggleTodo, filterTodos, countTodos, _resetId } from '../src/todo.js';

describe('Todo App', () => {
  beforeEach(() => {
    _resetId();
  });

  // ── addTodo ──────────────────────────────────────────────────────────────
  describe('addTodo', () => {
    it('adds a todo to an empty list', () => {
      const result = addTodo([], 'Buy milk');
      expect(result).toHaveLength(1);
      expect(result[0].title).toBe('Buy milk');
      expect(result[0].completed).toBe(false);
    });

    it('adds multiple todos', () => {
      let result = addTodo([], 'First');
      result = addTodo(result, 'Second');
      expect(result).toHaveLength(2);
    });

    it('trims spaces from the title', () => {
      const result = addTodo([], '  Task with spaces  ');
      expect(result[0].title).toBe('Task with spaces');
    });

    it('throws if title is empty', () => {
      expect(() => addTodo([], '')).toThrow('Title cannot be empty');
    });

    it('throws if title contains only spaces', () => {
      expect(() => addTodo([], '   ')).toThrow('Title cannot be empty');
    });

    it('does not modify the original array', () => {
      const original = [];
      addTodo(original, 'Test');
      expect(original).toHaveLength(0);
    });
  });

  // ── removeTodo ───────────────────────────────────────────────────────────
  describe('removeTodo', () => {
    it('removes a todo by id', () => {
      const list = addTodo([], 'To delete');
      const result = removeTodo(list, list[0].id);
      expect(result).toHaveLength(0);
    });

    it('keeps other todos intact', () => {
      let list = addTodo([], 'Keep');
      list = addTodo(list, 'Delete');
      const result = removeTodo(list, list[1].id);
      expect(result).toHaveLength(1);
      expect(result[0].title).toBe('Keep');
    });

    it('throws if the todo does not exist', () => {
      expect(() => removeTodo([], 9999)).toThrow('Todo not found');
    });
  });

  // ── toggleTodo ───────────────────────────────────────────────────────────
  describe('toggleTodo', () => {
    it('marks a todo as completed', () => {
      const list = addTodo([], 'To do');
      const result = toggleTodo(list, list[0].id);
      expect(result[0].completed).toBe(true);
    });

    it('unchecks an already completed todo', () => {
      const list = addTodo([], 'To do');
      const id = list[0].id;
      let result = toggleTodo(list, id);
      result = toggleTodo(result, id);
      expect(result[0].completed).toBe(false);
    });

    it('throws if the todo does not exist', () => {
      expect(() => toggleTodo([], 9999)).toThrow('Todo not found');
    });
  });

  // ── filterTodos ──────────────────────────────────────────────────────────
  describe('filterTodos', () => {
    let list;

    beforeEach(() => {
      list = addTodo([], 'Active 1');
      list = addTodo(list, 'Active 2');
      list = addTodo(list, 'Completed');
      list = toggleTodo(list, list[2].id);
    });

    it("returns all todos with the 'all' filter", () => {
      expect(filterTodos(list, 'all')).toHaveLength(3);
    });

    it('returns only active todos', () => {
      const result = filterTodos(list, 'active');
      expect(result).toHaveLength(2);
      expect(result.every((t) => !t.completed)).toBe(true);
    });

    it('returns only completed todos', () => {
      const result = filterTodos(list, 'completed');
      expect(result).toHaveLength(1);
      expect(result[0].completed).toBe(true);
    });
  });

  // ── countTodos ───────────────────────────────────────────────────────────
  describe('countTodos', () => {
    it('counts todos correctly', () => {
      let todos = addTodo([], 'One');
      todos = addTodo(todos, 'Two');
      expect(countTodos(todos)).toBe(2);
    });

    it('returns zeros for an empty list', () => {
      expect(countTodos([])).toBe(0);
    });
  });
});
