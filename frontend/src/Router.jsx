import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import {Login} from "./pages/auth/Login";
import {Signup} from "./pages/auth/SignUp";
import Workspaces from "./components/Workspaces";
import WorkspaceLaunchScreen from "./components/WorkspaceLaunchScreen";
import WorkspaceDashboard from "./pages/workspaceDashboard/WorkspaceDashboard";
import BoardListing from "./pages/boardListing/BoardListing";
import Header from "./components/Header"; 
import Board from "./features/board/Board";
import EmptyBoard from "./components/EmptyBoard";
import { useSelector, useDispatch } from "react-redux";
import boardsSlice from "./redux/boardsSlice";

export default function AppRouter() {
  const dispatch = useDispatch();
  const boards = useSelector((state) => state.boards);
  const theme = useSelector((state) => state.theme);
  const activeBoard = boards.find((board) => board.isActive);
  if (!activeBoard && boards.length > 0) {
    dispatch(boardsSlice.actions.setBoardActive({ index: 0 }));
  }

  return (
    <Router>
      <div className={`app ${theme}`}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/workspace-dashboard" element={<WorkspaceDashboard />} />
          <Route path="/workspace" element={<WorkspaceLaunchScreen />} />
          <Route path="/boards" element={<BoardListing />} />
          <Route path="/board/detail" element={<Workspaces />} />
          <Route path="*" element={<Navigate to="/" />} />
          <Route
            path="/dashboard"
            element={
              boards.length > 0 ? (
                <>
                  <Header />
                  <Board />
                </>
              ) : (
                <EmptyBoard type="add" />
              )
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}