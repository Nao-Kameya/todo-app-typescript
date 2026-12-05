import type { TaskType } from "../../types";
import { TaskCard } from "../TaskCard/TaskCard";
import { listStyle } from "./TaskList.styles";

type Props = {
  taskList: TaskType[];
  updateTask: (updatedTask: TaskType) => void;
};

export const TaskList = ({ taskList, updateTask }: Props) => {
  return (
    <div style={listStyle}>
      {taskList.map((task) => (
        <TaskCard key={task.id} task={task} updateTask={updateTask} />
      ))}
    </div>
  );
};
