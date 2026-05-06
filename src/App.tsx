import { UserTable } from './components/userTable/UserTable';
import './styles/global.css';


function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div>
            <h1 className="title">Users Dashboard</h1>
            <p className="subtitle">Manage and explore all system users</p>
          </div>
        </div>
      </header>
      <main className="main">
        <UserTable />
      </main>
    </div>
  );
}

export default App;