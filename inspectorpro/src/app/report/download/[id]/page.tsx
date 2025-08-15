"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import useAuthHeader from "react-auth-kit/hooks/useAuthHeader";

import { formatDateFn } from "../../../../utils/formatDateFn";

import axios from "../../../../../api/axios";
import NextAuth from "@auth-kit/next/NextAuth";

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  PDFViewer,
} from "@react-pdf/renderer";

type InspectorProps = {
  name: string;
  phone_number: string;
};

type OwnerProps = {
  name: string;
  home_address: string;
  phone_number: string;
};

type InspectionProps = {
  first_date: Date | string;
};

type ReportInfoProps = {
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
  inspector: InspectorProps;
  inspection: InspectionProps;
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

const ViewReportPDF = () => {
  const { id } = useParams();
  const authHeader = useAuthHeader();
  const [isClient, setIsClient] = useState(false);
  const [screenWidth, setScreenWidth] = useState(0);
  const [screenHeight, setScreenHeight] = useState(0);

  const [ownerDetails, setOwnerDetails] = useState<OwnerProps>({
    name: "",
    home_address: "",
    phone_number: "",
  });
  const [reportInfo, setReportInfo] = useState<ReportInfoProps>({
    property_name: "",
    summary: "",
    created_at: "",
    door_accessing_property: "",
    stairway: "",
    door_hinges: "",
    door_locks: "",
    conduit_wiring: "",
    plumbing_leakage: "",
    flooring: "",
    electrical: "",
    kitchen_sink: "",
    kitchen_slab: "",
    paintings: "",
    windows_nets: "",
    ceiling_pop: "",
    bathtubs: "",
    rooms_bedrooms_cabinet: "",
    overall: "",
    inspector: {
      name: "",
      phone_number: "",
    },
    inspection: {
      first_date: "",
    },
  });

  const fetchReportDetails = async () => {
    try {
      const headers = {
        Authorization: authHeader,
        "Content-Type": "application/json",
      };
      const response = await axios.get(`/request/getreport/${id}`, {
        headers,
      });
      setOwnerDetails(response?.data?.data?.owner);
      setReportInfo(response?.data?.data?.report);
    } catch (error: any) {
      console.error(error);
    }
  };

  useEffect(() => {
    setIsClient(true);

    setScreenWidth(window.innerWidth);
    setScreenHeight(window.innerHeight);
  }, []);

  useEffect(() => {
    if (isClient) {
      fetchReportDetails();
    }
  }, [isClient]);

  if (!isClient) {
    return null;
  }

  return (
    <NextAuth fallbackPath="/login">
      <PDFViewer style={{ width: screenWidth, height: screenHeight }}>
        {/* Start of the document*/}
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
                  <Text style={styles.bodyTextRight}>
                    {reportInfo?.property_name}
                  </Text>
                </View>
                <View style={styles.line}></View>
              </View>
              <View>
                <View style={styles.section}>
                  <Text style={styles.bodyTextLeft}>Client Name</Text>
                  <Text style={styles.bodyTextRight}>{ownerDetails?.name}</Text>
                </View>
                <View style={styles.line}></View>
              </View>
              <View>
                <View style={styles.section}>
                  <Text style={styles.bodyTextLeft}>Clients Location</Text>
                  <Text style={styles.bodyTextRight}>
                    {ownerDetails?.home_address}
                  </Text>
                </View>
                <View style={styles.line}></View>
              </View>
              <View>
                <View style={styles.section}>
                  <Text style={styles.bodyTextLeft}>Client Contact</Text>
                  <Text style={styles.bodyTextRight}>
                    {ownerDetails?.phone_number}
                  </Text>
                </View>
                <View style={styles.line}></View>
              </View>
              <View>
                <View style={styles.section}>
                  <Text style={styles.bodyTextLeft}>Inspectors Name</Text>
                  <Text style={styles.bodyTextRight}>
                    {reportInfo.inspector?.name}
                  </Text>
                </View>
                <View style={styles.line}></View>
              </View>
              <View>
                <View style={styles.section}>
                  <Text style={styles.bodyTextLeft}>Inspectors Contact</Text>
                  <Text style={styles.bodyTextRight}>
                    {reportInfo.inspector?.phone_number}
                  </Text>
                </View>
                <View style={styles.line}></View>
              </View>
              <View>
                <View style={styles.section}>
                  <Text style={styles.bodyTextLeft}>Inspection Date</Text>
                  <Text style={styles.bodyTextRight}>
                    {formatDateFn(reportInfo.inspection?.first_date)}
                  </Text>
                </View>
                <View style={styles.line}></View>
              </View>
              <View>
                <View style={styles.section}>
                  <Text style={styles.bodyTextLeft}>Report Date</Text>
                  <Text style={styles.bodyTextRight}>
                    {formatDateFn(reportInfo?.created_at)}
                  </Text>
                </View>
                <View style={styles.line}></View>
              </View>
              <Text style={styles.subTitleText}>Report</Text>
              <View>
                <View style={styles.section}>
                  <Text style={styles.bodyTextLeft}>
                    Door accessing apartment
                  </Text>
                  <Text style={styles.bodyTextRight}>
                    {reportInfo?.door_accessing_property == "1"
                      ? "Excellent performance"
                      : reportInfo?.door_accessing_property == "2"
                      ? "Satisfactory"
                      : reportInfo?.door_accessing_property == "3"
                      ? "Not satisfactory"
                      : reportInfo?.door_accessing_property == "4"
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
                    {reportInfo?.stairway == "1"
                      ? "Excellent performance"
                      : reportInfo?.stairway == "2"
                      ? "Satisfactory"
                      : reportInfo?.stairway == "3"
                      ? "Not satisfactory"
                      : reportInfo?.stairway == "4"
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
                    {reportInfo?.door_hinges == "1"
                      ? "Excellent performance"
                      : reportInfo?.door_hinges == "2"
                      ? "Satisfactory"
                      : reportInfo?.door_hinges == "3"
                      ? "Not satisfactory"
                      : reportInfo?.door_hinges == "4"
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
                    {reportInfo?.door_locks == "1"
                      ? "Excellent performance"
                      : reportInfo?.door_locks == "2"
                      ? "Satisfactory"
                      : reportInfo?.door_locks == "3"
                      ? "Not satisfactory"
                      : reportInfo?.door_locks == "4"
                      ? "Inapplicable"
                      : "--"}
                  </Text>
                </View>
                <View style={styles.line}></View>
              </View>
              <View>
                <View style={styles.section}>
                  <Text style={styles.bodyTextLeft}>
                    Conduit wiring bye-passed
                  </Text>
                  <Text style={styles.bodyTextRight}>
                    {reportInfo?.conduit_wiring == "1"
                      ? "Excellent performance"
                      : reportInfo?.conduit_wiring == "2"
                      ? "Satisfactory"
                      : reportInfo?.conduit_wiring == "3"
                      ? "Not satisfactory"
                      : reportInfo?.conduit_wiring == "4"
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
                    {reportInfo?.electrical == "1"
                      ? "Excellent performance"
                      : reportInfo?.electrical == "2"
                      ? "Satisfactory"
                      : reportInfo?.electrical == "3"
                      ? "Not satisfactory"
                      : reportInfo?.electrical == "4"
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
                  <Text style={styles.bodyTextLeft}>
                    Plumbing piping leakages
                  </Text>
                  <Text style={styles.bodyTextRight}>
                    {reportInfo?.plumbing_leakage == "1"
                      ? "Excellent performance"
                      : reportInfo?.plumbing_leakage == "2"
                      ? "Satisfactory"
                      : reportInfo?.plumbing_leakage == "3"
                      ? "Not satisfactory"
                      : reportInfo?.plumbing_leakage == "4"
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
                    {reportInfo?.kitchen_sink == "1"
                      ? "Excellent performance"
                      : reportInfo?.kitchen_sink == "2"
                      ? "Satisfactory"
                      : reportInfo?.kitchen_sink == "3"
                      ? "Not satisfactory"
                      : reportInfo?.kitchen_sink == "4"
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
                    {reportInfo?.kitchen_slab == "1"
                      ? "Excellent performance"
                      : reportInfo?.kitchen_slab == "2"
                      ? "Satisfactory"
                      : reportInfo?.kitchen_slab == "3"
                      ? "Not satisfactory"
                      : reportInfo?.kitchen_slab == "4"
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
                  <Text style={styles.bodyTextLeft}>
                    Entire tiling /flooring
                  </Text>
                  <Text style={styles.bodyTextRight}>
                    {reportInfo?.flooring == "1"
                      ? "Excellent performance"
                      : reportInfo?.flooring == "2"
                      ? "Satisfactory"
                      : reportInfo?.flooring == "3"
                      ? "Not satisfactory"
                      : reportInfo?.flooring == "4"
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
                    {reportInfo?.windows_nets == "1"
                      ? "Excellent performance"
                      : reportInfo?.windows_nets == "2"
                      ? "Satisfactory"
                      : reportInfo?.windows_nets == "3"
                      ? "Not satisfactory"
                      : reportInfo?.windows_nets == "4"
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
                    {reportInfo?.ceiling_pop == "1"
                      ? "Excellent performance"
                      : reportInfo?.ceiling_pop == "2"
                      ? "Satisfactory"
                      : reportInfo?.ceiling_pop == "3"
                      ? "Not satisfactory"
                      : reportInfo?.ceiling_pop == "4"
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
                    {reportInfo?.bathtubs == "1"
                      ? "Excellent performance"
                      : reportInfo?.bathtubs == "2"
                      ? "Satisfactory"
                      : reportInfo?.bathtubs == "3"
                      ? "Not satisfactory"
                      : reportInfo?.bathtubs == "4"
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
                    {reportInfo?.rooms_bedrooms_cabinet == "1"
                      ? "Excellent performance"
                      : reportInfo?.rooms_bedrooms_cabinet == "2"
                      ? "Satisfactory"
                      : reportInfo?.rooms_bedrooms_cabinet == "3"
                      ? "Not satisfactory"
                      : reportInfo?.rooms_bedrooms_cabinet == "4"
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
                    {reportInfo?.paintings == "1"
                      ? "Excellent performance"
                      : reportInfo?.paintings == "2"
                      ? "Satisfactory"
                      : reportInfo?.paintings == "3"
                      ? "Not satisfactory"
                      : reportInfo?.paintings == "4"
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
                    {reportInfo?.overall == "1"
                      ? "Excellent performance"
                      : reportInfo?.overall == "2"
                      ? "Satisfactory"
                      : reportInfo?.overall == "3"
                      ? "Not satisfactory"
                      : reportInfo?.overall == "4"
                      ? "Inapplicable"
                      : "--"}
                  </Text>
                </View>
                <View style={styles.line}></View>
              </View>
              <View>
                <View style={styles.section}>
                  <Text style={styles.bodyTextLeft}>Summary</Text>
                  <Text style={styles.bodyTextRight}>
                    {reportInfo?.summary}
                  </Text>
                </View>
                <View style={styles.line}></View>
              </View>
            </View>
          </Page>
        </Document>
      </PDFViewer>
    </NextAuth>
  );
};

export default ViewReportPDF;
