import React from "react";

export default function ReportCard({ report }) {
  return (
    <div className="glass-card p-8 border rounded-xl space-y-6">

      <h2 className="text-2xl font-bold">
        Resume Uploaded Successfully
      </h2>

      <div>
        <h3 className="font-semibold">File Name</h3>
        <p>{report.fileName}</p>
      </div>

      <div>
        <h3 className="font-semibold">Email</h3>
        <p>{report.email}</p>
      </div>

      <div>
        <h3 className="font-semibold">File Location</h3>
        <p>{report.filePath}</p>
      </div>

      <div>
        <h3 className="font-semibold mb-2">
          Extracted Resume Text
        </h3>

        <textarea
          readOnly
          value={report.extractedText}
          className="w-full h-96 border rounded-lg p-4 bg-slate-50"
        />
      </div>

      <div>
    <h3 className="font-semibold mb-2">
        Extracted Skills
    </h3>

    <div className="flex flex-wrap gap-2">
        {report.extractedSkills?.map((skill, index) => (
            <span
                key={index}
                className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
            >
                {skill}
            </span>
        ))}
    </div>
</div>
    <div>
    <h3 className="font-semibold mb-2">
        Missing Skills
    </h3>

    <div className="flex flex-wrap gap-2">
        {report.missingSkills?.map((skill, index) => (
            <span
                key={index}
                className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm"
            >
                {skill}
            </span>
        ))}
    </div>
</div>

      <div>
  <h3 className="font-semibold">ATS Score</h3>
  <p className="text-3xl font-bold text-green-600">
    {report.atsScore}%
  </p>
</div>

    </div>
  );
}