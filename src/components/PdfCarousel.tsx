// working code below

// import React, { useEffect, useRef, useState } from "react";
// import DownloadFormModal from "./DownloadFormModal";
// import * as pdfjsLib from "pdfjs-dist";
// import "pdfjs-dist/build/pdf.worker.entry";

// interface PdfCarouselProps {
//   pdfs: string[];
//   cardWidth?: number;
//   gap?: number;
//   containerWidth?: string;
// }

// const PdfCarousel: React.FC<PdfCarouselProps> = ({
//   pdfs,
//   cardWidth = 220,
//   gap = 16,
//   containerWidth = "80%",
// }) => {
//   const trackRef = useRef<HTMLDivElement | null>(null);
//   const [showForm, setShowForm] = useState(false);
//   const [selectedPdf, setSelectedPdf] = useState<string | null>(null);

//   // detect mobile
//   const isMobile = () => window.matchMedia("(max-width: 768px)").matches;

//   useEffect(() => {
//     const track = trackRef.current;
//     if (!track) return;
//     track.scrollLeft = (track.scrollWidth - track.clientWidth) / 2;

//     const onWheel = (e: WheelEvent) => {
//       if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
//         e.preventDefault();
//         track.scrollBy({ left: e.deltaY, behavior: "auto" });
//       }
//     };
//     track.addEventListener("wheel", onWheel, { passive: false });
//     return () => track.removeEventListener("wheel", onWheel);
//   }, []);

//   const handleCardClick = (pdf: string) => {
//     if (isMobile()) {
//       // on mobile, clicking the card opens form
//       setSelectedPdf(pdf);
//       setShowForm(true);
//     }
//   };

//   const handleDownloadClick = (pdf: string) => {
//     // on desktop, clicking the button opens form
//     setSelectedPdf(pdf);
//     setShowForm(true);
//   };

//   return (
//     <div
//       className="carousel-wrapper"
//       style={{
//         width: containerWidth,
//         margin: "0 auto",
//         position: "relative",
//         padding: "20px 0",
//       }}
//     >
//       <div
//         ref={trackRef}
//         className="carousel-track"
//         style={{
//           display: "flex",
//           gap: `${gap}px`,
//           overflowX: "auto",
//           scrollBehavior: "smooth",
//           padding: "10px 40px",
//           WebkitOverflowScrolling: "touch",
//         }}
//       >
//         {pdfs.map((pdf) => {
//           const filename = pdf.split("/").pop();
//           return (
//             <div
//               key={pdf}
//               className="pdf-card"
//               onClick={() => handleCardClick(pdf)}
//               style={{
//                 minWidth: `${cardWidth}px`,
//                 maxWidth: `${cardWidth}px`,
//                 height: "260px",
//                 flexShrink: 0,
//                 scrollSnapAlign: "start",
//                 border: "1px solid #ccc",
//                 borderRadius: "8px",
//                 background: "#fff",
//                 display: "flex",
//                 flexDirection: "column",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 fontSize: "14px",
//                 fontWeight: 500,
//                 position: "relative",
//                 padding: "10px",
//                 textAlign: "center",
//                 cursor: "pointer",
//               }}
//             >
//               <div
//                 title={filename}
//                 style={{
//                   width: "100%",
//                   whiteSpace: "nowrap",
//                   overflow: "hidden",
//                   textOverflow: "ellipsis",
//                 }}
//               >
//                 📄 {filename}
//               </div>

//               {/* desktop hover download button */}
//               <div className="pdf-actions">
//                 <button
//                   onClick={(e) => {
//                     e.stopPropagation(); // prevent card click
//                     handleDownloadClick(pdf);
//                   }}
//                   className="pdf-btn download"
//                 >
//                   Download
//                 </button>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Show modal */}
//       {showForm && selectedPdf && (
//         <DownloadFormModal
//           pdf={selectedPdf}
//           onClose={() => {
//             setShowForm(false);
//             setSelectedPdf(null);
//           }}
//         />
//       )}

//       {/* Scoped CSS */}
//       <style>{`
//         .pdf-actions {
//           position: absolute;
//           top: 50%;
//           left: 50%;
//           transform: translate(-50%, -50%) translateY(8px);
//           opacity: 0;
//           pointer-events: none;
//           transition: opacity 0.3s ease, transform 0.3s ease;
//           z-index: 2;
//         }
//         @media (hover: hover) and (pointer: fine) {
//           .pdf-card:hover .pdf-actions {
//             opacity: 1;
//             transform: translate(-50%, -50%) translateY(0);
//             pointer-events: auto;
//           }
//         }
//         @media (hover: none) and (pointer: coarse) {
//           .pdf-actions {
//             display: none !important;
//           }
//         }

//         /* Overlay */
// .pdf-card::before {
//   content: "";
//   position: absolute;
//   inset: 0;
//   background: rgba(0, 0, 0, 0.4); /* dim background */
//   opacity: 0;
//   transition: opacity 0.3s ease;
//   border-radius: 8px;
//   z-index: 1;
// }

// /* Center actions */
// .pdf-actions {
//   position: absolute;
//   top: 50%;
//   left: 50%;
//   transform: translate(-50%, -50%) translateY(8px);
//   opacity: 0;
//   pointer-events: none;
//   transition: opacity 0.3s ease, transform 0.3s ease;
//   z-index: 2; /* stays above overlay */
// }

