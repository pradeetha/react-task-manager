import Button from "../../../shared/components/Button";

type Props = {
  currentFilter: "all" | "active" | "completed";
  onFilterChange: (filter: "all" | "active" | "completed") => void;
};

function TaskFilter({ currentFilter, onFilterChange }: Props) {
  return (
    <div>
      <Button 
        onClick={() => onFilterChange("all")}
        style={{
          fontWeight: currentFilter === "all" ? "bold" : "normal",
        }}
      >
        All
      </Button>

      <Button
        onClick={() => onFilterChange("active")}
        style={{
          fontWeight: currentFilter === "active" ? "bold" : "normal",
        }}
      >
        Active
      </Button>

      <Button
        onClick={() => onFilterChange("completed")}
        style={{
          fontWeight: currentFilter === "completed" ? "bold" : "normal",
        }}
      >
        Completed
      </Button>
    </div>
  );
}

export default TaskFilter;