import "./App.css";
import StudentList from "./components/StudentList";
import StudentVoting from "./components/StudentVoting";

function App() {
  return (
    <div className="app">
      <StudentList />
      <StudentVoting />
    </div>
  );
}

export default App;
