import { getAllInterviewReports, generateInterviewReport, getInterviewReportById, generateResumePdf } from "../services/interview.api"
import { useContext, useEffect } from "react"
import { InterviewContext } from "../interview.context"
<<<<<<< HEAD
import { useParams } from "react-router"


=======
import { useAuth } from "../../auth/hooks/useAuth"
import { useParams } from "react-router"

>>>>>>> e6670c919facb2cd4ed3093e7f9f106e8ea41cd9
export const useInterview = () => {

    const context = useContext(InterviewContext)
    const { interviewId } = useParams()
<<<<<<< HEAD
=======
    const { user, loading: authLoading } = useAuth()
>>>>>>> e6670c919facb2cd4ed3093e7f9f106e8ea41cd9

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const { loading, setLoading, report, setReport, reports, setReports } = context

    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        setLoading(true)
<<<<<<< HEAD
        let response = null
        try {
            response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            setReport(response.interviewReport)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }

        return response.interviewReport
    }

    const getReportById = async (interviewId) => {
        setLoading(true)
        let response = null
        try {
            response = await getInterviewReportById(interviewId)
            setReport(response.interviewReport)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
        return response.interviewReport
=======
        try {
            const response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            setReport(response.interviewReport)
            return response.interviewReport
        } catch (error) {
            console.log(error)
            return null
        } finally {
            setLoading(false)
        }
    }

    const getReportById = async (id) => {
        setLoading(true)
        try {
            const response = await getInterviewReportById(id)
            setReport(response.interviewReport)
            return response.interviewReport
        } catch (error) {
            console.log(error)
            return null
        } finally {
            setLoading(false)
        }
>>>>>>> e6670c919facb2cd4ed3093e7f9f106e8ea41cd9
    }

    const getReports = async () => {
        setLoading(true)
<<<<<<< HEAD
        let response = null
        try {
            response = await getAllInterviewReports()
            setReports(response.interviewReports)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }

        return response.interviewReports
=======
        try {
            const response = await getAllInterviewReports()
            const list = response?.interviewReports ?? []
            setReports(list)
            return list
        } catch (error) {
            console.log(error)
            setReports([])
            return []
        } finally {
            setLoading(false)
        }
>>>>>>> e6670c919facb2cd4ed3093e7f9f106e8ea41cd9
    }

    const getResumePdf = async (interviewReportId) => {
        setLoading(true)
<<<<<<< HEAD
        let response = null
        try {
            response = await generateResumePdf({ interviewReportId })
            const url = window.URL.createObjectURL(new Blob([ response ], { type: "application/pdf" }))
=======
        try {
            const response = await generateResumePdf({ interviewReportId })
            const url = window.URL.createObjectURL(new Blob([response], { type: "application/pdf" }))
>>>>>>> e6670c919facb2cd4ed3093e7f9f106e8ea41cd9
            const link = document.createElement("a")
            link.href = url
            link.setAttribute("download", `resume_${interviewReportId}.pdf`)
            document.body.appendChild(link)
            link.click()
<<<<<<< HEAD
        }
        catch (error) {
=======
            link.remove()
            window.URL.revokeObjectURL(url)
        } catch (error) {
>>>>>>> e6670c919facb2cd4ed3093e7f9f106e8ea41cd9
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
<<<<<<< HEAD
=======
        if (authLoading || !user) return // wait for login check, skip if logged out

>>>>>>> e6670c919facb2cd4ed3093e7f9f106e8ea41cd9
        if (interviewId) {
            getReportById(interviewId)
        } else {
            getReports()
        }
<<<<<<< HEAD
    }, [ interviewId ])

    return { loading, report, reports, generateReport, getReportById, getReports, getResumePdf }

=======
    }, [interviewId, user, authLoading])

    return { loading, report, reports, generateReport, getReportById, getReports, getResumePdf }
>>>>>>> e6670c919facb2cd4ed3093e7f9f106e8ea41cd9
}