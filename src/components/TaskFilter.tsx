type Filter =
  | "all"
  | "active"
  | "completed";

type TaskFilterProps = {
  currentFilter: Filter;
  onFilterChange: (filter: Filter) => void;
};

function TaskFilter({
  currentFilter,
  onFilterChange,
}: TaskFilterProps) {
  return (
    <div>
      <button onClick={() => onFilterChange("all")}>
        All
      </button>

      <button onClick={() => onFilterChange("active")}>
        Active
      </button>

      <button onClick={() => onFilterChange("completed")}>
        Completed
      </button>
    </div>
  );
}

export default TaskFilter;