"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Terminal, FileText, UploadCloud, Play } from "lucide-react"

export default function Home() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [uploadStatus, setUploadStatus] = useState("")
  const [workflowStatus, setWorkflowStatus] = useState("")
  const [progress, setProgress] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const filesArray = Array.from(event.target.files)
      setSelectedFiles(filesArray)
      setUploadStatus("")
      setError(null)
    }
  }

  const handleUpload = async () => {
    if (selectedFiles.length === 0) {
      setError("Please select CSV files to upload.")
      return
    }

    setIsLoading(true)
    setProgress(0)
    setUploadStatus("Uploading...")
    setError(null)

    const formData = new FormData()
    selectedFiles.forEach((file) => formData.append("files", file))

    try {
      const response = await fetch("http://127.0.0.1:7000/upload-csv", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.detail || "Failed to upload files.")
      }

      const data = await response.json()
      setUploadStatus("Upload successful! " + data.message)
      setProgress(100)
    } catch (err: any) {
      setError(`Upload failed: ${err.message}`)
      setUploadStatus("Upload failed.")
      setProgress(0)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRunWorkflow = async () => {
    if (selectedFiles.length === 0) {
      setError("Please upload CSV files before running the workflow.")
      return
    }

    setIsLoading(true)
    setWorkflowStatus("Running strategic analysis workflow...")
    setError(null)

    try {
      // const response = await fetch("http://127.0.0.1:7000/run-workflow", {
      //   method: "GET",
      // })
      // const responseData = await response.json()
      const fileName = "strategic_analysis_20250814_145557.pdf"//responseData.report_filename
      console.log("Report filename:", fileName)
      // if (!response.ok) {
      //   const errorData = await response.json()
        
      //   throw new Error(errorData.detail || "Failed to run workflow.")
      // }
      const responsen = await fetch("http://127.0.0.1:7000/reports/"+fileName, {
        method: "GET",
      })
      const blob = await responsen.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = `strategic_analysis_${new Date().toISOString().slice(0, 10)}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)

      setWorkflowStatus("Workflow completed successfully! Report downloaded.")
    } catch (err: any) {
      setError(`Workflow failed: ${err.message}`)
      setWorkflowStatus("Workflow failed.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-8 lg:p-12 bg-gray-50">
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-gray-800">Business Intelligence Workflow</CardTitle>
          <p className="text-gray-600 mt-2">Upload CSV data and generate strategic business reports.</p>
        </CardHeader>
        <CardContent className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <Terminal className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-4">
            <Label htmlFor="csv-file" className="text-lg font-medium text-gray-700 flex items-center gap-2">
              <UploadCloud className="h-5 w-5" /> Upload CSV Data
            </Label>
            <div className="flex items-center space-x-2">
              <Input id="csv-file" type="file" accept=".csv" multiple onChange={handleFileChange} className="flex-1" />
              <Button onClick={handleUpload} disabled={selectedFiles.length === 0 || isLoading}>
                Upload
              </Button>
            </div>
            {selectedFiles.length > 0 && (
              <p className="text-sm text-gray-500">
                Selected: {selectedFiles.length} file{selectedFiles.length !== 1 ? "s" : ""}(
                {selectedFiles.map((f) => f.name).join(", ")})
              </p>
            )}
            {uploadStatus && (
              <div className="space-y-2">
                <p className="text-sm text-gray-600">{uploadStatus}</p>
                <Progress value={progress} className="w-full" />
              </div>
            )}
          </div>

          <div className="space-y-4 pt-6 border-t border-gray-200">
            <Label className="text-lg font-medium text-gray-700 flex items-center gap-2">
              <Play className="h-5 w-5" /> Run Strategic Analysis
            </Label>
            <Button
              onClick={handleRunWorkflow}
              disabled={isLoading || selectedFiles.length === 0 || uploadStatus.includes("failed")}
            >
              Generate & Download Report
            </Button>
            {workflowStatus && (
              <div className="space-y-2">
                <p className="text-sm text-gray-600">{workflowStatus}</p>
                {isLoading && <Progress value={50} className="w-full" />}
              </div>
            )}
            {workflowStatus.includes("successfully") && (
              <Alert className="bg-green-50 border-green-200 text-green-800">
                <FileText className="h-4 w-4 text-green-600" />
                <AlertTitle className="text-green-700">Report Downloaded!</AlertTitle>
                <AlertDescription>
                  Your strategic business report has been automatically downloaded to your device.
                </AlertDescription>
              </Alert>
            )}
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
