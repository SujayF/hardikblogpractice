import React from "react";
import PdfCarousel from "../components/PdfCarousel";

const pdfs = [
  "/3_CloudEnablingTechnology.pdf",
  "/Sujay_Farkade_Resume.pdf",
  "/Deep_Convolutional_Neural_Networks_for_Computer-Aided_Detection_CNN_Architectures_Dataset_Characteristics_and_Transfer_Learning.pdf",
  "detetcionofganfake.pdf",
  "faceimagedetection.pdf",
  "Generalization_of_Forgery_Detection_With_Meta_Deepfake_Detection_Model 2.pdf",
  "huang2020.pdf",
  "SQL NOTES.pdf",
  "Transformer Image_Recognition.pdf",
];

const PdfPage: React.FC = () => {
  return (
    <div
  className="pdfs-container"
  style={{
    position: "relative",
    padding: "40px",
    margin: "0 auto",
    maxWidth: "80%",
    backgroundColor: "white",    // ✅ ensures solid background
    borderRadius: "8px",         // optional styling
    boxShadow: "0 4px 16px rgba(0,0,0,0.1)" // optional
  }}
>

      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        checkout the itinerary
      </h1>
      <PdfCarousel pdfs={pdfs} />
    </div>
  );
};

export default PdfPage;
