import React from "react";
import { Bookmark } from "lucide-react";
import Card from "./components/Card";
import User from "./components/User";

const App = () => {
 const jobOpenings = [
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    company: "Meta",
    role: "Senior UI/UX Designer",
    datePosted: "5 days ago",
    post: "Design Team",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$85/hr",
    location: "Menlo Park, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    company: "Amazon",
    role: "Frontend Developer",
    datePosted: "2 weeks ago",
    post: "Web Experience",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$70/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    company: "Apple",
    role: "iOS Engineer",
    datePosted: "10 days ago",
    post: "Mobile Development",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$90/hr",
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    company: "Netflix",
    role: "Product Designer",
    datePosted: "1 week ago",
    post: "Creative Studio",
    tag1: "Contract",
    tag2: "Mid Level",
    pay: "$65/hr",
    location: "Los Angeles, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    company: "Google",
    role: "Backend Engineer",
    datePosted: "3 weeks ago",
    post: "Cloud Infrastructure",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$75/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    company: "Microsoft",
    role: "AI Research Engineer",
    datePosted: "2 days ago",
    post: "Azure AI Labs",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$100/hr",
    location: "Redmond, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    company: "NVIDIA",
    role: "Machine Learning Engineer",
    datePosted: "4 weeks ago",
    post: "Deep Learning Core",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$95/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    company: "Tesla",
    role: "Full Stack Developer",
    datePosted: "6 days ago",
    post: "Web Systems",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$80/hr",
    location: "Fremont, USA"
  },
  {
    brandLogo: "https://s3.amazonaws.com/freebiesupply/large/2x/adobe-logo-transparent.png",
    company: "Adobe",
    role: "Visual Designer",
    datePosted: "8 weeks ago",
    post: "Creative Cloud",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$55/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/openai.com",
    company: "OpenAI",
    role: "Frontend Engineer",
    datePosted: "3 days ago",
    post: "ChatGPT Team",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "San Francisco, USA"
  }
];
  // console.log(jobOpenings)
  return (
    <div className="parent">
    {jobOpenings.map((elem, index) => {
      return <div key={index}>
          <Card {...elem}/>
      </div>
    })}
    </div>
  );
};

export default App;
