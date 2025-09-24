import React, { Suspense } from "react";
import Navbar from "./component/Navbar";
import Container from "./component/Container";
import Footer from "./component/Footer";
import IssuesManegment from "./component/IssuesManegment";

const fetchIssues = async () => {
  const result = await fetch("/assignment.json");
  return result.json();
};

const App = () => {
  const fetchPromise = fetchIssues();
  return (
    <div>
      <Navbar />
      <Suspense fallback="loading">
        <IssuesManegment fetchPromise={fetchPromise} />
      </Suspense>

      <Footer />
    </div>
  );
};

export default App;
