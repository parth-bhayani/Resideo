import React, { useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Exclusives from "./components/Exclusives/Exclusives";
import Stats from "./components/Stats/Stats";
import SearchSection from "./components/SearchSection/SearchSection";
import Neighborhoods from "./components/Neighborhoods/Neighborhoods";
import Footer from "./components/Footer/Footer";
import AboutUs from "./components/AboutUs/AboutUs";
import Listings from "./components/Listings/Listings";
import LoginModal from "./components/LoginModal/LoginModal";
import LoginPage from "./components/LoginPage/LoginPage";
import RegisterPage from "./components/RegisterPage/RegisterPage";
import ExclusivesPage from "./components/ExclusivesPage/ExclusivesPage";
import AgentsPage from "./components/AgentsPage/AgentsPage";
import BlogPage from "./components/BlogPage/BlogPage";
import ContactPage from "./components/ContactPage/ContactPage";
import Demo1 from "./components/Demo1/Demo1";
import Demo2 from "./components/Demo2/Demo2";
import Demo3 from "./components/Demo3/Demo3";
import Demo4 from "./components/Demo4/Demo4";
import Demo5 from "./components/Demo5/Demo5";
import Demo6 from "./components/Demo6/Demo6";
import Demo9 from "./components/Demo9/Demo9";
import Demo10 from "./components/Demo10/Demo10";
import Demo11 from "./components/Demo11/Demo11";
import Demo12 from "./components/Demo12/Demo12";
import Demo8 from "./components/Demo8/Demo8";
import Admin from "./components/Admin/Admin";
import ProfilePage from "./components/ProfilePage/ProfilePage";





function App() {
  const [activePage, setActivePage] = useState(
    window.location.pathname === "/admin" ? "admin" : "home"
  );
  const [agentId, setAgentId] = useState(null);
  const [open, setOpen] = useState(false);

  const handlePageChange = (page, id = null) => {
    setActivePage(page);
    setAgentId(id);
    window.history.pushState(null, "", page === "admin" ? "/admin" : "/");
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    if (activePage === "admin") {
      return <Admin setPage={handlePageChange} />;
    }

    if (activePage === "profile") {
      return <ProfilePage setPage={handlePageChange} />;
    }

    if (activePage === "demo9") {
      return <Demo9 setPage={handlePageChange} />;
    }

    if (activePage === "demo8") {
      return <Demo8 setPage={handlePageChange} />;
    }

    if (activePage === "demo10") {
      return <Demo10 setPage={handlePageChange} />;
    }

    if (activePage === "demo11") {
      return <Demo11 setPage={handlePageChange} />;
    }

    if (activePage === "demo12") {
      return <Demo12 setPage={handlePageChange} />;
    }

    if (activePage === "demo6") {
      return <Demo6 setPage={handlePageChange} />;
    }

    if (activePage === "demo5") {
      return <Demo5 setPage={handlePageChange} />;
    }


    if (activePage === "demo4") {
      return <Demo4 setPage={handlePageChange} />;
    }

    if (activePage === "demo3") {
      return <Demo3 setPage={handlePageChange} />;
    }

    if (activePage === "about") {
      return <AboutUs setPage={handlePageChange} />;
    }

    if (activePage === "listings") {
      return <Listings />;
    }

    if (activePage === "login") {
      return <LoginPage setPage={handlePageChange} />;
    }

    if (activePage === "register") {
      return <RegisterPage setPage={handlePageChange} />;
    }

    if (activePage === "exclusives") {
      return <ExclusivesPage />;
    }

    if (activePage === "agents") {
      return <AgentsPage defaultAgentId={agentId} />;
    }

    if (activePage === "blog") {
      return <BlogPage />;
    }

    if (activePage === "contact") {
      return <ContactPage />;
    }

    if (activePage === "demo1") {
      return <Demo1 />;
    }

    if (activePage === "demo2") {
      return <Demo2 />;
    }

    return (
      <>
        <Hero setPage={handlePageChange} />
        <Exclusives />
        <Stats />
        <SearchSection />
        <Neighborhoods />
      </>
    );
  };

  return (
    <>
      {activePage !== "admin" && (
        <Navbar setPage={handlePageChange} activePage={activePage} OpenLogin={() => setOpen(true)} />
      )}
      {renderPage()}
      {activePage !== "admin" && <Footer setPage={handlePageChange} />}

      <button onClick={() => setOpen(true)}>Open Login</button>

      <LoginModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );

}



export default App;
