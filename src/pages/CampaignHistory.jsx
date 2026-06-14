import {
 useEffect,
 useState
} from "react";

import Layout
from "../components/Layout";

import API
from "../services/api";

export default function CampaignHistory() {

 const [campaigns,
 setCampaigns] =
 useState([]);

 useEffect(() => {

  loadHistory();

 }, []);

 const loadHistory =
 async () => {

  const response =
  await API.get(
   "/history"
  );

  setCampaigns(
   response.data
  );

 };

 return (

  <Layout>

   <h1
    className="
    text-4xl
    font-bold
    mb-8"
   >
    Campaign History
   </h1>

   <div
    className="
    bg-white
    rounded-xl
    shadow"
   >

    {campaigns.map(
     campaign => (

      <div
       key={
        campaign._id
       }

       className="
       p-5
       border-b"
      >

       <h3
        className="
        font-bold"
       >
        {
         campaign.name
        }
       </h3>

       <p>
        {
         campaign.channel
        }
       </p>

       <p>
        Audience:
        {
         campaign.audienceSize
        }
       </p>

      </div>

     )
    )}

   </div>

  </Layout>

 );

}