#!/bin/bash
BASE="https://www2.nzqa.govt.nz"
OUT="$HOME/caa-exam-prep/pdfs"

download() {
  local url="$BASE$1"
  local dest="$OUT/$2/$(basename $1)"
  if [ -f "$dest" ]; then
    echo "SKIP: $dest"
  else
    echo "DL: $dest"
    curl -sSL --retry 3 -o "$dest" "$url" && echo "OK" || echo "FAIL: $url"
  fi
}

# ──────────────────────────────────────────────
# 32403 - Literacy Reading
# ──────────────────────────────────────────────

# 2025
download /assets/NCEA/LitNum/2025-exams-and-reports/32403A-1-reading-exam-2025.pdf 32403-literacy-reading/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/32403A-2-reading-exam-2025.pdf 32403-literacy-reading/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/Literacy-Reading-32403-assessment-schedule-event-1-2025.pdf 32403-literacy-reading/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/Literacy-Reading-32403-assessment-schedule-event-2-2025.pdf 32403-literacy-reading/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/Literacy-Reading-32403-interim-assessment-report-2025.pdf 32403-literacy-reading/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/Event-2/32403B-1-exm-2025.pdf 32403-literacy-reading/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/Event-2/32403B-2-exm-2025.pdf 32403-literacy-reading/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/LN-Literacy-report-2025.pdf 32403-literacy-reading/2025
download /assets/Uploads/32403-event-2-week-1-schedule-2025-v2.pdf 32403-literacy-reading/2025
download /assets/Uploads/32403-event-2-week-2-schedule-2025-v2.pdf 32403-literacy-reading/2025

# 2024
download /assets/NCEA/LitNum/2024-exams-and-reports/32403-and-32405-NCEA-interim-assessment-report-2024.pdf 32403-literacy-reading/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/Literacy-Reading-assessment-event-1-term-2-assessment-schedule.pdf 32403-literacy-reading/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/32403-Literacy-Reading-English-exam-2024.pdf 32403-literacy-reading/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/Literacy-Reading-assessment-event-2-English-assessment-paper.pdf 32403-literacy-reading/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/32403-report-2024.pdf 32403-literacy-reading/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/32403B_ass_2024.pdf 32403-literacy-reading/2024

# 2023
download /assets/NCEA/LitNum/Assessment-resources/32403/LitR-32403-Assessment-Event-2-Questions-Public-2023.pdf 32403-literacy-reading/2023
download /assets/NCEA/LitNum/Assessment-resources/LitNum-Interim-Assessment-Report-2023.pdf 32403-literacy-reading/2023
download /assets/NCEA/LitNum/Assessment-resources/32403/LitR-32403-Assessment-Event-2-Marking-Schedule-2023.pdf 32403-literacy-reading/2023
download /assets/NCEA/LitNum/Assessment-resources/32403/LitR-32403-Assessment-Event-1-Questions-Public-2023.pdf 32403-literacy-reading/2023
download /assets/NCEA/LitNum/Assessment-resources/32403/LitR-32403-Assessment-Event-1-Marking-Schedule-2023.pdf 32403-literacy-reading/2023
download /assets/NCEA/LitNum/2023-exams-and-reports/Literacy-Assessment-Report-2023.pdf 32403-literacy-reading/2023
download /assets/NCEA/LitNum/Assessment-resources/32403/LitR-32403-Assessment-Specifications-2023.pdf 32403-literacy-reading/2023

