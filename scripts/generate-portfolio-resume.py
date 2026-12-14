"""Render exported portfolio JSON to a static PDF; no Python runs in the app.

Export profile, education, skillGroups, certificates and documents from
src/lib/portfolio.ts with Bun, then pass that JSON path and output PDF path.
Requires reportlab. Publish the PDF and a rendered preview with lovable-assets.
"""
import json
import sys
from html import escape
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer

data = json.load(open(sys.argv[1]))
profile = data['profile']
ink = colors.HexColor('#273349')
purple = colors.HexColor('#6855B4')
styles = {
    'name': ParagraphStyle('name', fontName='Helvetica-Bold', fontSize=25, leading=29, textColor=ink, spaceAfter=5),
    'role': ParagraphStyle('role', fontSize=10, leading=14, textColor=purple, spaceAfter=7),
    'body': ParagraphStyle('body', fontSize=9, leading=12.5, textColor=ink, spaceAfter=4),
    'small': ParagraphStyle('small', fontSize=8, leading=11, textColor=ink, spaceAfter=3),
    'heading': ParagraphStyle('heading', fontName='Helvetica-Bold', fontSize=10, leading=14, textColor=purple, spaceBefore=11, spaceAfter=5),
}
story = []
def para(text, style='body'):
    story.append(Paragraph(text, styles[style]))
def safe(text):
    return escape(str(text))
def link(url, label):
    return f'<a href="{safe(url)}" color="#6855B4">{safe(label)}</a>'
def heading(text):
    para(text.upper(), 'heading')

para(safe(profile['name']).upper(), 'name')
para('Aspiring Software Developer | B.Sc. Artificial Intelligence Student', 'role')
para(f"{link('mailto:' + profile['email'], profile['email'])} | {safe(profile['phone'])} | Bhimavaram, India", 'small')
para(f"{link(profile['linkedin'], 'LinkedIn: sravani-kollati-7684a141a')} | {link(profile['github'], 'GitHub: sravanikollati21-bot')}", 'small')
heading('Profile')
para('B.Sc. Artificial Intelligence student at Aditya Degree College, Bhimavaram, with an interest in Python programming, artificial intelligence, software development and problem-solving. Enjoys turning ideas into practical applications through programming, creativity and continuous learning.')
heading('Education')
for item in data['education']:
    period = f" | {safe(item['period'])}" if item['period'] else ''
    para(f"<b>{safe(item['title'])}</b>{period} | {safe(item['metric'])}: {safe(item['score'])}")
    para(f"{safe(item['college'])} | {safe(item['board'])}" + (' | Currently pursuing' if item['period'] else ''), 'small')
heading('Skills')
for group in data['skillGroups']:
    para(f"<b>{safe(group['title'])}:</b> {safe(', '.join(group['items']))}")
para('<b>Everyday tools:</b> Microsoft Word, Microsoft Excel, Microsoft PowerPoint')
para('<b>Professional skills:</b> Problem Solving, Communication, Teamwork, Time Management, Adaptability')
heading('Projects')
para('<b>Tic Tac Toe AI Game</b> | Python, Tkinter, Minimax Algorithm')
para('Developed a Python-based game with a smart AI opponent using Minimax, player and AI profiles, score tracking, automatic next rounds after wins or draws, and a Tkinter graphical interface.')
para(link(data['documents']['ticTacToe'], 'github.com/sravanikollati21-bot/tic-tac-toe-ai-game'), 'small')
story.append(Spacer(1, 3))
para('<b>Personal Portfolio Website</b> | React, TypeScript, CSS, Tailwind CSS')
para('A personal portfolio website showcasing education, technical skills, projects, achievements and certifications.')
heading('Certificates')
for cert in data['certificates']:
    para(f"<b>{safe(cert['name'])}</b> | {safe(cert['issuer'])} | {safe(cert['date'])}", 'small')

def decoration(canvas, doc):
    width, height = A4
    canvas.setFillColor(colors.HexColor('#F0EDFA'))
    canvas.rect(0, height - 9, width, 9, fill=1, stroke=0)
    canvas.setStrokeColor(colors.HexColor('#DDD7EF'))
    canvas.line(38, 32, width - 38, 32)
    canvas.setFont('Helvetica', 7)
    canvas.setFillColor(purple)
    canvas.drawString(38, 21, 'Kollati Sravani | Portfolio Resume')
    canvas.drawRightString(width - 38, 21, str(doc.page))

doc = SimpleDocTemplate(sys.argv[2], pagesize=A4, rightMargin=38, leftMargin=38,
                        topMargin=30, bottomMargin=42, title='Kollati Sravani - Portfolio Resume',
                        author=profile['name'])
doc.build(story, onFirstPage=decoration, onLaterPages=decoration)