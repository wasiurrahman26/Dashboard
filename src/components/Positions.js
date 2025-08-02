import React from "react";
import { positions } from "../data/Data";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
const Positions = () => {
  const [allposition, setAllposition] = useState([]);
  useEffect(() => {
    axios
      .get("https://backend-qwcf.onrender.com/allposition", {
        withCredentials: true, // Optional — only needed if you're using cookies (like for JWT auth)
      })
      .then((res) => {
        setAllposition(res.data);
      })
      .catch((err) => {
        console.error("Error fetching holdings:", err.message);
      });
  }, []);
  return (
    <>
      <h3 className="title">Positions ({allposition.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Product</th>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg.</th>
            <th>LTP</th>
            <th>P&L</th>
            <th>Chg.</th>
          </tr>

          {allposition.map((stock, index) => {
            const currValue = stock.price * stock.qty;
            const isProfit = currValue * stock.avg * stock.qty >= 0.0;
            const profClass = isProfit ? "profit" : "loss";
            const dayClass = stock.isLoss ? "loss" : "profit";
            return (
              <tr key={index}>
                <td>{stock.name}</td>
                <td>{stock.product}</td>
                <td>{stock.qty}</td>
                <td>{stock.avg.toFixed(2)}</td>
                <td>{stock.price.toFixed(2)}</td>

                <td className={profClass}>
                  {currValue * stock.avg * stock.qty}
                </td>

                <td className={dayClass}>{stock.day}</td>
              </tr>
            );
          })}
        </table>
      </div>
    </>
  );
};

export default Positions;
