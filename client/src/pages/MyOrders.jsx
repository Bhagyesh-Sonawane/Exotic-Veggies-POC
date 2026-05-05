import { useEffect, useState } from "react";
import { getCustomerOrders } from "../services/api";

function MyOrders({ user }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await getCustomerOrders(user.phone);

      // 🔥 SAFE HANDLING (fixes your error)
      const data = Array.isArray(res.data)
        ? res.data
        : res.data.orders || [];

      setOrders(data);

    } catch (err) {
      console.error("Error fetching orders:", err);
      setOrders([]);
    }
  };

  return (
    <div style={styles.wrapper}>
      <h3 style={styles.heading}>My Orders</h3>

      {/* ❌ EMPTY STATE */}
      {orders.length === 0 ? (
        <p style={styles.empty}>No orders placed yet.</p>
      ) : (
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Order ID</th>
                <th style={styles.th}>Products</th>
                <th style={styles.th}>Qty</th>
                <th style={styles.th}>Total</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Time</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order, index) => {
                const dateObj = new Date(order.createdAt);

                const date = dateObj.toLocaleDateString("en-GB");
                const time = dateObj.toLocaleTimeString("en-IN", {
                  hour: "2-digit",
                  minute: "2-digit"
                });

                return (
                  <tr
                    key={order.id}
                    style={index % 2 === 0 ? styles.rowAlt : {}}
                  >
                    <td style={styles.td}>{order.id}</td>

                    {/* PRODUCTS */}
                    <td style={styles.td}>
                      {order.items.map((item, i) => (
                        <div key={i}>{item.name}</div>
                      ))}
                    </td>

                    {/* QTY */}
                    <td style={styles.td}>
                      {order.items.map((item, i) => (
                        <div key={i}>{item.qty}</div>
                      ))}
                    </td>

                    <td style={styles.td}>₹{order.total}</td>

                    {/* STATUS */}
                    <td style={styles.td}>
                      <span
                        style={
                          order.status === "PENDING"
                            ? styles.pending
                            : order.status === "APPROVED"
                            ? styles.approved
                            : styles.invoiced
                        }
                      >
                        {order.status}
                      </span>
                    </td>

                    <td style={styles.td}>{date}</td>
                    <td style={styles.td}>{time}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const styles = {
  wrapper: {
    marginTop: 10
  },

  heading: {
    marginBottom: 15,
    fontSize: "18px",
    fontWeight: "600"
  },

  empty: {
    textAlign: "center",
    padding: 20,
    color: "#888"
  },

  tableWrapper: {
    overflowX: "auto"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse"
  },

  th: {
    textAlign: "left",
    padding: "12px",
    background: "#f1f3f5",
    borderBottom: "2px solid #ddd"
  },

  td: {
    padding: "12px",
    borderBottom: "1px solid #eee"
  },

  rowAlt: {
    background: "#fafafa"
  },

  pending: {
    color: "orange",
    fontWeight: "600"
  },

  approved: {
    color: "#1976d2",
    fontWeight: "600"
  },

  invoiced: {
    color: "green",
    fontWeight: "600"
  }
};

export default MyOrders;