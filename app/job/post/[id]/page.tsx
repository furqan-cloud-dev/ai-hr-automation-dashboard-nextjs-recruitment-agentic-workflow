import ApplicationView from '@/components/ApplicationView';
import { getJobApplication } from '@/actions';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function JobPage({ params }: PageProps) {
  // In Next.js 15+, params is a Promise that must be awaited
  const { id } = await params;
  const jobApplication = await getJobApplication(id);

  if (!jobApplication) {
    // This terminates rendering and shows the 404 UI
    notFound(); 
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      <main>
        {jobApplication && (
          <ApplicationView jobId={id} jobApplication={jobApplication} />
        )}
      </main>
    </div>
  );
}
