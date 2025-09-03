import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Home from "./components/Home"
import AddTransaction from "./components/AddTransaction";
import TransactionList from "./components/TransactionList";
import MonthlySummary from "./components/MonthlySummary";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-transaction" element={<AddTransaction />} />
        <Route path="/transactions" element={<TransactionList />} />
        <Route path="/summary" element={<TransactionList />} />
        <Route path="/monthly-summary" element={<MonthlySummary />} />
      </Routes>
    </Router>
  )
}
export default App;