# 2022
download /assets/NCEA/LitNum/Assessment-resources/32403/LitR-32403-Full-Assessment-Report-2022.pdf 32403-literacy-reading/2022
download /assets/NCEA/LitNum/Assessment-resources/32403/LitR-32403-Assessment-Event-2-Questions-Public-2022.pdf 32403-literacy-reading/2022
download /assets/NCEA/LitNum/Assessment-resources/32403/LitR-32403-Marking-Schedule-2022.pdf 32403-literacy-reading/2022
download /assets/NCEA/LitNum/Assessment-resources/32403/LitR-32403-Assessment-Event-1-Questions-Public-2022.pdf 32403-literacy-reading/2022
download /assets/NCEA/LitNum/Assessment-resources/32403/LitR-32403-Assessment-Specifications-2022.pdf 32403-literacy-reading/2022
download /assets/NCEA/LitNum/Assessment-resources/LitNum-Interim-Assessment-Report-2022.pdf 32403-literacy-reading/2022
download /assets/NCEA/LitNum/Assessment-resources/32403/Literacy-Reading-marking-schedule-assessment-event-2-term3.pdf 32403-literacy-reading/2022

# 2021
download /assets/NCEA/LitNum/Assessment-resources/32403/LitR-32403-Assessment-Report-2021.pdf 32403-literacy-reading/2021

# ──────────────────────────────────────────────
# 32405 - Literacy Writing
# ──────────────────────────────────────────────

# 2025
download /assets/NCEA/LitNum/2025-exams-and-reports/32405A-1-writing-exam-2025.pdf 32405-literacy-writing/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/32405A-2-writing-exam-2025.pdf 32405-literacy-writing/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/Literacy-Writing-32405-assessment-schedule-event-1-2025.pdf 32405-literacy-writing/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/Literacy-Writing-32405-assessment-schedule-event-2-2025.pdf 32405-literacy-writing/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/Literacy-Writing-32405-interim-assessment-report-2025.pdf 32405-literacy-writing/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/Event-2/32405B-1-exm-2025.pdf 32405-literacy-writing/2025
download /assets/Uploads/32405B-2-exm-2025.pdf 32405-literacy-writing/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/LN-Literacy-report-2025.pdf 32405-literacy-writing/2025
download /assets/Uploads/32405-event-2-week-1-schedule-2025.pdf 32405-literacy-writing/2025
download /assets/Uploads/32405-event-2-week-2-schedule-2025.pdf 32405-literacy-writing/2025

# 2024
download /assets/NCEA/LitNum/2024-exams-and-reports/32403-and-32405-NCEA-interim-assessment-report-2024.pdf 32405-literacy-writing/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/Literacy-Writing-assessment-event-1-term-2-assessment-schedule.pdf 32405-literacy-writing/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/32405-Literacy-Writing-English-exam-first-assessment-2024.pdf 32405-literacy-writing/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/32405-Literacy-Writing-English-exam-second-assessment-2024.pdf 32405-literacy-writing/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/Literacy-Writing-assessment-event-2-week-1-English-assessment-paper.pdf 32405-literacy-writing/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/Literacy-Writing-assessment-event-2-week-2-English-assessment-paper.pdf 32405-literacy-writing/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/32403-report-2024.pdf 32405-literacy-writing/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/32405B_ass_2024.pdf 32405-literacy-writing/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/32405-exp-2024.pdf 32405-literacy-writing/2024

# 2023
download /assets/NCEA/LitNum/Assessment-resources/LitNum-Interim-Assessment-Report-2023.pdf 32405-literacy-writing/2023
download /assets/NCEA/LitNum/2023-exams-and-reports/Literacy-Assessment-Report-2023.pdf 32405-literacy-writing/2023
download /assets/NCEA/LitNum/Assessment-resources/32405/LitW-32405-Assessment-Event-2-Assessment-Schedule-2023.pdf 32405-literacy-writing/2023
download /assets/NCEA/LitNum/2023-exams-and-reports/LitW-32405-Assessment-Event-2-Questions-Public-2023.pdf 32405-literacy-writing/2023
download /assets/NCEA/LitNum/Assessment-resources/32405/LitW-32405-Assessment-Event-1-Questions-Public-2023.pdf 32405-literacy-writing/2023
download /assets/NCEA/LitNum/Assessment-resources/32405/LitW-32405-Assessment-Event-1-Assessment-Schedule-2024.pdf 32405-literacy-writing/2023
download /assets/NCEA/LitNum/Assessment-resources/32405/LitW-32405-Exemplars-2023.pdf 32405-literacy-writing/2023

