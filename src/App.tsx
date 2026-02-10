import "./App.css";
import { Home } from "./pages/home";
import { ResumeProvider } from "@/context/ResumeProvider";

function App() {
  return (
    <ResumeProvider>
      <Home />
    </ResumeProvider>
  );
}

export default App;
