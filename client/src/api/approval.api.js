
import api from "./index";

// Get visitors awaiting approval by the logged-in employee.
export const getPendingVisitors = async () => {
  const response = await api.get("/visitors/pending");
  return response.data;
};

// Approve a visitor and automatically check them in.
export const approveVisitor = async (
  visitorId,
  approvalReason = ""
) => {
  const response = await api.patch(
    `/visitors/${visitorId}/approve`,
    { approvalReason }
  );

  return response.data;
};
// Reject a pending visitor.

export const rejectVisitor = async (
  visitorId,
  rejectionReason
) => {
  const response = await api.patch(
    `/visitors/${visitorId}/reject`,
    { rejectionReason }
  );

  return response.data;
};