# 2022
download /assets/NCEA/LitNum/Assessment-resources/LitNum-Interim-Assessment-Report-2022.pdf 32405-literacy-writing/2022
download /assets/NCEA/LitNum/Assessment-resources/32405/LitW-32405-Assessment-Event-2-Questions-Public-2022.pdf 32405-literacy-writing/2022
download /assets/NCEA/LitNum/Assessment-resources/32405/LitW-32405-Full-Assessment-Report-2022.pdf 32405-literacy-writing/2022
download /assets/NCEA/LitNum/Assessment-resources/32405/LitW-32405-Assessment-Event-1-Marking-Schedule-2022.pdf 32405-literacy-writing/2022
download /assets/NCEA/LitNum/Assessment-resources/32405/LitW-32405-Assessment-Event-1-Questions-Public-2022.pdf 32405-literacy-writing/2022
download /assets/NCEA/LitNum/Assessment-resources/32405/LitW-32405-Exemplars-2022.pdf 32405-literacy-writing/2022
download /assets/NCEA/LitNum/Assessment-resources/32405/LitW-32405-Assessment-Specifications-2022.pdf 32405-literacy-writing/2022

# 2021
download /assets/NCEA/LitNum/Assessment-resources/32405/LitW-32405-Assessment-Report-2021.pdf 32405-literacy-writing/2021

# ──────────────────────────────────────────────
# 32406 - Numeracy
# ──────────────────────────────────────────────

# 2025
download /assets/Uploads/32406B-1-exm-2025.pdf 32406-numeracy/2025
download /assets/Uploads/32406-event-2-week-2-schedule-2025.pdf 32406-numeracy/2025
download /assets/Uploads/32406-event-2-week-1-schedule-2025-v2.pdf 32406-numeracy/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/LN-Numeracy-report-2025.pdf 32406-numeracy/2025
download /assets/Uploads/32406B-2-nex-2025.pdf 32406-numeracy/2025
download /assets/Uploads/32406B-2-mex-2025.pdf 32406-numeracy/2025
download /assets/Uploads/32406B-2-exm-2025.pdf 32406-numeracy/2025
download /assets/Uploads/32406B-2-cex-2025.pdf 32406-numeracy/2025
download /assets/Uploads/32406B-1-mex-2025.pdf 32406-numeracy/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/32406A-1-cook-island-numeracy-exam-2025.pdf 32406-numeracy/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/Numeracy-32406-interim-assessment-report-2025.pdf 32406-numeracy/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/Numeracy-32406-assessment-schedule-event-2-2025.pdf 32406-numeracy/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/32406A-2-niue-numeracy-exam-2025.pdf 32406-numeracy/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/32406A-1-english-numeracy-exam-2025.pdf 32406-numeracy/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/Numeracy-32406-assessment-schedule-event-1-2025.pdf 32406-numeracy/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/32406A-2-maori-numeracy-exam-2025.pdf 32406-numeracy/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/32406A-2-english-numeracy-exam-2025.pdf 32406-numeracy/2025
download /assets/NCEA/LitNum/2025-exams-and-reports/32406A-1-maori-numeracy-exam-2025.pdf 32406-numeracy/2025

