import React, { useState } from "react";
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

  const openStory = (storyId) => {
    setSelectedStoryId(storyId);
    setPage("story-detail");
    window.scrollTo(0, 0);
  };

  return (
    <div className="app">
      <div className="app__page-wrap">
        <Header page={page} setPage={setPage} />
        {page === "home" && <HomePage setPage={setPage} />}
        {page === "about" && <AboutPage />}
        {page === "stories" && (
          <StoriesPage setPage={setPage} openStory={openStory} />
        )}
        {page === "story-detail" && (
          <StoryDetailPage
            storyId={selectedStoryId}
            setPage={setPage}
            openStory={openStory}
          />
        )}
        {page === "services" && <ServicesPage setPage={setPage} />}
        {page === "contact" && <ContactPage />}
      </div>
      <Footer />
    </div>
  );
}
