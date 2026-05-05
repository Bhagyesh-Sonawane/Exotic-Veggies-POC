import jwt from "jsonwebtoken";

const SECRET = "supersecretkey";

export const login = (req, res) => {
  const { name, phone } = req.body;

  // 🔒 ADMIN
  if (phone === "7776964427") {
    const user = {
      name: "Rohit",
      phone,
      role: "admin"
    };

    const token = jwt.sign(user, SECRET, { expiresIn: "1d" });

    return res.json({ user, token });
  }

  // 👤 CUSTOMER
  const user = {
    name,
    phone,
    role: "customer"
  };

  const token = jwt.sign(user, SECRET, { expiresIn: "1d" });

  res.json({ user, token });
};