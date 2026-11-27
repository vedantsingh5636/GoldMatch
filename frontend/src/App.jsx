import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DemoUserProvider } from './context/DemoUserContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import TechStack from './pages/TechStack';
import About from './pages/About';
import Discover from './pages/Discover';
import Matches from './pages/Matches';
import Messages from './pages/Messages';
import Profile from './pages/Profile';

const App = () => {
  return (
    <DemoUserProvider>
      <Router>
        <div className="app-layout">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/tech-stack" element={<TechStack />} />
              <Route path="/about" element={<About />} />
              <Route path="/discover" element={<Discover />} />
              <Route path="/matches" element={<Matches />} />
              <Route path="/messages" element={<Messages />} />
              <Route path="/chat/:matchId" element={<Messages />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </DemoUserProvider>
  );
};

export default App;
