import React from 'react'

function UserProvider() {
const [user, setUser] = useState({ name: 'Alice', connected: true });
const toggleConnection = () => { setUser(prev => ({ ...prev, connected: !prev.connected }));
};
return (
<UserContext.Provider value={{ user, toggleConnection }}> {children}
</UserContext.Provider>
); }

export default UserProvider