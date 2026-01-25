import { useState } from "react";
import jobsData from "./data/jobs";
import Filters from "./components/Filters";
import JobCard from "./components/JobCard";
import JobListingApp from "./components/JobListingUI";

const  App = () => {
  return(
    <JobListingApp/>
  )
}

export default App;
