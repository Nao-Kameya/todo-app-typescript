import { useState } from "react";
import type { TaskType } from "../../types";
import * as S from "./TaskCard.styles";

type Props = {
  task: TaskType;
  updateTask: (updatedTask: TaskType) => void;
  deleteTask: (taskId: number) => void;
};

export const TaskCard = ({ task, updateTask, deleteTask }: Props) => {
  const { title, detail } = task;
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(title);
  const [editedDetail, setEditedDetail] = useState(detail);

  // 編集ボタン押下時の処理
  const onClickEditButton = () => {
    setEditedTitle(title);
    setEditedDetail(detail);
    setIsEditing(true);
  };

  // キャンセルボタン押下時の処理
  const onClickCancelButton = () => {
    setEditedTitle(title);
    setEditedDetail(detail);
    setIsEditing(false);
  };

  // 編集確定時の処理
  const onSubmitEditForm = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO：ここに編集確定時の処理を書く
    updateTask({ id: task.id, title: editedTitle, detail: editedDetail });
    setIsEditing(false);
  };

  // 削除ボタン押下時の処理
  const onClickDeleteButton = () => {
    // TODO：ここに削除ボタン押下時の処理を書く
    deleteTask(task.id);
  };

  return isEditing ? (
    <form style={S.card} onSubmit={onSubmitEditForm}>
      <input
        style={S.editInput}
        value={editedTitle}
        onChange={(e) => setEditedTitle(e.target.value)}
      />
      <br />
      <textarea
        style={S.editTextarea}
        value={editedDetail}
        onChange={(e) => setEditedDetail(e.target.value)}
        rows={7}
      />
      <br />
      <div style={S.editActions}>
        <button style={S.primaryBtn(true)} type="submit">
          {"更新"}
        </button>
        <button style={S.pillBtn} onClick={onClickCancelButton} type="button">
          {"キャンセル"}
        </button>
      </div>
    </form>
  ) : (
    <div style={S.card}>
      <h3 style={S.title}>{title}</h3>
      <p style={S.detail}>{detail}</p>
      <div style={S.viewActions}>
        <button style={S.pillBtn} onClick={onClickEditButton}>
          {"編集"}
        </button>
        <button style={S.dangerBtn} onClick={onClickDeleteButton}>
          {"削除"}
        </button>
      </div>
    </div>
  );
};
