import React from 'react'

function NotificationCounter() {
const [count, setCount] = useState(0);
return (
<div style={{ marginTop: 20 }}>
<p>Notifications lues : {count}</p>
<button onClick={() => setCount(count + 1)}>
Mark a notification as read</button>
<button onClick={() => setCount(0)} style={{ marginLeft: 10 }}> Reset  </button>
</div> ); }

export default NotificationCounter