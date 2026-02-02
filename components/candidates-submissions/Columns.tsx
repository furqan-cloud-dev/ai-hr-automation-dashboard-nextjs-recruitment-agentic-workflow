"use client"

import { useState } from "react"
import { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal, Edit, Trash, Trash2, LinkIcon, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CandidateSubmission, HRJobPost } from "@/models/models"
import { deleteHRJobPost } from "@/actions"
import Link from "next/link"
import { toast } from "sonner"


export const columns: ColumnDef<CandidateSubmission>[] = [
   {
    id: 'jobId',
    accessorFn: (row) => row.jobId,
    header: 'Job ID',
    cell: ({ row }) => {
      const jobId = row.original.jobId
      return (
        <Link
          href={`/job/post/${jobId}`} target="_blank"
          className="text-blue-600 hover:text-blue-800 hover:underline font-medium"
        >
          {jobId}
        </Link>
      )
    },
  },
  {
    id: 'name',
    accessorFn: (row) => row.name,
    header: 'Candidate Name',
  },
  {
    id: 'email',
    accessorFn: (row) => row.email,
    header: 'Candidate Email',
  },
  {
    id: 'createdAt',
    accessorFn: (row) => row.createdAt,
    header: 'Created At (Date)',
    cell: ({ row }) => {
      const date = new Date(row.original.createdAt)
      const day = date.getDate()
      const month = date.toLocaleDateString('en-US', { month: 'short' })
      const year = date.getFullYear()
      return (
        <span className="whitespace-nowrap">
          {`${day} - ${month}, ${year}`}
        </span>
      )
    },
  },
  {
    id: 'createdTime',
    accessorFn: (row) => row.createdAt,
    header: 'Created At (Time)',
    cell: ({ row }) => {
      const date = new Date(row.original.createdAt)
      const time = date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      })
      // Format to add spaces around colon: "09:45 AM" -> "09 : 45 AM"
      const formattedTime = time.replace(':', ' : ')
      return (
        <span className="whitespace-nowrap">
          {formattedTime}
        </span>
      )
    },
    size: 100,
  },
  {
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) => {
      const jobSubmission = row.original
      const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)

      const handleDelete = async () => {
        try {
          const success = await deleteHRJobPost(jobSubmission.id)
          if (success) {
            toast.success('Job deleted successfully')
            // Refresh the page or update the table
            window.location.reload()
          } else {
            toast.error('Failed to delete job')
          }
        } catch (error) {
          toast.error('Error deleting job')
          console.error(error)
        }
      }

      const handleCopyLink = () => {
        const jobUrl = `${window.location.origin}/job/${jobSubmission.id}`
        navigator.clipboard.writeText(jobUrl)
        toast.success('Job link copied to clipboard!')
      }

      return (
        <>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href={`/reports/candidate-evaluation/${jobSubmission.evaluationReportUlid}`} target="_blank" className="flex items-center cursor-pointer">
                  <Eye className="mr-2 h-4 w-4" />
                  View Details
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the job post
                  <span className="font-semibold"> "{jobSubmission.id}"</span>.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  className="bg-red-600 hover:bg-red-700"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </>
      )
    },
  },
]