// import React, { useState } from "react";

// interface Props {
//   pdf: string;
//   onClose: () => void;
// }

// const GOOGLE_SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbwP3QjP4hjb2hrRib5lJQox6IyAqWpGBLbHVUngbqfB96qnaGNAEdivNKAZcKjSmssQ/exec";

// const DownloadFormModal: React.FC<Props> = ({ pdf, onClose }) => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [country, setCountry] = useState("");
//   let lastSubmitTime = 0;

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     const pdfName = pdf.split("/").pop() || "file.pdf";
//     const now = Date.now();

//   if (now - lastSubmitTime < 2000) {
//     // ignore clicks within 2 seconds
//     return;
//   }
//   lastSubmitTime = now;

//     try {
//       await fetch(GOOGLE_SCRIPT_URL, {
//         method: "POST",
//         mode: "no-cors",
//         body: JSON.stringify({
//           formType: "Download",
//           name,
//           email,
//           field3: country,
//           pdfName,
//         }),
//         headers: { "Content-Type": "application/json" },
//       });

//       // trigger download
//       const link = document.createElement("a");
//       link.href = pdf;
//       link.download = pdfName;
//       link.click();

//       onClose();
//     } catch (err) {
//       console.error("Error submitting form:", err);
//       onClose();
//     }
//   };

//   return (
//     <div className="modal-overlay">
//       <div className="modal-content">
//         <h3>Download Itinerary</h3>
//         <form onSubmit={handleSubmit} className="download-form">
//           <input
//             type="text"
//             placeholder="Name"
//             required
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//           />
//           <input
//             type="email"
//             placeholder="Email"
//             required
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//           <input
//             type="text"
//             placeholder="Any other country you want to visit?"
//             required
//             value={country}
//             onChange={(e) => setCountry(e.target.value)}
//           />
//           <div className="modal-actions">
//             <button type="submit" className="submit-btn" disabled={loading}>
//               {loading ? "Submitting..." : "Submit & Download"}
//             </button>
//             <button type="button" className="cancel-btn" onClick={onClose}>
//               Cancel
//             </button>
//           </div>
//         </form>
//       </div>

//       <style>{`
//         .modal-overlay {
//           position: fixed;
//           inset: 0;
//           background: rgba(0,0,0,0.6);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           z-index: 1000;
//           padding: 16px; /* prevent cut-off on very small screens */
//         }

//         .modal-content {
//           background: #fff;
//           border-radius: 12px;
//           padding: 20px;
//           width: 100%;
//           max-width: 400px;
//           box-shadow: 0 6px 20px rgba(0,0,0,0.2);
//         }

//         .modal-content h3 {
//           text-align: center;
//           margin-bottom: 16px;
//           font-size: 18px;
//         }

//         .download-form {
//           display: flex;
//           flex-direction: column;
//           gap: 12px;
//         }

//         .download-form input {
//           padding: 10px 12px;
//           border: 1px solid #ccc;
//           border-radius: 8px;
//           font-size: 14px;
//           outline: none;
//           transition: border-color 0.2s ease;
//         }

//         .download-form input:focus {
//           border-color: #0b5fff;
//         }

//         .modal-actions {
//           display: flex;
//           justify-content: space-between;
//           gap: 10px;
//           margin-top: 16px;
//           flex-wrap: wrap; /* allow buttons to wrap on smaller screens */
//         }

//         .submit-btn, .cancel-btn {
//           flex: 1;
//           padding: 10px 14px;
//           border-radius: 8px;
//           border: none;
//           cursor: pointer;
//           font-size: 14px;
//           min-width: 120px;
//         }

//         .submit-btn {
//           background: #0b5fff;
//           color: #fff;
//         }

//         .cancel-btn {
//           background: #aaa;
//           color: #fff;
//         }

//         /* Responsive tweaks */
//         @media (max-width: 480px) {
//           .modal-content {
//             padding: 16px;
//             max-width: 95%; /* use more screen width */
//           }

//           .modal-content h3 {
//             font-size: 16px;
//           }