# 2024
download /assets/NCEA/LitNum/2024-exams-and-reports/32406-NCEA-interim-assessment-report-2024.pdf 32406-numeracy/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/Numeracy-assessment-event-1-term-2-assessment-schedule.pdf 32406-numeracy/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/32406-Numeracy-Cook-Islands-Maori-exam-first-assessment-2024.pdf 32406-numeracy/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/32406-Numeracy-English-exam-first-assessment-2024.pdf 32406-numeracy/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/32406-Numeracy-Maori-exam-first-assessment-2024.pdf 32406-numeracy/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/Numeracy-assessment-event-2-Cook-Islands-Maori-assessment-paper.pdf 32406-numeracy/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/Numeracy-assessment-event-2-English-assessment-paper.pdf 32406-numeracy/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/Numeracy-assessment-event-2-Maori-assessment-paper.pdf 32406-numeracy/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/Numeracy-assessment-event-2-Niuean-assessment-paper.pdf 32406-numeracy/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/Numeracy-assessment-event-2-Tokelaun-assessment-paper.pdf 32406-numeracy/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/32406-report-2024.pdf 32406-numeracy/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/32406B-ass-2024.pdf 32406-numeracy/2024
download /assets/NCEA/LitNum/2024-exams-and-reports/32406-exp-2024.pdf 32406-numeracy/2024

# 2023
download /assets/NCEA/LitNum/Assessment-resources/32406/Num-32406-Assessment-Specifications-2023.pdf 32406-numeracy/2023
download /assets/NCEA/LitNum/Assessment-resources/32406/Num-32406-Assessment-Event-2-Questions-Public-2023.pdf 32406-numeracy/2023
download /assets/NCEA/LitNum/Assessment-resources/32406/Num-32406-Assessment-Event-2-Questions-Public-Cook-Islands-Maori-2023.pdf 32406-numeracy/2023
download /assets/NCEA/LitNum/Assessment-resources/32406/Num-32406-Assessment-Event-2-Questions-Public-Niuean-2023.pdf 32406-numeracy/2023
download /assets/NCEA/LitNum/Assessment-resources/32406/Num-32406-Assessment-Event-2-Questions-Public-Te-Reo-Maori-2023.pdf 32406-numeracy/2023
download /assets/NCEA/LitNum/Assessment-resources/32406/Num-32406-Full-Assessment-Report-2023.pdf 32406-numeracy/2023
download /assets/NCEA/LitNum/Assessment-resources/32406/Num-32406-Assessment-Event-2-Marking-Schedule-2023.pdf 32406-numeracy/2023
download /assets/NCEA/LitNum/Assessment-resources/32406/Num-32406-Assessment-Event-1-Marking-Schedule-2023.pdf 32406-numeracy/2023
download /assets/NCEA/LitNum/Assessment-resources/32406/Num-32406-Assessment-Event-1-Questions-Public-2023.pdf 32406-numeracy/2023
download /assets/NCEA/LitNum/Assessment-resources/LitNum-Interim-Assessment-Report-2023.pdf 32406-numeracy/2023
download /assets/NCEA/LitNum/2023-exams-and-reports/Numeracy-exemplars.pdf 32406-numeracy/2023

# 2022
download /assets/NCEA/LitNum/Assessment-resources/32406/Num-32406-Assessment-Specifications-2022.pdf 32406-numeracy/2022
download /assets/NCEA/LitNum/Assessment-resources/32406/Num-32406-Assessment-Event-1-Marking-Schedule-2022.pdf 32406-numeracy/2022
download /assets/NCEA/LitNum/Assessment-resources/32406/Num-32406-Assessment-Event-2-Marking-Schedule.pdf 32406-numeracy/2022
download /assets/NCEA/LitNum/Assessment-resources/32406/Num-32406-Outcome-3-Exemplars-2022.pdf 32406-numeracy/2022
download /assets/NCEA/LitNum/Assessment-resources/32406/Num-32406-Assessment-Event-1-Questions-Public-2022.pdf 32406-numeracy/2022
download /assets/NCEA/LitNum/Assessment-resources/32406/Num-32406-Assessment-Event-2-Questions-Public-2022.pdf 32406-numeracy/2022
download /assets/NCEA/LitNum/Assessment-resources/32406/Numeracy-Full-Assessment-Report-2022.pdf 32406-numeracy/2022
download /assets/NCEA/LitNum/Assessment-resources/LitNum-Interim-Assessment-Report-2022.pdf 32406-numeracy/2022

echo "All downloads complete."
