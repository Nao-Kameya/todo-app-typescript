import { useState } from "react";
import {
  actions,
  formCard,
  input,
  primaryBtn,
  textarea,
} from "./RegisterForm.styles";
import type { TaskType } from "../../types";

type Props = {
  addTask: (task: TaskType) => void;
  taskList: TaskType[];
};

export const RegisterForm = ({ addTask, taskList }: Props) => {
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");

  const onSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();

    const generateNewId = () => {
      if (taskList.length === 0) return 1;
      const maxId = Math.max(...taskList.map((task) => task.id));
      return maxId + 1;
    };
    // TODO：ここに追加ボタン押下時の処理を書く
    const newTask = {};

    return (
      <form style={formCard} onSubmit={onSubmitForm}>
        <input
          style={input}
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br />
        <textarea
          style={textarea}
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
          rows={7}
        ></textarea>
        <div style={actions}>
          <button style={primaryBtn(true)} type="submit">
            追加
          </button>
        </div>
      </form>
    );
  };
};