//           .submit-btn, .cancel-btn {
//             flex: 1 1 100%; /* stack buttons vertically */
//           }

//           .modal-actions {
//             flex-direction: column;
//             gap: 8px;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default DownloadFormModal;






// 




import React, { useEffect, useRef, useState } from "react";

interface Props {
  pdf: string;
  onClose: () => void;
}

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwP3QjP4hjb2hrRib5lJQox6IyAqWpGBLbHVUngbqfB96qnaGNAEdivNKAZcKjSmssQ/exec";

const DownloadFormModal: React.FC<Props> = ({ pdf, onClose }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [loading, setLoading] = useState(false);

  // synchronous guard to prevent double submits
  const submittingRef = useRef(false);
  // mounted guard to avoid setState on unmounted component
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      submittingRef.current = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // If a submission is already in progress, ignore
    if (submittingRef.current) return;

    // Block further submissions immediately
    submittingRef.current = true;
    if (isMountedRef.current) setLoading(true);

    const pdfName = pdf.split("/").pop() || "file.pdf";

    try {
      // Send to Google Apps Script (if CORS issues exist you might be using mode:'no-cors')
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors", // keep if you rely on Google Script without CORS headers
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formType: "Download",
          name,
          email,
          field3: country, // maps to "Text Field"
          pdfName,
        }),
      });

      // trigger download
      const link = document.createElement("a");
      link.href = pdf;
      link.download = pdfName;
      // append to DOM to avoid some browsers blocking click
      document.body.appendChild(link);
      link.click();
      link.remove();

      // close modal
      onClose();
    } catch (err) {
      console.error("Error submitting form:", err);
      // still close to avoid user getting stuck; you can show an error instead if you prefer
      onClose();
    } finally {
      // clear flags only if still mounted
      if (isMountedRef.current) {
        setLoading(false);
        submittingRef.current = false;
      } else {
        // component unmounted, keep submittingRef false just in case (cleanup)
        submittingRef.current = false;
      }
    }
  };

    return (
    <div className="modal-overlay" aria-modal="true" role="dialog">
      <div className="modal-content">
        <h3>Download Itinerary</h3>

        <form onSubmit={handleSubmit} className="download-form" autoComplete="off">
          <input
            name="name"
            type="text"
            placeholder="Name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={loading}
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />

          <input
            name="country"
            type="text"
            placeholder="Any other country you want to visit?"
            required
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            disabled={loading}
          />

          <div className="modal-actions">
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Submitting..." : "Submit & Download"}
            </button>

            <button
              type="button"
              className="cancel-btn"
              onClick={() => {
                if (submittingRef.current) return; // block cancel while submitting
                onClose();
              }}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>

      <style>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 16px;
        }
        .modal-content {
          background: #fff;
          border-radius: 12px;
          padding: 20px;
          width: 100%;
          max-width: 420px;
          box-shadow: 0 6px 20px rgba(0,0,0,0.2);
        }
        .modal-content h3 {
          margin: 0 0 14px 0;
          text-align: center;
          font-size: 18px;
        }
        .download-form {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .download-form input {
          padding: 10px 12px;
          border: 1px solid #ddd;
          border-radius: 8px;
          font-size: 14px;
          outline: none;
        }
        .download-form input:focus {
          border-color: #0b5fff;
        }
        .modal-actions {
          display: flex;
          gap: 10px;
          margin-top: 12px;
        }
        .submit-btn, .cancel-btn {
          flex: 1;
          padding: 10px 12px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          font-size: 14px;
        }
        .submit-btn[disabled], .cancel-btn[disabled] {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .submit-btn {
          background: #0b5fff;
          color: #fff;
        }
        .cancel-btn {
          background: #aaa;
          color: #fff;
        }

        @media (max-width: 480px) {
          .modal-content { max-width: 95%; padding: 16px; }
          .modal-actions { flex-direction: column; }
          .submit-btn, .cancel-btn { min-width: 100%; }
        }
      `}</style>
    </div>
  ); // ✅ correct ending
};

export default DownloadFormModal;
