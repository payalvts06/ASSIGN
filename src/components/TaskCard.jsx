function TaskCard({ task }) {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition">
      <div className="flex items-center gap-2">
        <input type="checkbox" checked={task.completed} readOnly />
        <h3 className="font-semibold">{task.title}</h3>
      </div>

      <p
        className={`text-sm mt-1 ${
          task.completed ? "text-green-600" : "text-orange-600"
        }`}
      >
        {task.completed ? "Completed" : "Pending"}
      </p>
    </div>
  );
}

export default TaskCard;