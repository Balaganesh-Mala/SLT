import ServiceLayout from "../../components/services/ServiceLayout";
import manpowerImg from "../../assets/images/services/manpower.png";

export default function Manpower() {
  return (
    <ServiceLayout
      title="Manpower Supply"
      subtitle="Skilled workforce for industrial, logistics & construction needs"
      image={manpowerImg}
      features={[
        "Skilled & semi-skilled workforce",
        "Certified operators & technicians",
        "On-site supervision",
        "Flexible contract & deployment",
        "Reliable HR & workforce management",
      ]}
    />
  );
}
