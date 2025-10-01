from flask import Flask, jsonify, request
from flask_cors import CORS
import json, os

app = Flask(__name__)
CORS(app)

DATA_FILE = "tasks.json"

# Load tasks from file
def load_tasks():
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, "r") as f:
            try:
                return json.load(f)
            except json.JSONDecodeError:
                return []
    return []

# Save tasks to file
def save_tasks(tasks):
    with open(DATA_FILE, "w") as f:
        json.dump(tasks, f, indent=4)

# Utility: find task by id
def find_task(tasks, task_id):
    return next((task for task in tasks if task["id"] == task_id), None)

@app.route('/')
def home():
    return "Welcome to the Flask To-Do API!"

# Get all tasks
@app.route('/tasks', methods=['GET'])
def get_tasks():
    return jsonify(load_tasks())

@app.route('/tasks', methods=['POST'])
def add_task():
    tasks = load_tasks()
    data = request.get_json()
    if not data or "title" not in data:
        return jsonify({"error": "Title is required"}), 400

    new_task = {
        "id": tasks[-1]["id"] + 1 if tasks else 1,
        "title": data["title"],
        "done": False
    }
    tasks.append(new_task)
    save_tasks(tasks)
    return jsonify(new_task), 201


@app.route('/tasks/<int:task_id>', methods=['PUT'])
def toggle_task(task_id):
    tasks = load_tasks()
    task = find_task(tasks, task_id)
    if task:
        task["done"] = not task["done"]
        save_tasks(tasks)
        return jsonify(task)
    return jsonify({"error": "Task not found"}), 404


@app.route('/tasks/<int:task_id>', methods=['DELETE'])
def delete_task(task_id):
    tasks = load_tasks()
    task = find_task(tasks, task_id)
    if task:
        tasks.remove(task)
        save_tasks(tasks)
        return jsonify({"message": f"Task {task_id} deleted successfully"})
    return jsonify({"error": "Task not found"}), 404

if __name__ == '__main__':
    app.run(debug=True)
