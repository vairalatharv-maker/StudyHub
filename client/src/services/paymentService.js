import API from "./api";

const paymentService = {
  createOrder: async (noteId) => {
    const response = await API.post("/payment/create-order", {
      noteId,
    });

    return response.data;
  },

  verifyPayment: async (paymentData) => {
    const response = await API.post(
      "/payment/verify",
      paymentData
    );

    return response.data;
  },

  getPaymentHistory: async () => {
    const response = await API.get("/payment/history");

    return response.data;
  },

  getAllPayments: async () => {
    const response = await API.get("/payment/all");

    return response.data;
  },

  openRazorpay: (
    order,
    user,
    onSuccess,
    onFailure
  ) => {
    const options = {
      key: order.key,
      amount: order.order.amount,
      currency: order.order.currency,
      name: "StudyHub",
      description: "Premium Notes Purchase",
      order_id: order.order.id,

      handler: function (response) {
        onSuccess(response);
      },

      prefill: {
        name: user?.fullName || "",
        email: user?.email || "",
        contact: user?.mobile || "",
      },

      theme: {
        color: "#2563eb",
      },

      modal: {
        ondismiss: function () {
          if (onFailure) onFailure();
        },
      },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  },
};

export default paymentService;