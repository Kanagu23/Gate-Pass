const express = require("express");
const {
  authenticate,
  allowRoles,
} = require("../middleware/auth.middleware");
const {
  registerVisitor,
  getPendingVisitors,
  approveVisitor,
  rejectVisitor,
  checkInVisitor,
  checkOutVisitor,
  verifyVisitorPass,
  checkOutByQR,
  getVisitorPass,
  getVisitors,
  getVisitorHistory,
  correctVisitorTime
} = require("../controllers/visitor.controller");
const {
  allowRoleOrPermission,
} = require("../middleware/permission.middleware");

const {
  PERMISSIONS,
} = require("../constants/permissions");

const router = express.Router();

// Register a new visitor
// Only Admin and Gate Employee can access this API.

router.post(
  "/",
  authenticate,
  allowRoleOrPermission(
    ["SYSTEM_ADMIN", "ADMIN", "GATE_EMPLOYEE"],
    PERMISSIONS.VISITOR_REGISTER
  ),
  registerVisitor
);


router.get(
  "/pending",
  authenticate,
 allowRoles("EMPLOYEE", "DIRECTOR", "GATE_EMPLOYEE"),
  getPendingVisitors
);

router.patch(
  "/:id/approve",
  authenticate,
  allowRoles("EMPLOYEE", "DIRECTOR", "GATE_EMPLOYEE"),
  approveVisitor
);

router.patch(
  "/:id/reject",
  authenticate,
  allowRoles("EMPLOYEE", "DIRECTOR", "GATE_EMPLOYEE"),
  rejectVisitor
);

router.patch(
  "/:id/check-in",
  authenticate,
  allowRoles("SYSTEM_ADMIN", "ADMIN", "GATE_EMPLOYEE"),
  checkInVisitor
);
router.patch(
  "/:id/check-out",
  authenticate,
  allowRoles("SYSTEM_ADMIN", "ADMIN", "GATE_EMPLOYEE"),
  checkOutVisitor
);
router.post(
  "/verify-pass",
  authenticate,
  allowRoles("SYSTEM_ADMIN", "ADMIN", "GATE_EMPLOYEE"),
  verifyVisitorPass
);
router.patch(
  "/check-out/qr",
  authenticate,
  allowRoles("SYSTEM_ADMIN", "ADMIN", "GATE_EMPLOYEE"),
  checkOutByQR
);
router.get(
  "/:id/pass",
  authenticate,
  allowRoles("SYSTEM_ADMIN", "ADMIN", "GATE_EMPLOYEE"),
  getVisitorPass
);


router.get(
  "/",
  authenticate,
  allowRoleOrPermission(
    ["ADMIN", "GATE_EMPLOYEE" ,"SYSTEM_ADMIN"],
    PERMISSIONS.VISITOR_VIEW
  ),
  getVisitors
);

router.get(
  "/history",
  authenticate,
  allowRoles("EMPLOYEE", "DIRECTOR"),
  getVisitorHistory
);


router.patch(
  "/:id/correct-time",
  authenticate,
  allowRoles("SYSTEM_ADMIN", "ADMIN"),
  correctVisitorTime
);

module.exports = router;