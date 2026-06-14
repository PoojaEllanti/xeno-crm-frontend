import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import API from "../services/api";

import {
 BarChart,
 Bar,
 XAxis,
 YAxis,
 Tooltip,
 ResponsiveContainer
} from "recharts";

export default function Analytics() {

 const [stats, setStats] =
 useState({});

 useEffect(() => {

  fetchStats();

 }, []);

 const fetchStats =
 async () => {

  const response =
   await API.get(
    "/analytics"
   );

  setStats(
   response.data
  );
 };

 const chartData = [

  {
   name: "Delivered",
   value:
   stats.delivered || 0
  },

  {
   name: "Opened",
   value:
   stats.opened || 0
  },

  {
   name: "Clicked",
   value:
   stats.clicked || 0
  },

  {
   name: "Failed",
   value:
   stats.failed || 0
  }

 ];

 return (

  <Layout>

   <h1
    className="
    text-4xl
    font-bold
    mb-8"
   >
    Campaign Analytics
   </h1>

   <div
    className="
    grid
    grid-cols-5
    gap-4
    mb-10"
   >

    <StatCard
      title="Total"
      value={stats.total}
    />

    <StatCard
      title="Delivered"
      value={stats.delivered}
    />

    <StatCard
      title="Opened"
      value={stats.opened}
    />

    <StatCard
      title="Clicked"
      value={stats.clicked}
    />

    <StatCard
      title="Failed"
      value={stats.failed}
    />

   </div>

   <div
    className="
    bg-white
    rounded-xl
    shadow
    p-6"
   >

    <h2
     className="
     text-xl
     font-bold
     mb-4"
    >
     Campaign Performance
    </h2>

    <ResponsiveContainer
      width="100%"
      height={300}
    >

     <BarChart
      data={chartData}
     >

      <XAxis
       dataKey="name"
      />

      <YAxis />

      <Tooltip />

      <Bar
       dataKey="value"
      />

     </BarChart>

    </ResponsiveContainer>

   </div>

  </Layout>
 );
}

function StatCard({
 title,
 value
}) {

 return (

  <div
   className="
   bg-white
   rounded-xl
   shadow
   p-6"
  >

   <h2>
    {title}
   </h2>

   <p
    className="
    text-4xl
    font-bold"
   >
    {value || 0}
   </p>

  </div>

 );
}