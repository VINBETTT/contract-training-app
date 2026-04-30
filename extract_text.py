import docx
import sys
import os

def extract_text(filename):
    print(f"--- Extracting {filename} ---")
    doc = docx.Document(filename)
    for para in doc.paragraphs:
        if para.text.strip():
            print(para.text.strip())
            
    for table in doc.tables:
        for row in table.rows:
            row_text = []
            for cell in row.cells:
                row_text.append(cell.text.strip().replace("\n", " "))
            if any(row_text):
                print(" | ".join(row_text))

files = [
    "templates/Contract Review Form-V5 03012020.docx",
    "templates/BeyondSpring Confidentiality Agreement_2 Way Template-Aug 2021, v.1.docx",
    "templates/BeyondSpring Master Services Agreement (Clinical Operations)-V1 08012019.docx",
    "templates/Consulting Agreement - BeyondSpring Pharmaceuticals Inc. - FINAL 1.1.2019.docx"
]

for f in files:
    try:
        extract_text(f)
    except Exception as e:
        print(f"Error reading {f}: {e}")
