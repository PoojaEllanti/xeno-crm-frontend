import { useState } from "react";
import Layout from "../components/Layout";
import API from "../services/api";

export default function CampaignBuilder() {

  const [audience, setAudience] =
    useState("");

  const [message, setMessage] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [discovering,
    setDiscovering] =
    useState(false);

  const [audienceData,
    setAudienceData] =
    useState(null);

  const discoverAudience =
    async () => {

      try {

        setDiscovering(true);

        const response =
          await API.post(
            "/audience/discover",
            {
              prompt: audience
            }
          );

        setAudienceData(
          response.data
        );

      } catch (error) {

        console.log(error);

      } finally {

        setDiscovering(false);

      }
    };

  const generateMessage =
    async () => {

      try {

        setLoading(true);

        const response =
          await API.post(
            "/ai/generate-message",
            {
              audience
            }
          );

        setMessage(
          response.data.message
        );

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    };

  const launchCampaign =
    async () => {

      try {

        await API.post(
          "/campaigns/launch",
          {
            name:
              "AI Campaign",

            audienceSize:
              audienceData?.audienceSize || 0,

            channel:
              audienceData?.filters?.recommendedChannel ||
              "WhatsApp",

            message
          }
        );

        alert(
          "Campaign launched successfully 🚀"
        );

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <Layout>

      <div className="max-w-5xl">

        <h1 className="text-4xl font-bold mb-2">
          AI Campaign Builder
        </h1>

        <p className="text-gray-500 mb-8">
          Describe your audience and let AI build the campaign.
        </p>

        <div className="bg-white rounded-2xl shadow p-8">

          <label className="font-semibold">
            Audience Description
          </label>

          <textarea
            rows="5"
            className="
            w-full
            border
            rounded-xl
            p-4
            mt-2
            mb-6"
            placeholder="
            Find customers who spent
            more than ₹8000 and
            haven't purchased in 45 days
            "
            value={audience}
            onChange={(e) =>
              setAudience(
                e.target.value
              )
            }
          />

          <div className="flex gap-4">

            <button
              onClick={
                discoverAudience
              }
              className="
              bg-purple-600
              text-white
              px-6
              py-3
              rounded-xl
              hover:bg-purple-700"
            >
              {
                discovering
                  ? "Analyzing..."
                  : "Discover Audience"
              }
            </button>

            <button
              onClick={
                generateMessage
              }
              className="
              bg-indigo-600
              text-white
              px-6
              py-3
              rounded-xl
              hover:bg-indigo-700"
            >
              {
                loading
                  ? "Generating..."
                  : "Generate AI Message"
              }
            </button>

          </div>

          {

            audienceData && (

              <div
                className="
                bg-gradient-to-r
                from-indigo-600
                to-purple-600
                text-white
                rounded-2xl
                p-8
                mt-8
                shadow-lg"
              >

                <h2
                  className="
                  text-2xl
                  font-bold
                  mb-6"
                >
                  🎯 Audience Intelligence
                </h2>

                <div
                  className="
                  grid
                  md:grid-cols-3
                  gap-6"
                >

                  <div>

                    <p
                      className="
                      text-indigo-100"
                    >
                      Audience Size
                    </p>

                    <h3
                      className="
                      text-4xl
                      font-bold"
                    >
                      {
                        audienceData
                          .audienceSize
                      }
                    </h3>

                  </div>

                  <div>

                    <p
                      className="
                      text-indigo-100"
                    >
                      Min Spend
                    </p>

                    <h3
                      className="
                      text-4xl
                      font-bold"
                    >
                      ₹
                      {
                        audienceData
                          .filters
                          .minSpend
                      }
                    </h3>

                  </div>

                  <div>

                    <p
                      className="
                      text-indigo-100"
                    >
                      Inactive Days
                    </p>

                    <h3
                      className="
                      text-4xl
                      font-bold"
                    >
                      {
                        audienceData
                          .filters
                          .inactiveDays
                      }
                    </h3>

                  </div>

                </div>

                <div
                  className="
                  mt-8
                  border-t
                  border-indigo-400
                  pt-6"
                >

                  <h3
                    className="
                    text-lg
                    font-semibold"
                  >
                    🤖 AI Recommendation
                  </h3>

                  <p
                    className="
                    mt-3
                    text-lg"
                  >
                    Recommended Channel:

                    <span
                      className="
                      font-bold
                      text-yellow-300
                      ml-2"
                    >

                      {
                        audienceData
                          .filters
                          .recommendedChannel
                      }

                    </span>

                  </p>

                </div>

              </div>

            )

          }

          <div className="mt-8">

            <label className="font-semibold">
              AI Generated Message
            </label>

            <textarea
              rows="8"
              className="
              w-full
              border
              rounded-xl
              p-4
              mt-2"
              value={message}
              onChange={(e) =>
                setMessage(
                  e.target.value
                )
              }
            />

          </div>

          <button
            onClick={
              launchCampaign
            }
            className="
            mt-6
            bg-green-600
            text-white
            px-6
            py-3
            rounded-xl
            hover:bg-green-700"
          >
            Launch Campaign 🚀
          </button>

        </div>

      </div>

    </Layout>

  );
}