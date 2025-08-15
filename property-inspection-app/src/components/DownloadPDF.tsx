import { PDFDownloadLink } from "@react-pdf/renderer";
import ReportPdf from "./ReportPdf";

type ReportProps = {
  property_name: string;
  summary: string;
  client_name: string;
  client_location: string;
  client_contact: string;
  inspector_name: string;
  inspector_contact: string;
  inspection_date: Date | string;
  report_date: Date | string;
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
  otherStyles: string;
};

const DownloadPDF = ({
  property_name,
  summary,
  client_name,
  client_location,
  client_contact,
  inspector_name,
  inspector_contact,
  inspection_date,
  report_date,
  door_accessing_property,
  stairway,
  door_hinges,
  door_locks,
  conduit_wiring,
  plumbing_leakage,
  flooring,
  electrical,
  kitchen_sink,
  kitchen_slab,
  paintings,
  windows_nets,
  ceiling_pop,
  bathtubs,
  rooms_bedrooms_cabinet,
  overall,
  otherStyles,
}: ReportProps) => {
  return (
    <button
      className={`mx-auto mt-8 rounded grid grid-cols-1 place-content-center place-items-center ${otherStyles}`}
    >
      <PDFDownloadLink
        document={
          <ReportPdf
            property_name={property_name}
            summary={summary}
            client_name={client_name}
            client_location={client_location}
            client_contact={client_contact}
            inspector_name={inspector_name}
            inspector_contact={inspector_contact}
            inspection_date={inspection_date}
            report_date={report_date}
            door_accessing_property={door_accessing_property}
            stairway={stairway}
            door_hinges={door_hinges}
            door_locks={door_locks}
            conduit_wiring={conduit_wiring}
            plumbing_leakage={plumbing_leakage}
            flooring={flooring}
            electrical={electrical}
            kitchen_sink={kitchen_sink}
            kitchen_slab={kitchen_slab}
            paintings={paintings}
            windows_nets={windows_nets}
            ceiling_pop={ceiling_pop}
            bathtubs={bathtubs}
            rooms_bedrooms_cabinet={rooms_bedrooms_cabinet}
            overall={overall}
          />
        }
        fileName="report.pdf"
        className={"w-full h-full text-sm inter-bold block"}
      >
        {({ loading }) => (loading ? "Loading document..." : "Download")}
      </PDFDownloadLink>
    </button>
  );
};

export default DownloadPDF;
