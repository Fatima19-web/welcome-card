

import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";function App() {
  const isLoggedIn = true;

  return (
    <div className="container">
      <div className={`message ${isLoggedIn ? "success" : "error"}`}>
        <div className="icon">
          {isLoggedIn ? <FaCheckCircle /> : <FaTimesCircle />}
        </div>

        {isLoggedIn ? "Welcome back!" : "Please log in"}
      </div>
    </div>
  );
}

export default App;

