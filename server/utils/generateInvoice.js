import { v4 as uuidv4 } from "uuid";

const generateInvoice = ({
  user,
  note,
  amount,
  paymentMethod = "Razorpay",
}) => {
  const invoice = {
    invoiceNumber: `INV-${Date.now()}-${uuidv4()
      .substring(0, 6)
      .toUpperCase()}`,

    invoiceDate: new Date(),

    customer: {
      id: user?._id || "",
      name: user?.fullName || "",
      email: user?.email || "",
      mobile: user?.mobile || "",
    },

    product: {
      id: note?._id || "",
      title: note?.title || "",
      subject: note?.subject || "",
      branch: note?.branch || "",
      semester: note?.semester || "",
    },

    payment: {
      amount,
      currency: "INR",
      method: paymentMethod,
      status: "Success",
    },

    company: {
      name: "StudyHub",
      email: "support@studyhub.com",
      website: "https://studyhub.com",
    },
  };

  return invoice;
};

export default generateInvoice;