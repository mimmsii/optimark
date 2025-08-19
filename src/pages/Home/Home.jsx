import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Main from "../../components/Main";

const Home = () => {
    console.log("Home renderas");
    
  return (
    <div className="bg-gray-900 text-gray-200 min-h-screen">
      <Header />
      <Main />
      <Footer />
    </div>
  );
};

export default Home;
