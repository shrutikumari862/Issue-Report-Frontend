import { AdminLogin } from './pages/AdminLogin';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { SignUp } from './pages/SignUp';

import { BrowserRouter as Router, Routes,Route } from 'react-router-dom';
import { WorkerLogin } from './pages/WorkerLogin';
import { StudentDashboard } from './pages/StudentDashboard';
import { MyReports } from './pages/Studentpages/MyReports';
import { ReportIssue } from './pages/Studentpages/ReportIssue';
import { ReportSubmitted } from './pages/Studentpages/ReportSubmitted';
import { CheckStatus } from './pages/Studentpages/CheckStatus';
import AdminDashboard from './pages/AdminPages/AdminDashboard';
import ViewReport from './pages/AdminPages/ViewReport';
import Resolved from './pages/AdminPages/Resolved';
function App() {
  
  return (
    <>
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/adminLogin" element={<AdminLogin />} />
          <Route path="/workerLogin" element={<WorkerLogin />} />
          <Route path="/studentDashboard" element={<StudentDashboard />} />
          <Route path="/MyReports" element={<MyReports />} />
          <Route path="/MyReports/reportIssue" element={<ReportIssue />} />
          <Route path="/reportSubmitted" element={<ReportSubmitted />} />
          <Route path="/checkStatus" element={<CheckStatus />} />
          <Route path="/adminDashboard" element={<AdminDashboard />} />
          <Route path="/viewReport" element={<ViewReport />} />
          <Route path="/resolved" element={<Resolved />} />
        </Routes>
      </div>
    </>
  )
}

export default App
