import Header from "./components/Header";
import Footer from "./components/Footer";
import GoogleTranslate from "./components/GoogleTranslate";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      <GoogleTranslate />
      <Header />

      <main className="flex-1 p-8 text-center">
        <h2 className="text-3xl font-semibold mb-4">Welcome to My Website</h2>
        <p className="text-gray-700 max-w-xl mx-auto">
          This is a personal project built using React. You can explore
          examples, demos, and tutorials about front-end development, design,
          and web technologies here.
        </p>
      </main>

      <Footer />
    </div>
  );
}
