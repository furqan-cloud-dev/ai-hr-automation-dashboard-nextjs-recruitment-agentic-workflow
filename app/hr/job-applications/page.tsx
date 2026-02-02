// app/hr/job-applications/page.tsx
import { columns } from "@/components/jobs/Columns"
import { DataTable } from "@/components/ui/data-table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { getHRJobPosts } from "@/actions"
import { notFound } from 'next/navigation';
import DashboardHeader from "@/components/DashboardHeader";


export default async function CreatedJobsPage() {
  const hrJobPosts = await getHRJobPosts()

  if (!hrJobPosts) {
    // This terminates rendering and shows the 404 UI
    notFound();
  }

  return (
    <>
      <DashboardHeader />
      <div className="container mx-auto py-10">
        <Card>
          <CardHeader>
            <CardTitle>Created Job Applications</CardTitle>
            <CardDescription>
              Manage All Job Postings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable columns={columns} data={hrJobPosts} />
          </CardContent>
        </Card>
      </div>
    </>
  )
}
