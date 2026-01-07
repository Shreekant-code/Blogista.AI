import { Header } from "./Components/Header";
import { Herosection } from "./Components/Herosection";
import { Footer } from "./Components/Footer";
import BlogsPage from "./Components/Blogsshow";


export default function HomePage() {
  return (
    <div>
       <Header />
      <Herosection />
    <BlogsPage />
        <Footer />
    </div>
  );
} 