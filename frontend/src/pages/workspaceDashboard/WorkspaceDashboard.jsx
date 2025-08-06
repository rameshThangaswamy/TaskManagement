import React, { useEffect, useState } from 'react';
import '../../styles/WorkspaceDashboard.css';
import { useNavigate } from 'react-router-dom';
import workspaceApi from '../../apis/workspaceApi';

export default function WorkspaceDashboard() {
    const [workspaces, setWorkspaces] = useState([]);
    useEffect(() => {
        async function fetchData() {
            let data = await workspaceApi.getWorkSpaces(); 
            console.log("effect data : ",data);
            setWorkspaces(data.data)
        }
       fetchData()
    },[]);
    const navigate = useNavigate();
    const [showModal, setShowModal] = useState(false);
    const [newWorkspaceName, setNewWorkspaceName] = useState('');
    const [loading, setLoading ] = useState(false);
    const [error, setError ] = useState(false);

    const handleCreateWorkspace = () => {
        setShowModal(true);
    };

    const handleModalSubmit = async() => {
        try {
            if (newWorkspaceName.trim() !== '') {
                const newWorkspace = {
                    id: Date.now().toString(),
                    name: newWorkspaceName.trim(),
                    boardCount: 0,
                };
                // navigate(`/boards`);
                const name = newWorkspace.name;
                console.log("NAME : ",name);
                const data = await workspaceApi.addWorkSpace({ name });
                // const createdWorkspace = await workspaceApi.createWorkspace(newWorkspace);
                setWorkspaces((prev) => [...prev, newWorkspace]);
                setNewWorkspaceName('');
                setShowModal(false);
                console.log("DATA : ",data);
                // authContextLogin(data.token, data.user); // Update global auth state
                // navigate('/tasks'); // Redirect to tasks page or dashboard
                // navigate("/workspace-dashboard");
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    const handleOpenWorkspace = (ws) => {
        navigate(`/boards`, { 
            state: {
                wId: ws._id,
                wName: ws.name
            } });
    };

    return (
        <div className="workspace-dashboard">
            <header className="dashboard-header">
                <h1>Workspaces</h1>
                <button className="create-btn" onClick={handleCreateWorkspace}>
                    ➕ Create New Workspace
                </button>
            </header>

            <div className="workspace-grid">
                {workspaces.map((ws) => (
                    <div
                        key={ws._id}
                        className="workspace-card"
                        onClick={() => handleOpenWorkspace(ws)}
                    >
                        <div className="workspace-icon">📁</div>
                        <div className="workspace-info">
                            <h3>{ws.name}</h3>
                            <p>
                                {ws.boardCount} Board{ws.boardCount !== 1 ? 's' : ''}
                            </p>
                        </div>
                    </div>
                ))}

                <div className="workspace-card create-card" onClick={handleCreateWorkspace}>
                    <div className="workspace-icon">➕</div>
                    <div className="workspace-info">
                        <h3>Create Workspace</h3>
                        <p>Start from scratch</p>
                    </div>
                </div>
            </div>

            {showModal && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h2>Create New Workspace</h2>
                        <input
                            type="text"
                            placeholder="Workspace name"
                            value={newWorkspaceName}
                            onChange={(e) => setNewWorkspaceName(e.target.value)}
                        />
                        <select name="" id=""></select>
                        <div className="modal-buttons">
                            <button onClick={handleModalSubmit}>Create</button>
                            <button onClick={() => setShowModal(false)}>Cancel</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
