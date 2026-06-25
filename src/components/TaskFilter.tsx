type Props = {
  currentFilter: "all" | "active" | "completed";
  onFilterChange: (filter: "all" | "active" | "completed") => void;
};

function TaskFilter({ currentFilter, onFilterChange }: Props) {
  return (
    <div>
      <button
        onClick={() => onFilterChange("all")}
        style={{
          fontWeight: currentFilter === "all" ? "bold" : "normal",
        }}
      >
        All
      </button>

      <button
        onClick={() => onFilterChange("active")}
        style={{
          fontWeight: currentFilter === "active" ? "bold" : "normal",
        }}
      >
        Active
      </button>

      <button
        onClick={() => onFilterChange("completed")}
        style={{
          fontWeight: currentFilter === "completed" ? "bold" : "normal",
        }}
      >
        Completed
      </button>
    </div>
  );
}

export default TaskFilter;