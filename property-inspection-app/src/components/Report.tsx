import { IconX } from "@tabler/icons-react";
import { formatDateFn } from "../utils/formatDateFn";
import DownloadPDF from "./DownloadPDF";

type ReportProps = {
  closeReport: () => void;
  report_id: string;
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

const Report = ({
  closeReport,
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
  const formattedInspectionDate = formatDateFn(inspection_date);
  const formattedReportDate = formatDateFn(report_date);

  const basicInfo = [
    {
      field: "Property Name",
      value: property_name ?? "--",
    },
    {
      field: "Client Name",
      value: client_name ?? "--",
    },
    {
      field: "Clients Location",
      value: client_location ?? "--",
    },
    {
      field: "Client Contact",
      value: client_contact ?? "--",
    },
    {
      field: "Inspectors Name",
      value: inspector_name ?? "--",
    },
    {
      field: "Inspectors Contact",
      value: inspector_contact ?? "--",
    },
    {
      field: "Inspection Date",
      value: formattedInspectionDate ?? "--",
    },
    {
      field: "Report Date",
      value: formattedReportDate ?? "--",
    },
  ];

  const report = [
    {
      field: "Door accessing apartment",
      value:
        door_accessing_property == "1"
          ? "Excellent performance"
          : door_accessing_property == "2"
          ? "Satisfactory"
          : door_accessing_property == "3"
          ? "Not satisfactory"
          : door_accessing_property == "4"
          ? "Inapplicable"
          : "--",
    },
    {
      field: "Stairway leading to the apartment",
      value:
        stairway == "1"
          ? "Excellent performance"
          : stairway == "2"
          ? "Satisfactory"
          : stairway == "3"
          ? "Not satisfactory"
          : stairway == "4"
          ? "Inapplicable"
          : "--",
    },
    {
      field: "All door hinges",
      value:
        door_hinges == "1"
          ? "Excellent performance"
          : door_hinges == "2"
          ? "Satisfactory"
          : door_hinges == "3"
          ? "Not satisfactory"
          : door_hinges == "4"
          ? "Inapplicable"
          : "--",
    },
    {
      field: "All door locks",
      value:
        door_locks == "1"
          ? "Excellent performance"
          : door_locks == "2"
          ? "Satisfactory"
          : door_locks == "3"
          ? "Not satisfactory"
          : door_locks == "4"
          ? "Inapplicable"
          : "--",
    },
    {
      field: "Conduit wiring bye-passed",
      value:
        conduit_wiring == "1"
          ? "Excellent performance"
          : conduit_wiring == "2"
          ? "Satisfactory"
          : conduit_wiring == "3"
          ? "Not satisfactory"
          : conduit_wiring == "4"
          ? "Inapplicable"
          : "--",
    },
    {
      field: "Electricals",
      value:
        electrical == "1"
          ? "Excellent performance"
          : electrical == "2"
          ? "Satisfactory"
          : electrical == "3"
          ? "Not satisfactory"
          : electrical == "4"
          ? "Inapplicable"
          : "--",
    },
    {
      field: "Conduit plumbing bye-passed",
      value: "--",
    },
    {
      field: "Plumbing piping leakages",
      value:
        plumbing_leakage == "1"
          ? "Excellent performance"
          : plumbing_leakage == "2"
          ? "Satisfactory"
          : plumbing_leakage == "3"
          ? "Not satisfactory"
          : plumbing_leakage == "4"
          ? "Inapplicable"
          : "--",
    },
    {
      field: "Kitchen sink",
      value:
        kitchen_sink == "1"
          ? "Excellent performance"
          : kitchen_sink == "2"
          ? "Satisfactory"
          : kitchen_sink == "3"
          ? "Not satisfactory"
          : kitchen_sink == "4"
          ? "Inapplicable"
          : "--",
    },
    {
      field: "Kitchen slab",
      value:
        kitchen_slab == "1"
          ? "Excellent performance"
          : kitchen_slab == "2"
          ? "Satisfactory"
          : kitchen_slab == "3"
          ? "Not satisfactory"
          : kitchen_slab == "4"
          ? "Inapplicable"
          : "--",
    },
    {
      field: "Kitchen cabinet",
      value: "--",
    },
    {
      field: "Entire tiling /flooring",
      value:
        flooring == "1"
          ? "Excellent performance"
          : flooring == "2"
          ? "Satisfactory"
          : flooring == "3"
          ? "Not satisfactory"
          : flooring == "4"
          ? "Inapplicable"
          : "--",
    },
    {
      field: "Windows and net in the apartment",
      value:
        windows_nets == "1"
          ? "Excellent performance"
          : windows_nets == "2"
          ? "Satisfactory"
          : windows_nets == "3"
          ? "Not satisfactory"
          : windows_nets == "4"
          ? "Inapplicable"
          : "--",
    },
    {
      field: "Ceiling/POP",
      value:
        ceiling_pop == "1"
          ? "Excellent performance"
          : ceiling_pop == "2"
          ? "Satisfactory"
          : ceiling_pop == "3"
          ? "Not satisfactory"
          : ceiling_pop == "4"
          ? "Inapplicable"
          : "--",
    },
    {
      field: "Bathtubs/baths",
      value:
        bathtubs == "1"
          ? "Excellent performance"
          : bathtubs == "2"
          ? "Satisfactory"
          : bathtubs == "3"
          ? "Not satisfactory"
          : bathtubs == "4"
          ? "Inapplicable"
          : "--",
    },
    {
      field: "Rooms wardrobes and cabinet",
      value:
        rooms_bedrooms_cabinet == "1"
          ? "Excellent performance"
          : rooms_bedrooms_cabinet == "2"
          ? "Satisfactory"
          : rooms_bedrooms_cabinet == "3"
          ? "Not satisfactory"
          : rooms_bedrooms_cabinet == "4"
          ? "Inapplicable"
          : "--",
    },
    {
      field: "Paintings",
      value:
        paintings == "1"
          ? "Excellent performance"
          : paintings == "2"
          ? "Satisfactory"
          : paintings == "3"
          ? "Not satisfactory"
          : paintings == "4"
          ? "Inapplicable"
          : "--",
    },
    {
      field: "Overall Grade",
      value:
        overall == "1"
          ? "Excellent performance"
          : overall == "2"
          ? "Satisfactory"
          : overall == "3"
          ? "Not satisfactory"
          : overall == "4"
          ? "Inapplicable"
          : "--",
    },
    {
      field: "Summary",
      value: summary ?? "--",
    },
  ];

  return (
    <div className="space-y-3 p-8 w-full md:w-1/2 h-screen overflow-hidden overflow-y-auto mx-auto absolute top-0 right-0 left-0 z-20 bg-white rounded-lg report">
      <div className="flex justify-between items-center">
        <h2 className="inter-bold text-lg text-black">
          Property Inspection Report
        </h2>
        <button onClick={closeReport}>
          <IconX />
        </button>
      </div>
      <h4 className="inter-bold text-base text-black">Basic Information</h4>
      <div>
        <ul className="space-y-2">
          {basicInfo.map((info, index) => {
            const { field, value } = info;
            return (
              <div key={index}>
                <li className="grid grid-cols-2 place-content-center gap-8">
                  <p className="inter-bold text-sm md:text-base text-black">
                    {field}
                  </p>
                  <p className="inter-normal text-[#3E3F3E] text-sm">{value}</p>
                </li>
                <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
              </div>
            );
          })}
        </ul>
      </div>
      <h4 className="inter-bold text-base text-black py-4">Report</h4>
      <div className="pb-12">
        <ul className="space-y-2">
          {report.map((item, index) => {
            const { field, value } = item;
            return (
              <div key={index}>
                <li className="grid grid-cols-2 place-content-center gap-8">
                  <p className="inter-bold text-sm md:text-base text-black">
                    {field}
                  </p>
                  <p className="inter-normal text-[#3E3F3E] text-sm">{value}</p>
                </li>
                <div className="bg-[#C3C3C3] h-[1px] mt-2 w-full"></div>
              </div>
            );
          })}
        </ul>
      </div>
      <DownloadPDF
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
        otherStyles={otherStyles}
      />
    </div>
  );
};

export default Report;
