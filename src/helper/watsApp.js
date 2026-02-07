const connectWhatsApp = () => {
  const phoneNumber = "919080039165";
  const message = "Hello Sparkz! I'm interested in building a website.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
};

export { connectWhatsApp };
