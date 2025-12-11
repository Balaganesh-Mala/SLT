import ServiceLayout from "../../components/services/ServiceLayout";
import transportImg from "../../assets/images/services/transport.png";

export default function Transport() {
  return (
    <ServiceLayout
      title="Transport Services"
      subtitle="Reliable transport solutions for all industries"
      image={transportImg}
      features={[
        "Safe and timely delivery",
        "Heavy machinery & cargo movement",
        "Long-distance and regional logistics",
        "GPS-enabled tracking",
        "Experienced drivers and crew",
      ]}
    />
  );
}
