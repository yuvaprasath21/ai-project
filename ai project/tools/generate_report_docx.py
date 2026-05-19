from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Inches, Pt, RGBColor


ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
OUT = ROOT / "deliverables"


def add_heading(document: Document, text: str, level: int) -> None:
    paragraph = document.add_heading(text, level=level)
    for run in paragraph.runs:
        run.font.color.rgb = RGBColor(22, 64, 59)


def add_table(document: Document, rows: list[list[str]]) -> None:
    table = document.add_table(rows=1, cols=len(rows[0]))
    table.style = "Table Grid"
    header = table.rows[0].cells
    for index, value in enumerate(rows[0]):
        header[index].text = value
    for row in rows[1:]:
        cells = table.add_row().cells
        for index, value in enumerate(row):
            cells[index].text = value


def add_markdown_content(document: Document, markdown: str) -> None:
    pending_table: list[list[str]] = []
    for raw_line in markdown.splitlines():
        line = raw_line.strip()
        if not line:
            if pending_table:
                add_table(document, pending_table)
                pending_table = []
            continue

        if line.startswith("|") and line.endswith("|"):
            cells = [cell.strip() for cell in line.strip("|").split("|")]
            if not all(set(cell) <= {"-", ":"} for cell in cells):
                pending_table.append(cells)
            continue

        if pending_table:
            add_table(document, pending_table)
            pending_table = []

        if line.startswith("# "):
            add_heading(document, line[2:], 1)
        elif line.startswith("## "):
            add_heading(document, line[3:], 2)
        elif line.startswith("### "):
            add_heading(document, line[4:], 3)
        elif line.startswith("- "):
            document.add_paragraph(line[2:], style="List Bullet")
        elif line.startswith("```"):
            continue
        else:
            document.add_paragraph(line)

    if pending_table:
        add_table(document, pending_table)


def build() -> Path:
    OUT.mkdir(exist_ok=True)
    document = Document()
    section = document.sections[0]
    section.top_margin = Inches(0.7)
    section.bottom_margin = Inches(0.7)
    section.left_margin = Inches(0.75)
    section.right_margin = Inches(0.75)

    styles = document.styles
    styles["Normal"].font.name = "Aptos"
    styles["Normal"].font.size = Pt(10.5)

    title = document.add_paragraph()
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = title.add_run("AI Study Assistant")
    run.bold = True
    run.font.size = Pt(24)
    run.font.color.rgb = RGBColor(22, 64, 59)

    subtitle = document.add_paragraph()
    subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER
    sub = subtitle.add_run("Project Report for Final Year CSE")
    sub.font.size = Pt(13)
    sub.font.color.rgb = RGBColor(89, 99, 95)

    document.add_paragraph()
    add_markdown_content(document, (DOCS / "project_report.md").read_text(encoding="utf-8"))

    output = OUT / "AI_Study_Assistant_Project_Report.docx"
    document.save(output)
    return output


if __name__ == "__main__":
    print(build())