// /* Show on hover (only for laptops/desktops) */
// @media (hover: hover) and (pointer: fine) {
//   .pdf-card:hover::before {
//     opacity: 1;
//   }
//   .pdf-card:hover .pdf-actions {
//     opacity: 1;
//     transform: translate(-50%, -50%) translateY(0);
//     pointer-events: auto;
//   }
// }


//         .pdf-btn.download {
//           background: #0b5fff;
//           color: #fff;
//           padding: 6px 12px;
//           border-radius: 6px;
//           font-size: 12px;
//           border: none;
//           cursor: pointer;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default PdfCarousel;





// test code 

import React, { useEffect, useRef, useState } from "react";
import DownloadFormModal from "./DownloadFormModal";
import * as pdfjsLib from "pdfjs-dist";

// Tell pdf.js where to find its worker
import pdfWorker from "pdfjs-dist/build/pdf.worker?url";
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

interface PdfCarouselProps {
  pdfs: string[];
  cardWidth?: number;
  gap?: number;
  containerWidth?: string;
}

const PdfCarousel: React.FC<PdfCarouselProps> = ({
  pdfs,
  cardWidth = 220,
  gap = 16,
  containerWidth = "80%",
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedPdf, setSelectedPdf] = useState<string | null>(null);

  const isMobile = () => window.matchMedia("(max-width: 768px)").matches;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollLeft = (track.scrollWidth - track.clientWidth) / 2;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        track.scrollBy({ left: e.deltaY, behavior: "auto" });
      }
    };
    track.addEventListener("wheel", onWheel, { passive: false });
    return () => track.removeEventListener("wheel", onWheel);
  }, []);

  const handleCardClick = (pdf: string) => {
    if (isMobile()) {
      setSelectedPdf(pdf);
      setShowForm(true);
    }
  };

  const handleDownloadClick = (pdf: string) => {
    setSelectedPdf(pdf);
    setShowForm(true);
  };

  // 🔹 Thumbnail renderer for first PDF page
  const PdfThumbnail: React.FC<{ url: string }> = ({ url }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
      const render = async () => {
        try {
          const pdf = await pdfjsLib.getDocument(url).promise;
          const page = await pdf.getPage(1);
          const viewport = page.getViewport({ scale: 1 }); // smaller for thumbnail
          const canvas = canvasRef.current!;
          const context = canvas.getContext("2d")!;
          canvas.height = viewport.height;
          canvas.width = viewport.width;

          await page.render({ canvasContext: context, viewport }).promise;
        } catch (err) {
          console.error("Error rendering PDF:", err);
        }
      };
      render();
    }, [url]);

    return (
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          borderRadius: "6px",
          background: "#f8f9fa",
        }}
      />
    );
  };

  return (
    <div
      className="carousel-wrapper"
      style={{
        width: containerWidth,
        margin: "0 auto",
        position: "relative",
      }}
    >
      <div
        ref={trackRef}
        className="carousel-track"
        style={{
          display: "flex",
          gap: `${gap}px`,
          overflowX: "auto",
          scrollBehavior: "smooth",
          padding: "10px 40px",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {pdfs.map((pdf) => {
          const filename = pdf.split("/").pop();
          return (
            <div
              key={pdf}
              className="pdf-card"
              onClick={() => handleCardClick(pdf)}
              style={{
                minWidth: `${cardWidth}px`,
                maxWidth: `${cardWidth}px`,
                height: "260px",
                flexShrink: 0,
                scrollSnapAlign: "start",
                border: "1px solid #ccc",
                borderRadius: "8px",
                background: "#fff",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                fontSize: "14px",
                fontWeight: 500,
                position: "relative",
                padding: "10px",
                textAlign: "center",
                cursor: "pointer",
              }}
            >
              {/* Thumbnail preview */}
              <PdfThumbnail url={pdf} />

              {/* Filename below preview */}
              <div
                title={filename}
                style={{
                  width: "100%",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  marginTop: "6px",
                }}
              >
                📄 {filename}
              </div>

              {/* Desktop hover download button */}
              <div className="pdf-actions">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDownloadClick(pdf);
                  }}
                  className="pdf-btn download"
                >
                  Download
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {showForm && selectedPdf && (
        <DownloadFormModal
          pdf={selectedPdf}
          onClose={() => {
            setShowForm(false);
            setSelectedPdf(null);
          }}
        />
      )}

      <style>{`
        .pdf-card::before {
          content: "";
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.4);
          opacity: 0;
          transition: opacity 0.3s ease;
          border-radius: 8px;
          z-index: 1;
        }

        .pdf-actions {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) translateY(8px);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s ease, transform 0.3s ease;
          z-index: 2;
        }

        @media (hover: hover) and (pointer: fine) {
          .pdf-card:hover::before {
            opacity: 1;
          }
          .pdf-card:hover .pdf-actions {
            opacity: 1;
            transform: translate(-50%, -50%) translateY(0);
            pointer-events: auto;
          }
        }

        .pdf-btn.download {
          background: #0b5fff;
          color: #fff;
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 12px;
          border: none;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
};

export default PdfCarousel;
