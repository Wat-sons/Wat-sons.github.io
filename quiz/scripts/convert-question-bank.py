from __future__ import annotations
import json, re, sys
from pathlib import Path
import openpyxl

source = Path(sys.argv[1])
out = Path(sys.argv[2])
wb = openpyxl.load_workbook(source, read_only=True, data_only=True)
ws = wb['全部题目']
rows = list(ws.iter_rows(min_row=2, values_only=True))
questions = []
errors = []
def clean_text(value):
    text = re.sub(r'\s+', ' ', str(value or '')).strip()
    # The workbook appends per-question points to many stems, such as “（5.0）”.
    text = re.sub(r'\s*[（(]\s*(?:\d+\.\d+|\d+\s*分)\s*[）)]\s*$', '', text)
    text = re.sub(r'(?<=[\u3400-\u9fff])\s+(?=[\u3400-\u9fff])', '', text)
    return text
for row_no, row in enumerate(rows, 2):
    serial, exam, _, kind, _, stem, raw_options, raw_answer, _, source_label, _, explanation = row
    stem = clean_text(stem)
    kind = str(kind or '').strip()
    answer_text = str(raw_answer or '').strip().upper()
    if kind == '判断题':
        options = ['对', '错']
        answer = 0 if str(raw_answer).strip() == '对' else 1 if str(raw_answer).strip() == '错' else -1
        qtype = 'judge'
    else:
        qtype = 'multi' if kind == '多选题' else 'single'
        options = []
        for line in str(raw_options or '').splitlines():
            match = re.match(r'^\s*([A-H])[.、．)]\s*(.*?)\s*$', line)
            if match:
                label, content = match.groups()
                content = re.sub(r'\s+习近平新时代中国特色社会主义思想概论\s*/.*$', '', content).strip()
                options.append((ord(label) - 65, clean_text(content)))
        options.sort()
        if not options or [i for i, _ in options] != list(range(len(options))):
            errors.append((row_no, 'options', raw_options))
            continue
        options = [text for _, text in options]
        letters = re.match(r'^([A-H]+)', answer_text)
        if not letters:
            errors.append((row_no, 'answer', raw_answer))
            continue
        indices = [ord(ch)-65 for ch in letters.group(1)]
        if any(i >= len(options) for i in indices):
            errors.append((row_no, 'answer out of range', (raw_answer, len(options))))
            continue
        answer = indices if qtype == 'multi' else indices[0]
    if not stem or not options or answer == -1:
        errors.append((row_no, 'missing data', (stem, options, raw_answer)))
        continue
    cat = str(exam or '').split('|',1)[-1].strip() or '未分类'
    questions.append({'id': len(questions)+1, 'cat': cat, 'type': qtype, 'q': stem,
        'options': options, 'answer': answer, 'explain': clean_text(explanation),
        'source': clean_text(source_label)})
if errors:
    print('ERRORS', json.dumps(errors, ensure_ascii=False, indent=2))
    raise SystemExit(1)
counts = {t: sum(q['type']==t for q in questions) for t in ['single','multi','judge']}
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text('const BASE_QUESTIONS = '+json.dumps(questions, ensure_ascii=False, indent=2)+';\n', encoding='utf-8')
print('wrote',len(questions),counts,'categories',len({q['cat'] for q in questions}),'maxOptions',max(map(lambda q:len(q['options']), questions)))
