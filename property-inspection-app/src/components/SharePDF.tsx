import { pdf } from "@react-pdf/renderer";
import AdminReportPDF from "./AdminReportPDF";

import toast from "react-hot-toast";

type InspectorProps = {
  name: string;
  phone_number: string;
};

type InspectionProps = {
  first_date: Date | string;
};

type OwnerProps = {
  name: string;
  home_address: string;
  phone_number: string;
};

type ReportInfoProps = {
  id: string;
  property_name: string;
  summary: string;
  created_at: Date | string;
  door_accessing_property: string;
  stairway: string;
  door_hinges: string;
  door_locks: string;
  conduit_wiring: string;
  plumbing_leakage: string;
  flooring: string;
  electrical: string;
  kitchen_sink: string;
  kitchen_slab: string;
  paintings: string;
  windows_nets: string;
  ceiling_pop: string;
  bathtubs: string;
  rooms_bedrooms_cabinet: string;
  overall: string;
  is_approved: string;
  inspector: InspectorProps;
  inspection: InspectionProps;
};

type ReportDataProps = {
  reportData: ReportInfoProps;
  ownerDetails: OwnerProps;
};

const SharePDF = ({ reportData, ownerDetails }: ReportDataProps) => {
  const generatePDF = async () => {
    const blob = await pdf(
      <AdminReportPDF reportInfo={reportData} ownerDetails={ownerDetails} />
    ).toBlob();
    return new File([blob], "report.pdf", { type: "application/pdf" });
  };

  const handleShare = async () => {
    const file = await generatePDF();

    if (navigator.share) {
      await navigator.share({
        files: [file],
        title: "Property Inspection Report",
        text: "Here's your property inspection report.",
      });
      toast.success("Sharing...");
    } else {
      fallbackSharing(file);
    }
  };

  const fallbackSharing = (file: File) => {
    const url = URL.createObjectURL(file);
    const emailBody = encodeURIComponent(
      `Here's your property inspection report\n\n${url}`
    );
    const whatsappText = encodeURIComponent(
      `Here's your property inspection report ${url}`
    );

    alert(`
      Share options:
      Email: mailto:?subject=Report&body=${emailBody}
      WhatsApp: https://wa.me/?text=${whatsappText}
      
      You can also download the PDF and share it manually.
    `);

    URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={handleShare}
      className="w-full md:w-[360px] px-4 py-1 mx-auto text-sm text-center h-[40px] mt-4 bg-[#2D7F48] rounded text-white inter-bold grid grid-cols-1 place-content-center"
    >
      Share
    </button>
  );
};

export default SharePDF;
