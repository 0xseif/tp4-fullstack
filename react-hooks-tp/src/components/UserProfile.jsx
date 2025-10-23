import React from 'react'

function UserProfile() {
    const { user, toggleConnection } = useContext(UserContext);
    return (
    <div style={{ marginBottom: 20 }}>
    <h2>Profil utilisateur</h2>
    <p>Nom : {user.name}</p>
    <p>Status : {user.connected ? 'Connected' : 'Disconnected'}</p>
    <button onClick={toggleConnection}> {user.connected ? 'Disconnect' : 'Connect'}
    </button> </div> ); 
}


export default UserProfile;