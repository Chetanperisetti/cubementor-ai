"""Simple page-aware text chunking. Run on a locally authorized course PDF.
Usage: python scripts/index_course.py '/path/course.pdf'
Requires pdftotext. The private knowledge index is for personal study only; it is written to an ignored folder.
"""
import json,re,sys,subprocess
from pathlib import Path
pdf=Path(sys.argv[1])
raw=subprocess.check_output(['pdftotext','-layout',str(pdf),'-'],text=True)
pages=raw.split('\f')
if not pages[-1].strip(): pages.pop()
units=[15,41,79,111,155,223,255,321,347,407,449,489,545,559]
chunks=[]
for page,s in enumerate(pages,1):
    if page<15: continue
    label=''
    lines=[]
    for line in s.splitlines():
        if '© Copyright' in line:
            m=re.search(r'([A-Z0-9]+-\d+)\s*$',line)
            if m: label=m.group(1)
            continue
        if 'Course materials may not be reproduced' in line:continue
        if re.fullmatch(r'\s*(Unit\s*\d+.*|Appendix [AB].*)',line) and len(line.strip())<110:continue
        line=re.sub(r'\s{2,}',' ',line).strip()
        if line: lines.append(line)
    clean=' '.join(lines)
    if len(clean)<80: continue
    # Small, overlapping chunks preserve a little context around a page-local hit.
    words=clean.split()
    for start in range(0,len(words),130):
        chunk=' '.join(words[start:start+160])
        if len(chunk)<70: continue
        chunks.append({'id':len(chunks)+1,'page':page,'label':label,'unit':sum(page>=u for u in units),'text':chunk})
out={'name':pdf.name,'title':'IBM Planning Analytics: Design and Develop Models in Architect (v2.0)','year':2017,'pages':len(pages),'chunkWords':160,'overlapWords':30,'chunks':chunks}
dest=Path(__file__).resolve().parents[1]/'private'/'knowledge.json'
dest.parent.mkdir(parents=True,exist_ok=True)
dest.write_text(json.dumps(out,ensure_ascii=False,separators=(',',':')))
print(f'{len(pages)} PDF pages, {len(chunks)} chunks, {dest.stat().st_size:,} bytes')
