import { useState, useEffect } from "react";
import { FaTerminal } from "react-icons/fa";
import { NavLink, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About"; // About page
import FileExplorer from "./pages/FileExplorer";
import ProjectCard from "./components/ProjectCard";
import Projects from "./pages/Projects";
import BlogPage from "./pages/BlogPage";
import MediumBlogs from "./pages/MediumBlogs";
import ReadingList from "./pages/ReadingList";
import HangingPhotos from "./pages/HangingPhotos";

function App() {
  const [time, setTime] = useState(new Date());
  const [weather, setWeather] = useState({ city: "Kathmandu", temp: "--" });

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch weather data
  useEffect(() => {
    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
    const CITY = "KATHMANDU";

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=${API_KEY}&units=metric`,
    )
      .then((res) => res.json())
      .then((data) => {
        setWeather({
          city: data.name,
          temp: `${Math.round(data.main.temp)} °C`,
        });
      })
      .catch(() => setWeather({ city: CITY, temp: "N/A" }));
  }, []);

  const navItems = [
    { name: "म", to: "/" },
    { name: "मलाई", to: "/about" },
    { name: "आर्ट", to: "/projects" },
    { name: "आट", to: "/skills" },
    { name: "मनभाव", to: "/blogs" },
    { name: "अनुभव", to: "/experiences" },
    { name: "जीवनको रंग", to: "/life" },
  ];

  return (
    <div className="flex flex-col bg-gray-800 items-center h-screen overflow-hidden">
      {/* Top Logo */}
      <div className="w-9/12 flex items-center justify-between px-6 py-4">
        <span>
          <span className="text-[#ff5f56] text-[50px]">·</span>
          <span className="text-[#ffbd2e] text-[50px]">·</span>
          <span className="text-[#27c93f] text-[50px]">·</span>
        </span>
        <h1 className="text-[20px] text-white">म र मलाई</h1>
        <div></div>
      </div>

      {/* NAVBAR */}
      <div className="flex justify-between items-center w-9/12 px-[4px] text-[20px] border-2 sticky top-0">
        <div className="flex gap-[20px] items-center justify-center">
          <div className="pl-[20px]">
            <FaTerminal className="text-white text-2xl" />
          </div>
          <div className="text-white font-bold">sabinonweb</div>
        </div>

        <div className="flex justify-end px-[16px] flex-wrap">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.to}
              className={({ isActive }) =>
                `px-[20px] py-[12px] text-sm font-mono transition-colors duration-200 border-t-2  ${
                  isActive
                    ? "border-[#8c6d31] text-[#8c6d31] bg-gray-900"
                    : "border-transparent text-gray-500 hover:text-gray-300 hover:bg-gray-900"
                }`
              }
            >
              {`_${item.name}`}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="w-9/12 overflow-y-auto flex-1 py-[20px]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/blogs" element={<BlogPage />} />
          <Route path="/experiences" element={<HangingPhotos />} />
          <Route path="/life" element={<ReadingList />} />
          {/* Add other routes here */}
        </Routes>
      </div>

      {/* Footer */}
      <footer className="flex justify-between w-9/12 mt-6 text-gray-300">
        <div>{`${weather.city} | ${weather.temp}`}</div>
        <div>{time.toLocaleTimeString()}</div>
      </footer>
    </div>
  );
}

export default App;
