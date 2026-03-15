export type SubjectCode = '32403' | '32405' | '32406'
export type SubjectName = 'Literacy Reading' | 'Literacy Writing' | 'Numeracy'
export type PaperType = 'exam' | 'schedule' | 'report' | 'exemplar' | 'specs'

export interface Paper {
  id: string
  subject: SubjectCode
  subjectName: SubjectName
  year: number
  type: PaperType
  label: string
  filename: string
  path: string
  hasQuiz?: boolean
  quizId?: string
}

export const papers: Paper[] = [
  {
    "id": "32403-2021-litr-32403-assessment-report-2021",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2021,
    "type": "report",
    "label": "2021 Assessment Report",
    "filename": "LitR-32403-Assessment-Report-2021.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2021/LitR-32403-Assessment-Report-2021.pdf"
  },
  {
    "id": "32403-2022-litnum-interim-assessment-report-2022",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2022,
    "type": "report",
    "label": "2022 Interim Report",
    "filename": "LitNum-Interim-Assessment-Report-2022.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2022/LitNum-Interim-Assessment-Report-2022.pdf"
  },
  {
    "id": "32403-2022-litr-32403-assessment-event-1-questions-public-2022",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2022,
    "type": "exam",
    "label": "2022 Event 1",
    "filename": "LitR-32403-Assessment-Event-1-Questions-Public-2022.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2022/LitR-32403-Assessment-Event-1-Questions-Public-2022.pdf",
    "hasQuiz": true,
    "quizId": "32403-2022-e1"
  },
  {
    "id": "32403-2022-litr-32403-assessment-event-2-questions-public-2022",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2022,
    "type": "exam",
    "label": "2022 Event 2",
    "filename": "LitR-32403-Assessment-Event-2-Questions-Public-2022.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2022/LitR-32403-Assessment-Event-2-Questions-Public-2022.pdf"
  },
  {
    "id": "32403-2022-litr-32403-assessment-specifications-2022",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2022,
    "type": "specs",
    "label": "2022 Specifications",
    "filename": "LitR-32403-Assessment-Specifications-2022.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2022/LitR-32403-Assessment-Specifications-2022.pdf"
  },
  {
    "id": "32403-2022-litr-32403-full-assessment-report-2022",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2022,
    "type": "report",
    "label": "2022 Assessment Report",
    "filename": "LitR-32403-Full-Assessment-Report-2022.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2022/LitR-32403-Full-Assessment-Report-2022.pdf"
  },
  {
    "id": "32403-2022-litr-32403-marking-schedule-2022",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2022,
    "type": "schedule",
    "label": "2022 Answer Schedule",
    "filename": "LitR-32403-Marking-Schedule-2022.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2022/LitR-32403-Marking-Schedule-2022.pdf"
  },
  {
    "id": "32403-2022-literacy-reading-marking-schedule-assessment-event-2-term3",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2022,
    "type": "schedule",
    "label": "2022 Event 2",
    "filename": "Literacy-Reading-marking-schedule-assessment-event-2-term3.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2022/Literacy-Reading-marking-schedule-assessment-event-2-term3.pdf"
  },
  {
    "id": "32403-2023-litnum-interim-assessment-report-2023",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2023,
    "type": "report",
    "label": "2023 Interim Report",
    "filename": "LitNum-Interim-Assessment-Report-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2023/LitNum-Interim-Assessment-Report-2023.pdf"
  },
  {
    "id": "32403-2023-litr-32403-assessment-event-1-marking-schedule-2023",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2023,
    "type": "schedule",
    "label": "2023 Event 1",
    "filename": "LitR-32403-Assessment-Event-1-Marking-Schedule-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2023/LitR-32403-Assessment-Event-1-Marking-Schedule-2023.pdf"
  },
  {
    "id": "32403-2023-litr-32403-assessment-event-1-questions-public-2023",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2023,
    "type": "exam",
    "label": "2023 Event 1",
    "filename": "LitR-32403-Assessment-Event-1-Questions-Public-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2023/LitR-32403-Assessment-Event-1-Questions-Public-2023.pdf"
  },
  {
    "id": "32403-2023-litr-32403-assessment-event-2-marking-schedule-2023",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2023,
    "type": "schedule",
    "label": "2023 Event 2",
    "filename": "LitR-32403-Assessment-Event-2-Marking-Schedule-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2023/LitR-32403-Assessment-Event-2-Marking-Schedule-2023.pdf"
  },
  {
    "id": "32403-2023-litr-32403-assessment-event-2-questions-public-2023",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2023,
    "type": "exam",
    "label": "2023 Event 2",
    "filename": "LitR-32403-Assessment-Event-2-Questions-Public-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2023/LitR-32403-Assessment-Event-2-Questions-Public-2023.pdf"
  },
  {
    "id": "32403-2023-litr-32403-assessment-specifications-2023",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2023,
    "type": "specs",
    "label": "2023 Specifications",
    "filename": "LitR-32403-Assessment-Specifications-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2023/LitR-32403-Assessment-Specifications-2023.pdf"
  },
  {
    "id": "32403-2023-literacy-assessment-report-2023",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2023,
    "type": "report",
    "label": "2023 Assessment Report",
    "filename": "Literacy-Assessment-Report-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2023/Literacy-Assessment-Report-2023.pdf"
  },
  {
    "id": "32403-2024-32403-literacy-reading-english-exam-2024",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2024,
    "type": "exam",
    "label": "2024",
    "filename": "32403-Literacy-Reading-English-exam-2024.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2024/32403-Literacy-Reading-English-exam-2024.pdf"
  },
  {
    "id": "32403-2024-32403-and-32405-ncea-interim-assessment-report-2024",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2024,
    "type": "report",
    "label": "2024 Interim Report",
    "filename": "32403-and-32405-NCEA-interim-assessment-report-2024.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2024/32403-and-32405-NCEA-interim-assessment-report-2024.pdf"
  },
  {
    "id": "32403-2024-32403-report-2024",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2024,
    "type": "report",
    "label": "2024 Assessment Report",
    "filename": "32403-report-2024.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2024/32403-report-2024.pdf"
  },
  {
    "id": "32403-2024-32403b-ass-2024",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2024,
    "type": "schedule",
    "label": "2024 Answer Schedule",
    "filename": "32403B_ass_2024.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2024/32403B_ass_2024.pdf"
  },
  {
    "id": "32403-2024-literacy-reading-assessment-event-1-term-2-assessment-schedule",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2024,
    "type": "schedule",
    "label": "2024 Event 1",
    "filename": "Literacy-Reading-assessment-event-1-term-2-assessment-schedule.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2024/Literacy-Reading-assessment-event-1-term-2-assessment-schedule.pdf"
  },
  {
    "id": "32403-2024-literacy-reading-assessment-event-2-english-assessment-paper",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2024,
    "type": "exam",
    "label": "2024 Event 2",
    "filename": "Literacy-Reading-assessment-event-2-English-assessment-paper.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2024/Literacy-Reading-assessment-event-2-English-assessment-paper.pdf"
  },
  {
    "id": "32403-2025-32403-event-2-week-1-schedule-2025-v2",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2025,
    "type": "schedule",
    "label": "2025 Event 2 Week 1",
    "filename": "32403-event-2-week-1-schedule-2025-v2.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2025/32403-event-2-week-1-schedule-2025-v2.pdf"
  },
  {
    "id": "32403-2025-32403-event-2-week-2-schedule-2025-v2",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2025,
    "type": "schedule",
    "label": "2025 Event 2 Week 2",
    "filename": "32403-event-2-week-2-schedule-2025-v2.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2025/32403-event-2-week-2-schedule-2025-v2.pdf"
  },
  {
    "id": "32403-2025-32403a-1-reading-exam-2025",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2025,
    "type": "exam",
    "label": "2025 Event 1 Week 1",
    "filename": "32403A-1-reading-exam-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2025/32403A-1-reading-exam-2025.pdf"
  },
  {
    "id": "32403-2025-32403a-2-reading-exam-2025",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2025,
    "type": "exam",
    "label": "2025 Event 1 Week 2",
    "filename": "32403A-2-reading-exam-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2025/32403A-2-reading-exam-2025.pdf"
  },
  {
    "id": "32403-2025-32403b-1-exm-2025",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2025,
    "type": "exam",
    "label": "2025 Event 2 Week 1",
    "filename": "32403B-1-exm-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2025/32403B-1-exm-2025.pdf"
  },
  {
    "id": "32403-2025-32403b-2-exm-2025",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2025,
    "type": "exam",
    "label": "2025 Event 2 Week 2",
    "filename": "32403B-2-exm-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2025/32403B-2-exm-2025.pdf"
  },
  {
    "id": "32403-2025-ln-literacy-report-2025",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2025,
    "type": "report",
    "label": "2025 Assessment Report",
    "filename": "LN-Literacy-report-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2025/LN-Literacy-report-2025.pdf"
  },
  {
    "id": "32403-2025-literacy-reading-32403-assessment-schedule-event-1-2025",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2025,
    "type": "schedule",
    "label": "2025 Event 1",
    "filename": "Literacy-Reading-32403-assessment-schedule-event-1-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2025/Literacy-Reading-32403-assessment-schedule-event-1-2025.pdf"
  },
  {
    "id": "32403-2025-literacy-reading-32403-assessment-schedule-event-2-2025",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2025,
    "type": "schedule",
    "label": "2025 Event 2",
    "filename": "Literacy-Reading-32403-assessment-schedule-event-2-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2025/Literacy-Reading-32403-assessment-schedule-event-2-2025.pdf"
  },
  {
    "id": "32403-2025-literacy-reading-32403-interim-assessment-report-2025",
    "subject": "32403",
    "subjectName": "Literacy Reading",
    "year": 2025,
    "type": "report",
    "label": "2025 Interim Report",
    "filename": "Literacy-Reading-32403-interim-assessment-report-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32403-literacy-reading/2025/Literacy-Reading-32403-interim-assessment-report-2025.pdf"
  },
  {
    "id": "32405-2021-litw-32405-assessment-report-2021",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2021,
    "type": "report",
    "label": "2021 Assessment Report",
    "filename": "LitW-32405-Assessment-Report-2021.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2021/LitW-32405-Assessment-Report-2021.pdf"
  },
  {
    "id": "32405-2022-litnum-interim-assessment-report-2022",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2022,
    "type": "report",
    "label": "2022 Interim Report",
    "filename": "LitNum-Interim-Assessment-Report-2022.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2022/LitNum-Interim-Assessment-Report-2022.pdf"
  },
  {
    "id": "32405-2022-litw-32405-assessment-event-1-marking-schedule-2022",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2022,
    "type": "schedule",
    "label": "2022 Event 1",
    "filename": "LitW-32405-Assessment-Event-1-Marking-Schedule-2022.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2022/LitW-32405-Assessment-Event-1-Marking-Schedule-2022.pdf"
  },
  {
    "id": "32405-2022-litw-32405-assessment-event-1-questions-public-2022",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2022,
    "type": "exam",
    "label": "2022 Event 1",
    "filename": "LitW-32405-Assessment-Event-1-Questions-Public-2022.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2022/LitW-32405-Assessment-Event-1-Questions-Public-2022.pdf",
    "hasQuiz": true,
    "quizId": "32405-2022-e1"
  },
  {
    "id": "32405-2022-litw-32405-assessment-event-2-questions-public-2022",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2022,
    "type": "exam",
    "label": "2022 Event 2",
    "filename": "LitW-32405-Assessment-Event-2-Questions-Public-2022.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2022/LitW-32405-Assessment-Event-2-Questions-Public-2022.pdf",
    "hasQuiz": true,
    "quizId": "32405-2022-e2"
  },
  {
    "id": "32405-2022-litw-32405-assessment-specifications-2022",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2022,
    "type": "specs",
    "label": "2022 Specifications",
    "filename": "LitW-32405-Assessment-Specifications-2022.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2022/LitW-32405-Assessment-Specifications-2022.pdf"
  },
  {
    "id": "32405-2022-litw-32405-exemplars-2022",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2022,
    "type": "exemplar",
    "label": "2022 Exemplars",
    "filename": "LitW-32405-Exemplars-2022.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2022/LitW-32405-Exemplars-2022.pdf"
  },
  {
    "id": "32405-2022-litw-32405-full-assessment-report-2022",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2022,
    "type": "report",
    "label": "2022 Assessment Report",
    "filename": "LitW-32405-Full-Assessment-Report-2022.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2022/LitW-32405-Full-Assessment-Report-2022.pdf"
  },
  {
    "id": "32405-2023-litnum-interim-assessment-report-2023",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2023,
    "type": "report",
    "label": "2023 Interim Report",
    "filename": "LitNum-Interim-Assessment-Report-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2023/LitNum-Interim-Assessment-Report-2023.pdf"
  },
  {
    "id": "32405-2023-litw-32405-assessment-event-1-assessment-schedule-2024",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2023,
    "type": "schedule",
    "label": "2023 Event 1",
    "filename": "LitW-32405-Assessment-Event-1-Assessment-Schedule-2024.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2023/LitW-32405-Assessment-Event-1-Assessment-Schedule-2024.pdf"
  },
  {
    "id": "32405-2023-litw-32405-assessment-event-1-questions-public-2023",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2023,
    "type": "exam",
    "label": "2023 Event 1",
    "filename": "LitW-32405-Assessment-Event-1-Questions-Public-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2023/LitW-32405-Assessment-Event-1-Questions-Public-2023.pdf",
    "hasQuiz": true,
    "quizId": "32405-2023-e1"
  },
  {
    "id": "32405-2023-litw-32405-assessment-event-2-assessment-schedule-2023",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2023,
    "type": "schedule",
    "label": "2023 Event 2",
    "filename": "LitW-32405-Assessment-Event-2-Assessment-Schedule-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2023/LitW-32405-Assessment-Event-2-Assessment-Schedule-2023.pdf"
  },
  {
    "id": "32405-2023-litw-32405-assessment-event-2-questions-public-2023",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2023,
    "type": "exam",
    "label": "2023 Event 2",
    "filename": "LitW-32405-Assessment-Event-2-Questions-Public-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2023/LitW-32405-Assessment-Event-2-Questions-Public-2023.pdf",
    "hasQuiz": true,
    "quizId": "32405-2023-e2"
  },
  {
    "id": "32405-2023-litw-32405-exemplars-2023",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2023,
    "type": "exemplar",
    "label": "2023 Exemplars",
    "filename": "LitW-32405-Exemplars-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2023/LitW-32405-Exemplars-2023.pdf"
  },
  {
    "id": "32405-2023-literacy-assessment-report-2023",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2023,
    "type": "report",
    "label": "2023 Assessment Report",
    "filename": "Literacy-Assessment-Report-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2023/Literacy-Assessment-Report-2023.pdf"
  },
  {
    "id": "32405-2024-32403-and-32405-ncea-interim-assessment-report-2024",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2024,
    "type": "report",
    "label": "2024 Interim Report",
    "filename": "32403-and-32405-NCEA-interim-assessment-report-2024.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2024/32403-and-32405-NCEA-interim-assessment-report-2024.pdf"
  },
  {
    "id": "32405-2024-32403-report-2024",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2024,
    "type": "report",
    "label": "2024 Assessment Report",
    "filename": "32403-report-2024.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2024/32403-report-2024.pdf"
  },
  {
    "id": "32405-2024-32405-literacy-writing-english-exam-first-assessment-2024",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2024,
    "type": "exam",
    "label": "2024",
    "filename": "32405-Literacy-Writing-English-exam-first-assessment-2024.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2024/32405-Literacy-Writing-English-exam-first-assessment-2024.pdf"
  },
  {
    "id": "32405-2024-32405-literacy-writing-english-exam-second-assessment-2024",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2024,
    "type": "exam",
    "label": "2024",
    "filename": "32405-Literacy-Writing-English-exam-second-assessment-2024.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2024/32405-Literacy-Writing-English-exam-second-assessment-2024.pdf"
  },
  {
    "id": "32405-2024-32405-exp-2024",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2024,
    "type": "exemplar",
    "label": "2024 Exemplars",
    "filename": "32405-exp-2024.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2024/32405-exp-2024.pdf"
  },
  {
    "id": "32405-2024-32405b-ass-2024",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2024,
    "type": "schedule",
    "label": "2024 Answer Schedule",
    "filename": "32405B_ass_2024.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2024/32405B_ass_2024.pdf"
  },
  {
    "id": "32405-2024-literacy-writing-assessment-event-1-term-2-assessment-schedule",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2024,
    "type": "schedule",
    "label": "2024 Event 1",
    "filename": "Literacy-Writing-assessment-event-1-term-2-assessment-schedule.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2024/Literacy-Writing-assessment-event-1-term-2-assessment-schedule.pdf"
  },
  {
    "id": "32405-2024-literacy-writing-assessment-event-2-week-1-english-assessment-paper",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2024,
    "type": "exam",
    "label": "2024 Event 2 Week 1",
    "filename": "Literacy-Writing-assessment-event-2-week-1-English-assessment-paper.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2024/Literacy-Writing-assessment-event-2-week-1-English-assessment-paper.pdf"
  },
  {
    "id": "32405-2024-literacy-writing-assessment-event-2-week-2-english-assessment-paper",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2024,
    "type": "exam",
    "label": "2024 Event 2 Week 2",
    "filename": "Literacy-Writing-assessment-event-2-week-2-English-assessment-paper.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2024/Literacy-Writing-assessment-event-2-week-2-English-assessment-paper.pdf"
  },
  {
    "id": "32405-2025-32405-event-2-week-1-schedule-2025",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2025,
    "type": "schedule",
    "label": "2025 Event 2 Week 1",
    "filename": "32405-event-2-week-1-schedule-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2025/32405-event-2-week-1-schedule-2025.pdf"
  },
  {
    "id": "32405-2025-32405-event-2-week-2-schedule-2025",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2025,
    "type": "schedule",
    "label": "2025 Event 2 Week 2",
    "filename": "32405-event-2-week-2-schedule-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2025/32405-event-2-week-2-schedule-2025.pdf"
  },
  {
    "id": "32405-2025-32405a-1-writing-exam-2025",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2025,
    "type": "exam",
    "label": "2025 Event 1 Week 1",
    "filename": "32405A-1-writing-exam-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2025/32405A-1-writing-exam-2025.pdf"
  },
  {
    "id": "32405-2025-32405a-2-writing-exam-2025",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2025,
    "type": "exam",
    "label": "2025 Event 1 Week 2",
    "filename": "32405A-2-writing-exam-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2025/32405A-2-writing-exam-2025.pdf"
  },
  {
    "id": "32405-2025-32405b-1-exm-2025",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2025,
    "type": "exam",
    "label": "2025 Event 2 Week 1",
    "filename": "32405B-1-exm-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2025/32405B-1-exm-2025.pdf"
  },
  {
    "id": "32405-2025-32405b-2-exm-2025",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2025,
    "type": "exam",
    "label": "2025 Event 2 Week 2",
    "filename": "32405B-2-exm-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2025/32405B-2-exm-2025.pdf"
  },
  {
    "id": "32405-2025-ln-literacy-report-2025",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2025,
    "type": "report",
    "label": "2025 Assessment Report",
    "filename": "LN-Literacy-report-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2025/LN-Literacy-report-2025.pdf"
  },
  {
    "id": "32405-2025-literacy-writing-32405-assessment-schedule-event-1-2025",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2025,
    "type": "schedule",
    "label": "2025 Event 1",
    "filename": "Literacy-Writing-32405-assessment-schedule-event-1-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2025/Literacy-Writing-32405-assessment-schedule-event-1-2025.pdf"
  },
  {
    "id": "32405-2025-literacy-writing-32405-assessment-schedule-event-2-2025",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2025,
    "type": "schedule",
    "label": "2025 Event 2",
    "filename": "Literacy-Writing-32405-assessment-schedule-event-2-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2025/Literacy-Writing-32405-assessment-schedule-event-2-2025.pdf"
  },
  {
    "id": "32405-2025-literacy-writing-32405-interim-assessment-report-2025",
    "subject": "32405",
    "subjectName": "Literacy Writing",
    "year": 2025,
    "type": "report",
    "label": "2025 Interim Report",
    "filename": "Literacy-Writing-32405-interim-assessment-report-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32405-literacy-writing/2025/Literacy-Writing-32405-interim-assessment-report-2025.pdf"
  },
  {
    "id": "32406-2022-litnum-interim-assessment-report-2022",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2022,
    "type": "report",
    "label": "2022 Interim Report",
    "filename": "LitNum-Interim-Assessment-Report-2022.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2022/LitNum-Interim-Assessment-Report-2022.pdf"
  },
  {
    "id": "32406-2022-num-32406-assessment-event-1-marking-schedule-2022",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2022,
    "type": "schedule",
    "label": "2022 Event 1",
    "filename": "Num-32406-Assessment-Event-1-Marking-Schedule-2022.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2022/Num-32406-Assessment-Event-1-Marking-Schedule-2022.pdf"
  },
  {
    "id": "32406-2022-num-32406-assessment-event-1-questions-public-2022",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2022,
    "type": "exam",
    "label": "2022 Event 1",
    "filename": "Num-32406-Assessment-Event-1-Questions-Public-2022.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2022/Num-32406-Assessment-Event-1-Questions-Public-2022.pdf",
    "hasQuiz": true,
    "quizId": "32406-2022-e1"
  },
  {
    "id": "32406-2022-num-32406-assessment-event-2-marking-schedule",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2022,
    "type": "schedule",
    "label": "2022 Event 2",
    "filename": "Num-32406-Assessment-Event-2-Marking-Schedule.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2022/Num-32406-Assessment-Event-2-Marking-Schedule.pdf"
  },
  {
    "id": "32406-2022-num-32406-assessment-event-2-questions-public-2022",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2022,
    "type": "exam",
    "label": "2022 Event 2",
    "filename": "Num-32406-Assessment-Event-2-Questions-Public-2022.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2022/Num-32406-Assessment-Event-2-Questions-Public-2022.pdf"
  },
  {
    "id": "32406-2022-num-32406-assessment-specifications-2022",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2022,
    "type": "specs",
    "label": "2022 Specifications",
    "filename": "Num-32406-Assessment-Specifications-2022.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2022/Num-32406-Assessment-Specifications-2022.pdf"
  },
  {
    "id": "32406-2022-num-32406-outcome-3-exemplars-2022",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2022,
    "type": "exemplar",
    "label": "2022 Exemplars",
    "filename": "Num-32406-Outcome-3-Exemplars-2022.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2022/Num-32406-Outcome-3-Exemplars-2022.pdf"
  },
  {
    "id": "32406-2022-numeracy-full-assessment-report-2022",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2022,
    "type": "report",
    "label": "2022 Assessment Report",
    "filename": "Numeracy-Full-Assessment-Report-2022.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2022/Numeracy-Full-Assessment-Report-2022.pdf"
  },
  {
    "id": "32406-2023-litnum-interim-assessment-report-2023",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2023,
    "type": "report",
    "label": "2023 Interim Report",
    "filename": "LitNum-Interim-Assessment-Report-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2023/LitNum-Interim-Assessment-Report-2023.pdf"
  },
  {
    "id": "32406-2023-num-32406-assessment-event-1-marking-schedule-2023",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2023,
    "type": "schedule",
    "label": "2023 Event 1",
    "filename": "Num-32406-Assessment-Event-1-Marking-Schedule-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2023/Num-32406-Assessment-Event-1-Marking-Schedule-2023.pdf"
  },
  {
    "id": "32406-2023-num-32406-assessment-event-1-questions-public-2023",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2023,
    "type": "exam",
    "label": "2023 Event 1",
    "filename": "Num-32406-Assessment-Event-1-Questions-Public-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2023/Num-32406-Assessment-Event-1-Questions-Public-2023.pdf"
  },
  {
    "id": "32406-2023-num-32406-assessment-event-2-marking-schedule-2023",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2023,
    "type": "schedule",
    "label": "2023 Event 2",
    "filename": "Num-32406-Assessment-Event-2-Marking-Schedule-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2023/Num-32406-Assessment-Event-2-Marking-Schedule-2023.pdf"
  },
  {
    "id": "32406-2023-num-32406-assessment-event-2-questions-public-2023",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2023,
    "type": "exam",
    "label": "2023 Event 2",
    "filename": "Num-32406-Assessment-Event-2-Questions-Public-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2023/Num-32406-Assessment-Event-2-Questions-Public-2023.pdf"
  },
  {
    "id": "32406-2023-num-32406-assessment-event-2-questions-public-cook-islands-maori-2023",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2023,
    "type": "exam",
    "label": "2023 Event 2 (Te Reo Māori)",
    "filename": "Num-32406-Assessment-Event-2-Questions-Public-Cook-Islands-Maori-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2023/Num-32406-Assessment-Event-2-Questions-Public-Cook-Islands-Maori-2023.pdf"
  },
  {
    "id": "32406-2023-num-32406-assessment-event-2-questions-public-niuean-2023",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2023,
    "type": "exam",
    "label": "2023 Event 2 (Niuean)",
    "filename": "Num-32406-Assessment-Event-2-Questions-Public-Niuean-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2023/Num-32406-Assessment-Event-2-Questions-Public-Niuean-2023.pdf"
  },
  {
    "id": "32406-2023-num-32406-assessment-event-2-questions-public-te-reo-maori-2023",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2023,
    "type": "exam",
    "label": "2023 Event 2 (Te Reo Māori)",
    "filename": "Num-32406-Assessment-Event-2-Questions-Public-Te-Reo-Maori-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2023/Num-32406-Assessment-Event-2-Questions-Public-Te-Reo-Maori-2023.pdf"
  },
  {
    "id": "32406-2023-num-32406-assessment-specifications-2023",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2023,
    "type": "specs",
    "label": "2023 Specifications",
    "filename": "Num-32406-Assessment-Specifications-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2023/Num-32406-Assessment-Specifications-2023.pdf"
  },
  {
    "id": "32406-2023-num-32406-full-assessment-report-2023",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2023,
    "type": "report",
    "label": "2023 Assessment Report",
    "filename": "Num-32406-Full-Assessment-Report-2023.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2023/Num-32406-Full-Assessment-Report-2023.pdf"
  },
  {
    "id": "32406-2023-numeracy-exemplars",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2023,
    "type": "exemplar",
    "label": "2023 Exemplars",
    "filename": "Numeracy-exemplars.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2023/Numeracy-exemplars.pdf"
  },
  {
    "id": "32406-2024-32406-ncea-interim-assessment-report-2024",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2024,
    "type": "report",
    "label": "2024 Interim Report",
    "filename": "32406-NCEA-interim-assessment-report-2024.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2024/32406-NCEA-interim-assessment-report-2024.pdf"
  },
  {
    "id": "32406-2024-32406-numeracy-cook-islands-maori-exam-first-assessment-2024",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2024,
    "type": "exam",
    "label": "2024 (Te Reo Māori)",
    "filename": "32406-Numeracy-Cook-Islands-Maori-exam-first-assessment-2024.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2024/32406-Numeracy-Cook-Islands-Maori-exam-first-assessment-2024.pdf"
  },
  {
    "id": "32406-2024-32406-numeracy-english-exam-first-assessment-2024",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2024,
    "type": "exam",
    "label": "2024",
    "filename": "32406-Numeracy-English-exam-first-assessment-2024.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2024/32406-Numeracy-English-exam-first-assessment-2024.pdf"
  },
  {
    "id": "32406-2024-32406-numeracy-maori-exam-first-assessment-2024",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2024,
    "type": "exam",
    "label": "2024 (Te Reo Māori)",
    "filename": "32406-Numeracy-Maori-exam-first-assessment-2024.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2024/32406-Numeracy-Maori-exam-first-assessment-2024.pdf"
  },
  {
    "id": "32406-2024-32406-exp-2024",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2024,
    "type": "exemplar",
    "label": "2024 Exemplars",
    "filename": "32406-exp-2024.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2024/32406-exp-2024.pdf"
  },
  {
    "id": "32406-2024-32406-report-2024",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2024,
    "type": "report",
    "label": "2024 Assessment Report",
    "filename": "32406-report-2024.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2024/32406-report-2024.pdf"
  },
  {
    "id": "32406-2024-32406b-ass-2024",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2024,
    "type": "schedule",
    "label": "2024 Answer Schedule",
    "filename": "32406B-ass-2024.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2024/32406B-ass-2024.pdf"
  },
  {
    "id": "32406-2024-numeracy-assessment-event-1-term-2-assessment-schedule",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2024,
    "type": "schedule",
    "label": "2024 Event 1",
    "filename": "Numeracy-assessment-event-1-term-2-assessment-schedule.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2024/Numeracy-assessment-event-1-term-2-assessment-schedule.pdf"
  },
  {
    "id": "32406-2024-numeracy-assessment-event-2-cook-islands-maori-assessment-paper",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2024,
    "type": "exam",
    "label": "2024 Event 2 (Te Reo Māori)",
    "filename": "Numeracy-assessment-event-2-Cook-Islands-Maori-assessment-paper.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2024/Numeracy-assessment-event-2-Cook-Islands-Maori-assessment-paper.pdf"
  },
  {
    "id": "32406-2024-numeracy-assessment-event-2-english-assessment-paper",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2024,
    "type": "exam",
    "label": "2024 Event 2",
    "filename": "Numeracy-assessment-event-2-English-assessment-paper.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2024/Numeracy-assessment-event-2-English-assessment-paper.pdf"
  },
  {
    "id": "32406-2024-numeracy-assessment-event-2-maori-assessment-paper",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2024,
    "type": "exam",
    "label": "2024 Event 2 (Te Reo Māori)",
    "filename": "Numeracy-assessment-event-2-Maori-assessment-paper.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2024/Numeracy-assessment-event-2-Maori-assessment-paper.pdf"
  },
  {
    "id": "32406-2024-numeracy-assessment-event-2-niuean-assessment-paper",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2024,
    "type": "exam",
    "label": "2024 Event 2 (Niuean)",
    "filename": "Numeracy-assessment-event-2-Niuean-assessment-paper.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2024/Numeracy-assessment-event-2-Niuean-assessment-paper.pdf"
  },
  {
    "id": "32406-2024-numeracy-assessment-event-2-tokelaun-assessment-paper",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2024,
    "type": "exam",
    "label": "2024 Event 2 (Tokelauan)",
    "filename": "Numeracy-assessment-event-2-Tokelaun-assessment-paper.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2024/Numeracy-assessment-event-2-Tokelaun-assessment-paper.pdf"
  },
  {
    "id": "32406-2025-32406-event-2-week-1-schedule-2025-v2",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2025,
    "type": "schedule",
    "label": "2025 Event 2 Week 1",
    "filename": "32406-event-2-week-1-schedule-2025-v2.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2025/32406-event-2-week-1-schedule-2025-v2.pdf"
  },
  {
    "id": "32406-2025-32406-event-2-week-2-schedule-2025",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2025,
    "type": "schedule",
    "label": "2025 Event 2 Week 2",
    "filename": "32406-event-2-week-2-schedule-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2025/32406-event-2-week-2-schedule-2025.pdf"
  },
  {
    "id": "32406-2025-32406a-1-cook-island-numeracy-exam-2025",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2025,
    "type": "exam",
    "label": "2025 Event 1 Week 1 (Cook Islands Māori)",
    "filename": "32406A-1-cook-island-numeracy-exam-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2025/32406A-1-cook-island-numeracy-exam-2025.pdf"
  },
  {
    "id": "32406-2025-32406a-1-english-numeracy-exam-2025",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2025,
    "type": "exam",
    "label": "2025 Event 1 Week 1",
    "filename": "32406A-1-english-numeracy-exam-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2025/32406A-1-english-numeracy-exam-2025.pdf"
  },
  {
    "id": "32406-2025-32406a-1-maori-numeracy-exam-2025",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2025,
    "type": "exam",
    "label": "2025 Event 1 Week 1 (Te Reo Māori)",
    "filename": "32406A-1-maori-numeracy-exam-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2025/32406A-1-maori-numeracy-exam-2025.pdf"
  },
  {
    "id": "32406-2025-32406a-2-english-numeracy-exam-2025",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2025,
    "type": "exam",
    "label": "2025 Event 1 Week 2",
    "filename": "32406A-2-english-numeracy-exam-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2025/32406A-2-english-numeracy-exam-2025.pdf"
  },
  {
    "id": "32406-2025-32406a-2-maori-numeracy-exam-2025",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2025,
    "type": "exam",
    "label": "2025 Event 1 Week 2 (Te Reo Māori)",
    "filename": "32406A-2-maori-numeracy-exam-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2025/32406A-2-maori-numeracy-exam-2025.pdf"
  },
  {
    "id": "32406-2025-32406a-2-niue-numeracy-exam-2025",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2025,
    "type": "exam",
    "label": "2025 Event 1 Week 2 (Niuean)",
    "filename": "32406A-2-niue-numeracy-exam-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2025/32406A-2-niue-numeracy-exam-2025.pdf"
  },
  {
    "id": "32406-2025-32406b-1-exm-2025",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2025,
    "type": "exam",
    "label": "2025 Event 2 Week 1",
    "filename": "32406B-1-exm-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2025/32406B-1-exm-2025.pdf"
  },
  {
    "id": "32406-2025-32406b-1-mex-2025",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2025,
    "type": "exam",
    "label": "2025 Event 2 Week 1 (Te Reo Māori)",
    "filename": "32406B-1-mex-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2025/32406B-1-mex-2025.pdf"
  },
  {
    "id": "32406-2025-32406b-2-cex-2025",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2025,
    "type": "exam",
    "label": "2025 Event 2 Week 2 (Cook Islands Māori)",
    "filename": "32406B-2-cex-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2025/32406B-2-cex-2025.pdf"
  },
  {
    "id": "32406-2025-32406b-2-exm-2025",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2025,
    "type": "exam",
    "label": "2025 Event 2 Week 2",
    "filename": "32406B-2-exm-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2025/32406B-2-exm-2025.pdf"
  },
  {
    "id": "32406-2025-32406b-2-mex-2025",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2025,
    "type": "exam",
    "label": "2025 Event 2 Week 2 (Te Reo Māori)",
    "filename": "32406B-2-mex-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2025/32406B-2-mex-2025.pdf"
  },
  {
    "id": "32406-2025-32406b-2-nex-2025",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2025,
    "type": "exam",
    "label": "2025 Event 2 Week 2 (Niuean)",
    "filename": "32406B-2-nex-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2025/32406B-2-nex-2025.pdf"
  },
  {
    "id": "32406-2025-ln-numeracy-report-2025",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2025,
    "type": "report",
    "label": "2025 Assessment Report",
    "filename": "LN-Numeracy-report-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2025/LN-Numeracy-report-2025.pdf"
  },
  {
    "id": "32406-2025-numeracy-32406-assessment-schedule-event-1-2025",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2025,
    "type": "schedule",
    "label": "2025 Event 1",
    "filename": "Numeracy-32406-assessment-schedule-event-1-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2025/Numeracy-32406-assessment-schedule-event-1-2025.pdf"
  },
  {
    "id": "32406-2025-numeracy-32406-assessment-schedule-event-2-2025",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2025,
    "type": "schedule",
    "label": "2025 Event 2",
    "filename": "Numeracy-32406-assessment-schedule-event-2-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2025/Numeracy-32406-assessment-schedule-event-2-2025.pdf"
  },
  {
    "id": "32406-2025-numeracy-32406-interim-assessment-report-2025",
    "subject": "32406",
    "subjectName": "Numeracy",
    "year": 2025,
    "type": "report",
    "label": "2025 Interim Report",
    "filename": "Numeracy-32406-interim-assessment-report-2025.pdf",
    "path": "/caa-exam-prep/pdfs/32406-numeracy/2025/Numeracy-32406-interim-assessment-report-2025.pdf"
  }
]
