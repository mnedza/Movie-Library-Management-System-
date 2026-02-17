import Footer from "./layouts/components/Footer";
import Header from "./layouts/components/Header";
import DashboardPage from "./pages/dashboard/DashboardPage";

const App = () => {
  return (
    <>
      <Header />
      <DashboardPage></DashboardPage>
      <Footer />
    </>
  );
};

export default App;
