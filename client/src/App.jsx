import {Route, Routes} from "react-router-dom";
import {Leaderboard} from "./components/Leaderboard";
import {Dashboard} from "./components/Dashboard";
import {Layout} from "./components/Layout.jsx";

export default function App() {
  return (
   <Routes>
       <Route element={<Layout/>}>
            <Route index element={<Leaderboard/>} />
            <Route path="/dashboard" element={<Dashboard/>} />
        </Route>
   </Routes>
  );
}
