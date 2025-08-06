import React from 'react';
import '../styles/WorkspaceLaunchScreen.css';

export default function WorkspaceLaunchScreen({ workspaceName = 'My Workspace', onCreateBoard }) {
    return (
        <div className="workspace-container">
            {/* Header */}
            <header className="workspace-header">
                <div className="logo">KanbanPro</div>
                <div className="workspace-user">
                    <span className="workspace-name">{workspaceName}</span>
                    <div className="user-avatar">👤</div>
                </div>
            </header>

            {/* Launch Body */}
            <main className="workspace-main">
                <h2 className="main-title">👋 Welcome to your Workspace!</h2>
                <p className="workspace-title">“{workspaceName}”</p>
                <p className="workspace-description">
                    You haven’t created any boards yet. Boards help you organize your tasks.
                    Get started by creating your first board.
                </p>

                <div className="action-buttons">
                    <button className="primary-button" onClick={onCreateBoard}>
                        ➕ Create Your First Board
                    </button>
                      <button className="secondary-button">👥 Invite Team Members</button>
                    </div>

                <div className="or-action">
                    <button className="link-button" onClick={onCreateBoard}>➕ Create Blank Board</button>
                </div>

              
            </main>
        </div>
    );
}
