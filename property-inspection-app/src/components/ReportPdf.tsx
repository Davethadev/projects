import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { formatDateFn } from "@/utils/formatDateFn";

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
};

// Create styles
const styles = StyleSheet.create({
  page: {
    backgroundColor: "white",
    color: "black",
  },
  section: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 32,
    paddingTop: 12,
  },
  viewer: {
    width: window.innerWidth, //the pdf viewer will take up all of the width and height
    height: window.innerHeight,
  },
  bodySection: {
    margin: 10,
    padding: 10,
  },
  titleText: {
    fontSize: 18,
  },
  subTitleText: {
    fontSize: 16,
    paddingTop: 12,
  },
  bodyTextLeft: {
    fontSize: 14,
  },
  bodyTextRight: {
    fontSize: 12,
    color: "#3e3f3e",
  },
  line: {
    backgroundColor: "#C3C3C3",
    height: 1,
    marginTop: 12,
    width: "100%",
  },
});

const ReportPdf = ({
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
}: ReportProps) => {
  return (
    <Document>
      {/*render a single page*/}
      <Page size="A4" style={styles.page}>
        <View style={styles.bodySection}>
          <View>
            <Text style={styles.titleText}>Property Inspection Report</Text>
            <Text style={styles.subTitleText}>Basic Information</Text>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>Property Name</Text>
              <Text style={styles.bodyTextRight}>{property_name}</Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>Client Name</Text>
              <Text style={styles.bodyTextRight}>{client_name}</Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>Clients Location</Text>
              <Text style={styles.bodyTextRight}>{client_location}</Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>Client Contact</Text>
              <Text style={styles.bodyTextRight}>{client_contact}</Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>Inspectors Name</Text>
              <Text style={styles.bodyTextRight}>{inspector_name}</Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>Inspectors Contact</Text>
              <Text style={styles.bodyTextRight}>{inspector_contact}</Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>Inspection Date</Text>
              <Text style={styles.bodyTextRight}>
                {formatDateFn(inspection_date)}
              </Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>Report Date</Text>
              <Text style={styles.bodyTextRight}>
                {formatDateFn(report_date)}
              </Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <Text style={styles.subTitleText}>Report</Text>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>Door accessing apartment</Text>
              <Text style={styles.bodyTextRight}>
                {door_accessing_property == "1"
                  ? "Excellent performance"
                  : door_accessing_property == "2"
                  ? "Satisfactory"
                  : door_accessing_property == "3"
                  ? "Not satisfactory"
                  : door_accessing_property == "4"
                  ? "Inapplicable"
                  : "--"}
              </Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>
                Stairway leading to the apartment
              </Text>
              <Text style={styles.bodyTextRight}>
                {stairway == "1"
                  ? "Excellent performance"
                  : stairway == "2"
                  ? "Satisfactory"
                  : stairway == "3"
                  ? "Not satisfactory"
                  : stairway == "4"
                  ? "Inapplicable"
                  : "--"}
              </Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>All door hinges</Text>
              <Text style={styles.bodyTextRight}>
                {door_hinges == "1"
                  ? "Excellent performance"
                  : door_hinges == "2"
                  ? "Satisfactory"
                  : door_hinges == "3"
                  ? "Not satisfactory"
                  : door_hinges == "4"
                  ? "Inapplicable"
                  : "--"}
              </Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>All door locks</Text>
              <Text style={styles.bodyTextRight}>
                {door_locks == "1"
                  ? "Excellent performance"
                  : door_locks == "2"
                  ? "Satisfactory"
                  : door_locks == "3"
                  ? "Not satisfactory"
                  : door_locks == "4"
                  ? "Inapplicable"
                  : "--"}
              </Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>Conduit wiring bye-passed</Text>
              <Text style={styles.bodyTextRight}>
                {conduit_wiring == "1"
                  ? "Excellent performance"
                  : conduit_wiring == "2"
                  ? "Satisfactory"
                  : conduit_wiring == "3"
                  ? "Not satisfactory"
                  : conduit_wiring == "4"
                  ? "Inapplicable"
                  : "--"}
              </Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>Electricals</Text>
              <Text style={styles.bodyTextRight}>
                {electrical == "1"
                  ? "Excellent performance"
                  : electrical == "2"
                  ? "Satisfactory"
                  : electrical == "3"
                  ? "Not satisfactory"
                  : electrical == "4"
                  ? "Inapplicable"
                  : "--"}
              </Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>
                Conduit plumbing bye-passed
              </Text>
              <Text style={styles.bodyTextRight}>{}</Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>Plumbing piping leakages</Text>
              <Text style={styles.bodyTextRight}>
                {plumbing_leakage == "1"
                  ? "Excellent performance"
                  : plumbing_leakage == "2"
                  ? "Satisfactory"
                  : plumbing_leakage == "3"
                  ? "Not satisfactory"
                  : plumbing_leakage == "4"
                  ? "Inapplicable"
                  : "--"}
              </Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>Kitchen sink</Text>
              <Text style={styles.bodyTextRight}>
                {kitchen_sink == "1"
                  ? "Excellent performance"
                  : kitchen_sink == "2"
                  ? "Satisfactory"
                  : kitchen_sink == "3"
                  ? "Not satisfactory"
                  : kitchen_sink == "4"
                  ? "Inapplicable"
                  : "--"}
              </Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>Kitchen slab</Text>
              <Text style={styles.bodyTextRight}>
                {kitchen_slab == "1"
                  ? "Excellent performance"
                  : kitchen_slab == "2"
                  ? "Satisfactory"
                  : kitchen_slab == "3"
                  ? "Not satisfactory"
                  : kitchen_slab == "4"
                  ? "Inapplicable"
                  : "--"}
              </Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>Kitchen cabinet</Text>
              <Text style={styles.bodyTextRight}>{}</Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>Entire tiling /flooring</Text>
              <Text style={styles.bodyTextRight}>
                {flooring == "1"
                  ? "Excellent performance"
                  : flooring == "2"
                  ? "Satisfactory"
                  : flooring == "3"
                  ? "Not satisfactory"
                  : flooring == "4"
                  ? "Inapplicable"
                  : "--"}
              </Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>
                Windows and net in the apartment
              </Text>
              <Text style={styles.bodyTextRight}>
                {windows_nets == "1"
                  ? "Excellent performance"
                  : windows_nets == "2"
                  ? "Satisfactory"
                  : windows_nets == "3"
                  ? "Not satisfactory"
                  : windows_nets == "4"
                  ? "Inapplicable"
                  : "--"}
              </Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>Ceiling/POP</Text>
              <Text style={styles.bodyTextRight}>
                {ceiling_pop == "1"
                  ? "Excellent performance"
                  : ceiling_pop == "2"
                  ? "Satisfactory"
                  : ceiling_pop == "3"
                  ? "Not satisfactory"
                  : ceiling_pop == "4"
                  ? "Inapplicable"
                  : "--"}
              </Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>Bathtubs/baths</Text>
              <Text style={styles.bodyTextRight}>
                {bathtubs == "1"
                  ? "Excellent performance"
                  : bathtubs == "2"
                  ? "Satisfactory"
                  : bathtubs == "3"
                  ? "Not satisfactory"
                  : bathtubs == "4"
                  ? "Inapplicable"
                  : "--"}
              </Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>
                Rooms wardrobes and cabinet
              </Text>
              <Text style={styles.bodyTextRight}>
                {rooms_bedrooms_cabinet == "1"
                  ? "Excellent performance"
                  : rooms_bedrooms_cabinet == "2"
                  ? "Satisfactory"
                  : rooms_bedrooms_cabinet == "3"
                  ? "Not satisfactory"
                  : rooms_bedrooms_cabinet == "4"
                  ? "Inapplicable"
                  : "--"}
              </Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>Paintings</Text>
              <Text style={styles.bodyTextRight}>
                {paintings == "1"
                  ? "Excellent performance"
                  : paintings == "2"
                  ? "Satisfactory"
                  : paintings == "3"
                  ? "Not satisfactory"
                  : paintings == "4"
                  ? "Inapplicable"
                  : "--"}
              </Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>Overall Grade</Text>
              <Text style={styles.bodyTextRight}>
                {overall == "1"
                  ? "Excellent performance"
                  : overall == "2"
                  ? "Satisfactory"
                  : overall == "3"
                  ? "Not satisfactory"
                  : overall == "4"
                  ? "Inapplicable"
                  : "--"}
              </Text>
            </View>
            <View style={styles.line}></View>
          </View>
          <View>
            <View style={styles.section}>
              <Text style={styles.bodyTextLeft}>Summary</Text>
              <Text style={styles.bodyTextRight}>{summary}</Text>
            </View>
            <View style={styles.line}></View>
          </View>
        </View>
      </Page>
    </Document>
  );
};

export default ReportPdf;
