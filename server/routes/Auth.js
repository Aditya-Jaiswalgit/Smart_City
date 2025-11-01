const router = require("express").Router();
const {
  signup,
  login,
  complaint,
  getComplaints,
  authenticateToken,
} = require("../controllers/authController");

router.post("/signup", signup);
router.post("/login", login);
router.post("/complaint", authenticateToken, complaint);
router.get("/complaints", authenticateToken, getComplaints);

module.exports = router;
