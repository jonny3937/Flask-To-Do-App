from flask import Flask, jsonify, request

app = Flask(__name__)

# Fake database (list of tasks)
tasks = [
    {"id": 1, "title": "Learn Flask", "done": False},
    {"id": 2, "title": "Build a small project", "done": False}
]

# Home route
@app.route('/')
def home():
    return "Welcome to the Flask To-Do App!"

# Get all tasks
@app.route('/tasks', methods=['GET'])
def get_tasks():
    return jsonify(tasks)

# Add a new task
@app.route('/tasks', methods=['POST'])
def add_task():
    new_task = request.json
    new_task["id"] = len(tasks) + 1
    new_task["done"] = False
    tasks.append(new_task)
    return jsonify(new_task), 201

# Mark a task as done
@app.route('/tasks/<int:task_id>', methods=['PUT'])
def mark_done(task_id):
    for task in tasks:
        if task["id"] == task_id:
            task["done"] = True
            return jsonify(task)
    return jsonify({"error": "Task not found"}), 404

if __name__ == '__main__':
    app.run(debug=True)
