
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Allsongs from "./components/Allsongs";
import MusicPlayer from "./components/MusicPlayer";
import Queue from "./components/Queue";
import FrontendLayout from "./layouts/FrontendLayout";

export default function Home() {
  return (
    <FrontendLayout>
    <div className="min-h-screen">

   <Allsongs></Allsongs>
    
     
    </div>
    </FrontendLayout> 
  );
}
