import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Simulator from "./components/Simulator";
import Explanation from "./components/Explanation";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <main className="container">

        <Sidebar />

        <div className="left">

          <Simulator />

          <Explanation />

        </div>

      </main>

      <Footer />
    </>
  );
}

export default App;