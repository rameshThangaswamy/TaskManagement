
import React, { useState } from "react";
import { useSelector } from "react-redux";
import AddEditBoardModal from "./modals/AddEditBoardModal";
import "../styles/Board.css";

export default function Workspaces() {
  const boards = useSelector((state) => state.boards);
  const theme = useSelector((state) => state.theme);
  const [isBoardModalOpen, setIsBoardModalOpen] = useState(false);

  return (
    <div className={`app ${theme}`} style={{ minHeight: "100vh", padding: "48px 0" }}>
      <div style={{ maxWidth: 600, margin: "0 auto", padding: 24 }}>
        <h1 className="heading-XL" style={{ marginBottom: 32 }}>Workspaces</h1>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {boards.length === 0 && <div style={{ color: "#828fa3" }}>No boards yet. Create one to get started.</div>}
          {boards.map((board, idx) => (
            <div key={idx} className="board-list-item heading-L" style={{ background: "#f4f7fd", borderRadius: 8, padding: 20, display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 2px 8px rgba(54,78,126,0.07)", cursor: "pointer" }}>
              <span>{board.name}</span>
              <span style={{ color: "#635fc7", fontWeight: 700 }}>{board.columns.length} columns</span>
            </div>
          ))}
        </div>
        <button className="create-btn" style={{ marginTop: 32, width: "100%" }} onClick={() => setIsBoardModalOpen(true)}>
          + Create New Board
        </button>
        {isBoardModalOpen && <AddEditBoardModal type="add" setIsBoardModalOpen={setIsBoardModalOpen} />}
      </div>
    </div>
  );
}
