import React from "react";
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: "Helvetica",
    flexDirection: "column",
    alignItems: "center",
    backgroundColor: "#ffffff",
  },
  header: {
    textAlign: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#6b7280",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: "#6b7280",
    marginBottom: 30,
  },
  recipientSection: {
    textAlign: "center",
    marginBottom: 20,
  },
  recipientText: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 5,
  },
  recipientName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 20,
  },
  description: {
    fontSize: 14,
    textAlign: "center",
    width: "80%",
    marginBottom: 40,
    lineHeight: 1.6,
    color: "#374151",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 40,
    paddingHorizontal: 40,
  },
  signatureSection: {
    textAlign: "center",
    flex: 1,
  },
  signatureLine: {
    width: 150,
    height: 1,
    backgroundColor: "#9ca3af",
    marginBottom: 10,
  },
  signatureText: {
    fontSize: 14,
    color: "#6b7280",
  },
  dateSection: {
    textAlign: "center",
    flex: 1,
  },
  dateText: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 5,
  },
  logo: {
    position: "absolute",
    bottom: 40,
    right: 40,
    fontSize: 16,
    color: "#dc2626",
    fontWeight: "bold",
  },
});

const CertificatePDF = ({ name, date }) => {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>CERTIFICATE OF PARTICIPATION</Text>
          <Text style={styles.subtitle}>
            The following award is given to
          </Text>
        </View>

        <View style={styles.recipientSection}>
          <Text style={styles.recipientName}>{name}</Text>
          <Text style={styles.recipientText}>
            For participating in The AI Masterclass conducted on 20th Apr by
            Dhruv Rathee.
          </Text>
        </View>

        <Text style={styles.description}>
          We commend your dedication and commitment to advancing your knowledge
          and skills in the latest AI tools.
        </Text>

        <View style={styles.footer}>
          <View style={styles.signatureSection}>
            <View style={styles.signatureLine} />
            <Text style={styles.signatureText}>Dhruv Rathee</Text>
            <Text style={styles.signatureText}>Instructor</Text>
          </View>

          <View style={styles.dateSection}>
            <Text style={styles.dateText}>Issue Date</Text>
            <Text style={styles.dateText}>{date}</Text>
          </View>
        </View>

        <Text style={styles.logo}>Dhruv Rathee Academy</Text>
      </Page>
    </Document>
  );
};

export default CertificatePDF;