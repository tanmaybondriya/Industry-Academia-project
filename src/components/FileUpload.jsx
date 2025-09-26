import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

function FileUpload({ onUpload }) {
  const [files, setFiles] = useState([]);

  const { getRootProps, getInputProps } = useDropzone({
    onDrop: (acceptedFiles) => {
      setFiles((prev) => [...prev, ...acceptedFiles]);
      onUpload(acceptedFiles);
    },
  });

  return (
    <Card className="shadow-md">
      <CardHeader><CardTitle>Upload Evidence</CardTitle></CardHeader>
      <CardContent>
        <div {...getRootProps()} className="border-2 border-dashed border-gray-400 p-6 text-center cursor-pointer rounded">
          <input {...getInputProps()} />
          <p className="text-gray-600">Drag & drop files here, or click to select</p>
        </div>

        {files.length > 0 && (
          <ul className="mt-4 space-y-2">
            {files.map((file, index) => (
              <li key={index} className="flex justify-between items-center">
                <span>{file.name}</span>
                <Button size="sm" variant="outline">View</Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
export default FileUpload;
