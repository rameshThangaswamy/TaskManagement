import React, { useState, useEffect } from "react"; 
import "../../styles/BoardListing.css"; // Assuming you have a CSS file for styling
import { useNavigate, useLocation } from "react-router-dom";
import AddEditBoardModal from "../../components/modals/AddEditBoardModal";
import workspaceApi from '../../apis/workspaceApi';
export default function BoardListing() {
  const location = useLocation();
    
  const { wId, wName } = location.state || {}; // Use optional chaining to prevent errors if state is null

  const [boards, setBoards] = useState([]);
  useEffect(() => {
      async function fetchData() {
          let data = await workspaceApi.getBoardsByWorkspaceId(wId); 
          console.log("effect data boards : ",data);
          setBoards(data.data)
      }
      fetchData()
  },[]);
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [newBoardName, setNewBoardName] = useState("");

  const handleCreateBoard = () => {
    setShowModal(true);
  };

  const handleModalSubmit = () => {
    if (newBoardName.trim()) {
      const newBoard = {
        id: Date.now().toString(),
        name: newBoardName.trim(),
        members: 0,
      };
      setBoards((prev) => [...prev, newBoard]);
      setNewBoardName("");
      setShowModal(false);
    }
  };

  const handleOpenBoard = (id) => {
   navigate(`/dashboard`);
  };

  return (
    <div className="board-listing-container">
      <header className="board-header">
        <h2>Workspace: {wName}</h2>
        <button className="create-board-btn" onClick={handleCreateBoard}>
          ➕ Create New Board
        </button>
      </header>

      <div className="board-grid">
        {boards.map((board) => (
          <div
            key={board.id}
            className="board-card"
            onClick={() => handleOpenBoard(board.id)}
          >
            <div className="board-name">{board.name}</div>
            <div className="board-meta">
              👥 {board.members} Member{board.members !== 1 ? "s" : ""}
            </div>
          </div>
        ))}

        <div className="board-card create-card" onClick={handleCreateBoard}>
          <div className="board-name">➕ Create Board</div>
          <div className="board-meta">Start from a blank layout</div>
        </div>
      </div>

      {showModal && (
            <AddEditBoardModal type="add" setIsBoardModalOpen={setShowModal} />
      )}
    </div>
  );
}
