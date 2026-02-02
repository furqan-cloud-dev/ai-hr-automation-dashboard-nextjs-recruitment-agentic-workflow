import type { JobApplication } from '@/models/models';
import DOMPurify from 'isomorphic-dompurify';


interface LinkedInJobViewProps {
  jobApplication: JobApplication;
}

export default function LinkedInJobView({ jobApplication }: LinkedInJobViewProps) {
  const cleanHTML = DOMPurify.sanitize(jobApplication.descriptionHTML);

  return (
    <div className="bg-white border border-gray-200 overflow-hidden shadow-sm">
      {/* Header Section */}
      <div className="p-6 border-b border-gray-100">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">{jobApplication.title}</h1>
      </div>

      {/* Main Job Details Content */}
      <div className="p-6 space-y-8">
        {/* About the role */}
        <section aria-labelledby="about-title">
          <h2 id="about-title" className="text-lg font-bold text-gray-900 mb-3">About the job</h2>
          <div
            className="text-gray-600 leading-relaxed whitespace-pre-wrap"
            dangerouslySetInnerHTML={{ __html: cleanHTML }}
          />
        </section>

        {/* Company Info section
        <section className="bg-gray-50 p-4 rounded-lg border border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
            <Building2 size={20} className="text-gray-400" />
            About {jobData.company}
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            {jobData.companyInfo}
          </p>
        </section> */}
      </div>
    </div>
  );
}
