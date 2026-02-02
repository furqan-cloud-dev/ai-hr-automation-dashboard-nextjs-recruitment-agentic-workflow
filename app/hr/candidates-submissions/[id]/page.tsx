// app/hr/job-applications/page.tsx
import { columns } from "@/components/candidates-submissions/Columns"
import { DataTable } from "@/components/ui/data-table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { getCandidatesSubmissions } from "@/actions"
import { notFound } from 'next/navigation';
import DashboardHeader from "@/components/DashboardHeader";


interface PageProps {
  params: Promise<{ id: string }>;
}


export default async function CandidatesSubmissionPage({ params }: PageProps) {
  const { id } = await params;
  const jobId = id ?? "0";
  const candidatesSubmissions = await getCandidatesSubmissions(jobId)

  if (!candidatesSubmissions) {
    // This terminates rendering and shows the 404 UI
    notFound();
  }

  return (
    <>
      <DashboardHeader />
      <div className="container mx-auto py-10">
        <Card>
          <CardHeader>
            <CardTitle>Candidates Application Submission</CardTitle>
            <CardDescription>
              Job Posting Submitted By Candidates - Evalution
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable columns={columns} data={candidatesSubmissions} />
          </CardContent>
        </Card>
      </div>
    </>
  )
}
