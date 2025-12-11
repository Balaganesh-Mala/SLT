import ServiceLayout from "../../components/services/ServiceLayout";
import equipmentImg from "../../assets/images/services/equipment.png";

export default function Equipment() {
  return (
    <ServiceLayout
      title="Heavy Equipment Rental"
      subtitle="High-performance machinery ready for your projects"
      image={equipmentImg}
      features={[
        "JCB excavators, loaders & breakers",
        "Cranes & material handling equipment",
        "Well-maintained fleet",
        "Flexible rental duration",
        "On-site technical support",
      ]}
    />
  );
}
