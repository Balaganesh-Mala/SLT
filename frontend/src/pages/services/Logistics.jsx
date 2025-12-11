import ServiceLayout from "../../components/services/ServiceLayout";
import logisticsImg from "../../assets/images/services/logistics.png";

export default function Logistics() {
  return (
    <ServiceLayout
      title="Logistics Solutions"
      subtitle="Smart logistics & supply chain solutions"
      image={logisticsImg} 
      features={[
        "Warehousing & distribution",
        "Industrial logistics planning",
        "Cargo handling & route optimization",
        "Inventory coordination",
        "Real-time project communication",
      ]}
    />
  );
}
