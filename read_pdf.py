import subprocess
import sys

try:
    import fitz
except ImportError:
    subprocess.check_call([sys.executable, "-m", "pip", "install", "PyMuPDF"])
    import fitz

doc = fitz.open(r'c:\Users\Leran\Desktop\huayuan\订水送水小程序完整功能需求表.pdf')
text = ''.join(page.get_text() for page in doc)
with open(r'c:\Users\Leran\Desktop\huayuan\pdf_content.txt', 'w', encoding='utf-8') as f:
    f.write(text)
print("Successfully extracted PDF content to pdf_content.txt")
