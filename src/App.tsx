import "./App.css";
import { ApplyFlow } from "./components/ApplyFlow";
import { HomePage } from "./components/HomePage";
import { readJobIdFromLocation } from "./utils/jobId";

export default function App() {
  const jobId = readJobIdFromLocation();

  if (!jobId) {
    return <HomePage />;
  }

  return <ApplyFlow jobId={jobId} />;
}
