import { useState } from "react";
import { RegisterForm } from "../../components/RegisterForm/RegisterForm";
import { TaskList } from "../../components/TaskList/TaskList";
import type { TaskType } from "../../types";
import { homeStyle, mainStyle } from "./Home.styles";

export const Home = () => {
  const [taskList, setTaskList] = useState<TaskType[]>([
    { id: 1, title: "タイトル1", detail: "詳細1" },
    { id: 2, title: "タイトル2", detail: "詳細2" },
    { id: 3, title: "タイトル3", detail: "詳細3" },
  ]);

  // 新規登録の処理
  const addTask = (newTask: TaskType) => {
    setTaskList([...taskList, newTask]);
  };

  // 編集の処理
  const updateTask = (updatedTask: TaskType) => {
    setTaskList((tasks) =>
      tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)),
    );
  };

  // 削除の処理
  const deleteTask = (taskId: number) => {
    setTaskList((tasks) => tasks.filter((task) => task.id !== taskId));
  };

  return (
    <div style={homeStyle}>
      <main style={mainStyle}>
        <RegisterForm addTask={addTask} />
        <TaskList
          taskList={taskList}
          updateTask={updateTask}
          deleteTask={deleteTask}
        />
      </main>
    </div>
  );
};
