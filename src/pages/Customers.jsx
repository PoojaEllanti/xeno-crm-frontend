import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import API from "../services/api";

export default function Customers() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const response = await API.get("/customers");
      setCustomers(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          Customer Intelligence
        </h1>

        <p className="text-gray-500 mt-2">
          View and analyze your customer base
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <div className="p-5 border-b">
          <h2 className="font-semibold">
            Total Customers: {customers.length}
          </h2>
        </div>

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>
              <th className="p-4 text-left">
                Customer
              </th>

              <th className="p-4 text-left">
                Email
              </th>

              <th className="p-4 text-left">
                Total Spent
              </th>

              <th className="p-4 text-left">
                Last Purchase
              </th>
            </tr>

          </thead>

          <tbody>

            {customers.map((customer) => (

              <tr
                key={customer._id}
                className="border-t hover:bg-slate-50"
              >

                <td className="p-4 font-medium">
                  {customer.name}
                </td>

                <td className="p-4">
                  {customer.email}
                </td>

                <td className="p-4 text-green-600 font-semibold">
                  ₹{customer.totalSpent}
                </td>

                <td className="p-4">
                  {new Date(
                    customer.lastPurchaseDate
                  ).toLocaleDateString()}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>
    </Layout>
  );
}