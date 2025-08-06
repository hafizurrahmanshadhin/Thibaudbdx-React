import { useCallback, useState } from "react";
import { toast } from "sonner";

const useFileDownloader = () => {
  const [loading, setLoading] = useState(false);
  const downloadFile = useCallback(async (fileUrl) => {
    setLoading(true);
    try {
      const response = await fetch(fileUrl);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      // URL filename extract
      const urlParts = fileUrl.split("/");
      const fileName = urlParts[urlParts.length - 1];

      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();

      window.URL.revokeObjectURL(blobUrl); // blob cleanup
      toast.success("Download successful!", {
        classNames: {
          toast: "!text-green-500",
        },
      });
    } catch (error) {
      toast.error("Download failed!", {
        classNames: {
          toast: "!text-red-500",
        },
      });
      console.log("Download failed:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  return { downloadFile, loading };
};

export default useFileDownloader;

// Example

// const YourComponents = () => {
//   const { downloadFile } = useFileDownloader();
//   return (
//     <div>
//       <button
//         onClick={() =>
//           downloadFile(
//             "https://admin.winecrm.app/default/default/docoments/docs5.pdf"
//           )
//         }
//         className="text-primary font-medium cursor-pointer"
//       >
//         Download
//       </button>
//     </div>
//   );
// };
