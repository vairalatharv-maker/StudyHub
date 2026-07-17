export const formatPrice = (price) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const truncateText = (text, maxLength = 80) => {
  if (!text) return "";

  if (text.length <= maxLength) return text;

  return text.substring(0, maxLength) + "...";
};

export const calculateDiscount = (
  originalPrice,
  salePrice
) => {
  return Math.round(
    ((originalPrice - salePrice) / originalPrice) * 100
  );
};

export const generateOrderId = () => {
  return (
    "SH-" +
    Date.now() +
    "-" +
    Math.floor(Math.random() * 10000)
  );
};

export const fileSize = (bytes) => {
  if (!bytes) return "0 MB";

  return (bytes / (1024 * 1024)).toFixed(2) + " MB";
};

export const downloadFile = (url, fileName) => {
  const link = document.createElement("a");

  link.href = url;

  link.download = fileName;

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);
};

export const isPremiumUser = (user) => {
  return user?.isPremium === true;
};

export const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour < 12) return "Good Morning";

  if (hour < 17) return "Good Afternoon";

  return "Good Evening";
};

export const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};