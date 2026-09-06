import React, { useEffect, useState } from "react";

import Header from "./components/Header/Header";

import Footer from "./components/Footer/footer";
import HomePage from "./pages/HomePage/HomePage";
import AboutPage from "./pages/AboutPage/AboutPage";
import StoriesPage from "./pages/StoriesPage/StoriesPage";
import StoryDetailPage from "./pages/StoryDetailPage/StoryDetailPage";
import ServicesPage from "./pages/ServicesPage/ServicesPage";
import ContactPage from "./pages/ContactPage/ContactPage";

import "./App.css";


export default function App() {

  const [page, setPage] = useState("home");

  const [selectedStoryId, setSelectedStoryId] = useState(null);


  // ==================================================
  // SCROLL TO TOP WHENEVER PAGE CHANGES
  // ==================================================

  useEffect(() => {

    requestAnimationFrame(() => {

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });

    });

  }, [page]);


  // ==================================================
  // OPEN STORY DETAIL
  // ==================================================

  const openStory = (storyId) => {

    setSelectedStoryId(storyId);

    setPage("story-detail");

  };


  return (
    <div className="app">

      <div className="app__page-wrap">

        {/* ==================================================
            HEADER
        ================================================== */}

        <Header
          page={page}
          setPage={setPage}
        />


        {/* ==================================================
            HOME
        ================================================== */}

        {page === "home" && (

          <HomePage
            setPage={setPage}
            openStory={openStory}
          />

        )}


        {/* ==================================================
            ABOUT
        ================================================== */}

        {page === "about" && (

          <AboutPage
            setPage={setPage}
          />

        )}


        {/* ==================================================
            STORIES
        ================================================== */}

        {page === "stories" && (

          <StoriesPage
            setPage={setPage}
            openStory={openStory}
          />

        )}


        {/* ==================================================
            STORY DETAIL
        ================================================== */}

        {page === "story-detail" && (

          <StoryDetailPage
            storyId={selectedStoryId}
            setPage={setPage}
            openStory={openStory}
          />

        )}


        {/* ==================================================
            SERVICES
        ================================================== */}

        {page === "services" && (

          <ServicesPage
            setPage={setPage}
          />

        )}


        {/* ==================================================
            CONTACT
        ================================================== */}

        {page === "contact" && (

          <ContactPage
            setPage={setPage}
          />

        )}

      </div>


      {/* ==================================================
          FOOTER
      ================================================== */}

      <Footer />

    </div>
  );
}
