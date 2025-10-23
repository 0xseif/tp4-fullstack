import React, { useState, createContext, useContext } from 'react';
import Time from './Components/Time';
import UserList from './Components/UserList';
const ThemeContext = createContext();
function ThemeProvider({ children }) {
const [theme, setTheme] = useState('light');
const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
return ( <ThemeContext.Provider value={{ theme, toggleTheme }}> {children}
</ThemeContext.Provider> ); }
function ThemeToggle() {
const { theme, toggleTheme } = useContext(ThemeContext);
return (

<div>

<h1><UserList/> </h1>

<p>Thème actuel : {theme}</p>

<button onClick={toggleTheme}>Change theme</button>
</div> ); }
function App() {
return (

<ThemeProvider>
<Time/>
<ThemeToggle />
</ThemeProvider>
); }
export default App;