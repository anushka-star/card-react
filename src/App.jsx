import React from 'react'
import Card from './Card'
const jobOpenings = [
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Engineer",
    tag: "Full-time",
    tag2: "Junior Level",
    pay: 30,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg",
    companyName: "Facebook",
    datePosted: "2 days ago",
    post: "Mobile App Developer",
    tag: "Full-time",
    tag2: "Senior Level",
    pay: 55,
    location: "Gurgaon, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    companyName: "Amazon",
    datePosted: "1 week ago",
    post: "Backend Developer",
    tag: "Full-time",
    tag2: "Mid Level",
    pay: 40,
    location: "Bengaluru, India"
  },
 {
  brandLogo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Pinterest-logo.png",
  companyName: "Pinterest",
  datePosted: "3 days ago",
  post: "Frontend Designer",
  tag: "Full-time",
  tag2: "Junior Level",
  pay: 36,
  location: "Remote, India"
},
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/7/75/Netflix_icon.svg",
    companyName: "Netflix",
    datePosted: "2 weeks ago",
    post: "Product Designer",
    tag: "Full-time",
    tag2: "Mid Level",
    pay: 50,
    location: "Remote, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    companyName: "Microsoft",
    datePosted: "3 days ago",
    post: "Cloud Engineer",
    tag: "Full-time",
    tag2: "Junior Level",
    pay: 35,
    location: "Noida, India"
  },
  {
  
brandLogo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
    companyName: "Spotify",
    datePosted: "2 days ago",
    post: "Mobile App Developer",
    tag: "Full-time",
    tag2: "Senior Level",
    pay: 55,
    location: "Gurgaon, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg",
    companyName: "Oracle",
    datePosted: "6 days ago",
    post: "Database Engineer",
    tag: "Full-time",
    tag2: "Senior Level",
    pay: 45,
    location: "Pune, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
    companyName: "IBM",
    datePosted: "10 weeks ago",
    post: "Data Scientist",
    tag: "Full-time",
    tag2: "Senior Level",
    pay: 48,
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg",
    companyName: "Salesforce",
    datePosted: "1 week ago",
    post: "Platform Engineer",
    tag: "Full-time",
    tag2: "Mid Level",
    pay: 42,
    location: "Hyderabad, India"
  }
];

const App = () => {
  return (
    <div className='parent'>
      {jobOpenings.map((elem)=>{ 
<div key={idx}>
        return <Card company={elem.companyName} post={elem.post} tag1={elem.tag} tag2={elem.tag2} pay={elem.pay} brandLogo={elem.brandLogo} location={elem.location} date={elem.datePosted}/>
     </div>
      })}
     
    </div>
  )
}

export default App