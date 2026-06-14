import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import API from "../services/api";

export default function Dashboard() {

  const [stats, setStats] = useState({
    customers: 0,
    campaigns: 0,
    messages: 0,
    engagement: 0
  });

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {

    try {

      const response =
        await API.get("/dashboard");

      setStats(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <Layout>

      <div className="mb-10">

        <h1 className="text-5xl font-bold">
          AI Marketing CRM
        </h1>

        <p className="text-gray-500 text-lg mt-3">
          Reach the right customers with
          AI-powered campaigns.
        </p>

      </div>

      {/* KPI Cards */}

      <div className="grid md:grid-cols-4 gap-6 mb-10">

        <div className="bg-white rounded-2xl shadow p-6">

          <p className="text-gray-500">
            👥 Customers
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {stats.customers}
          </h2>

        </div>

        <div className="bg-white rounded-2xl shadow p-6">

          <p className="text-gray-500">
            🚀 Campaigns
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {stats.campaigns}
          </h2>

        </div>

        <div className="bg-white rounded-2xl shadow p-6">

          <p className="text-gray-500">
            📩 Messages
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {stats.messages}
          </h2>

        </div>

        <div className="bg-white rounded-2xl shadow p-6">

          <p className="text-gray-500">
            📈 Engagement
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {stats.engagement}%
          </h2>

        </div>

      </div>

      {/* AI Insights */}

      <div className="grid md:grid-cols-2 gap-6 mb-10">

        <div className="
          bg-gradient-to-r
          from-indigo-600
          to-purple-600
          text-white
          rounded-2xl
          p-8
          shadow
        ">

          <h2 className="text-2xl font-bold mb-3">
            🤖 AI Insight
          </h2>

          <p className="text-lg">
            High-value customers inactive
            for 45+ days are the best target
            audience for re-engagement.
          </p>

        </div>

        <div className="
          bg-gradient-to-r
          from-green-500
          to-emerald-600
          text-white
          rounded-2xl
          p-8
          shadow
        ">

          <h2 className="text-2xl font-bold mb-3">
            🎯 Recommended Action
          </h2>

          <p className="text-lg">
            Launch a WhatsApp campaign with
            a personalized discount offer.
          </p>

        </div>

      </div>

      {/* Recent Activity */}

      <div className="
        bg-white
        rounded-2xl
        shadow
        p-8
      ">

        <h2 className="text-2xl font-bold mb-6">
          Recent Activity
        </h2>

        <div className="space-y-4">

          <div className="
            border-l-4
            border-green-500
            pl-4
            py-2
          ">
            Campaign launched for
            high-value inactive customers.
          </div>

          <div className="
            border-l-4
            border-blue-500
            pl-4
            py-2
          ">
            AI identified 24 shoppers
            eligible for re-engagement.
          </div>

          <div className="
            border-l-4
            border-purple-500
            pl-4
            py-2
          ">
            WhatsApp campaign achieved
            72% open rate.
          </div>

          <div className="
            border-l-4
            border-yellow-500
            pl-4
            py-2
          ">
            New customer data imported
            successfully.
          </div>

        </div>

      </div>

    </Layout>

  );
}