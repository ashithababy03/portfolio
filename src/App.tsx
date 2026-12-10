import "./index.css";
import Header from "./components/layouts/Header";
import Footer from "./components/layouts/Footer";
import Intro from "./components/Intro";

function App() {
  return (
    <>
      <div className="mx-auto flex min-h-dvh w-full max-w-[1440px] flex-col px-5 sm:px-8 lg:px-10">
        <Header />
        <main className="flex-1">
          <Intro />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
