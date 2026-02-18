import jwt from "jsonwebtoken";

const generateToken = (id, role) => {
  return jwt.sign(
    {
      id: id,
      role: role
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d"
    }
  );
};

export default generateToken;
