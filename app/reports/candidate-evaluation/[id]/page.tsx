// app/hr/job-applications/page.tsx
import { columns } from "@/components/candidates-submissions/Columns"
import { DataTable } from "@/components/ui/data-table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { getCandidateEvaluationReport, getCandidatesSubmissions } from "@/actions"
import { notFound } from 'next/navigation';
import DashboardHeader from "@/components/DashboardHeader";
import { ScoreGauge } from "@/components/report/ScoreGauge";
import { SkillHeatmap } from "@/components/report/SkillHeatmap";
import { ExplainabilityModal } from "@/components/report/ExplainabilityModal";


interface PageProps {
  params: Promise<{ id: string }>;
}



export default async function CandidateEvaluationReportPage({ params }: PageProps) {
  const { id } = await params;
  const data = await getCandidateEvaluationReport(id);
  if (!data) {
    // This terminates rendering and shows the 404 UI
    notFound();
  }

  const state = data.state;
  const evaluation = state.evaluation;
  const cv = state.extracted_cv_data;
  const job = data.jobPost.jobApplication;
  const skillsMatch = state.skills_match;

  return (
    <>
      <DashboardHeader />
      <div className="container mx-auto py-10">
        Candidate's Job Submission Report
      </div>

      <div className="min-h-screen bg-slate-50 p-6">
        <div className="mx-auto max-w-7xl space-y-6">

          {/* Header */}
          <header className="rounded-2xl bg-white p-6 shadow-sm">
           
          </header>
        </div>
      </div>
    </>
  )
}
