import { useState } from "react";
import Login from "./pages/login";
import DocumentFolder from "./pages/DocumentFolder";

function App() {
  const [logged, setLogged] = useState(false);

  return (
    <>
      {!logged ? (
        <Login onLogin={() => setLogged(true)} />
      ) : (
        <DocumentFolder onBack={() => setLogged(false)} />
      )}
    </>
  );
}

export default App;
