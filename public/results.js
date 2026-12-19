import { cardNextStep, quizPurpose } from './preview-content.js'

// All result views use the current questions and resolve stable choice IDs.
export function summary(dept, answers) {
  return dept.questions.flatMap(question => {
    const choice = question.choices.find(item => item.id === answers[question.id])
    return choice ? [{ title: question.title, text: choice.text }] : []
  })
}

export function quizRates(dept, answers) {
  const correct = dept.questions.filter(q => answers[q.id] === q.recommended).length
  const total = dept.questions.length
  const percent = Math.round(100 * correct / total)
  return [
    { label: '정답', count: correct, percent },
    { label: '오답', count: total - correct, percent: 100 - percent },
  ]
}

const fontStack = 'system-ui, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
const cardWidth = 720
const pad = 54

function wrappedLines(context, value, maxWidth) {
  const lines = []
  for (const paragraph of String(value).split(/\r?\n/)) {
    let current = ''
    for (const character of paragraph) {
      if (current && context.measureText(current + character).width > maxWidth) {
        lines.push(current.trimEnd())
        current = ''
      }
      if (current || character !== ' ') current += character
    }
    lines.push(current)
  }
  return lines
}

export async function saveCard(nickname, dept, answers, news) {
  await document.fonts?.ready
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')
  if (!context) throw new Error('결과 이미지를 만들 수 없습니다.')
  const rows = summary(dept, answers)
  const blocks = []
  const banner = new Image()
  banner.src = './assets/complete.webp'
  await banner.decode()
  const bannerHeight = Math.round((cardWidth - 44) * banner.height / banner.width)
  let y = 45 + bannerHeight
  function addText(value, { size, bold = false, color = '#152956', gap = 0 }) {
    const font = (bold ? '700 ' : '400 ') + size + 'px ' + fontStack
    context.font = font
    const lineHeight = Math.ceil(size * 1.53)
    for (const line of wrappedLines(context, value, cardWidth - 2 * pad)) {
      blocks.push({ line, font, color, y })
      y += lineHeight
    }
    y += gap
  }
  addText('한라 학과 체험  /  학생 프로젝트', { size: 19, bold: true, color: '#2455a8', gap: 17 })
  addText(nickname + '님의 체험 기록', { size: 38, bold: true })
  addText(dept.name, { size: 28, bold: true, gap: 10 })
  if (dept.status === 'demo') addText('시연용 임시 콘텐츠', { size: 19, color: '#2455a8' })
  y += 24
  const dividerY = y - 11
  const panels = []
  if (news) {
    for (const [label, text, src, color, note] of [
      ['01 / 02   내가 해보고 싶은 활동', news.activity, news.image, '#edf6ff'],
      ['02 / 02   선배에게 물어볼 질문', news.question, news.consultImage, '#fff6dc', cardNextStep],
    ]) {
      const image = new Image()
      image.src = src
      await image.decode()
      const top = y
      y += 14
      addText(label, {size: 20, bold: true, color: '#2455a8'})
      addText(text, {size: 28, bold: true})
      const scale = Math.min((cardWidth - 2 * pad) * 0.92 / image.width, 260 / image.height)
      const width = image.width * scale
      const height = image.height * scale
      const imageY = y
      y += height + 8
      if (note) addText(note, {size: 20, color: '#395e91'})
      panels.push({top, image, imageY, color, width, height, bottom: y + 8})
      y += 16
    }
  }
  if (dept.status === 'final') {
    addText(quizPurpose, {size: 20, color: '#395e91', gap: 6})
    for (const rate of quizRates(dept, answers)) {
      addText(rate.label + '률 ' + rate.count + '/' + dept.questions.length + ' (' + rate.percent + '%)', { size: 22, bold: true })
    }
  }
  addText('나의 선택 내역', { size: 24, bold: true, gap: 10 })
  rows.forEach(({ title, text }, i) => {
    addText(String(i + 1).padStart(2, '0') + '   ' + title, { size: 19, bold: true, color: '#2455a8' })
    addText(text, { size: 23, gap: 14 })
  })

  canvas.width = cardWidth
  canvas.height = y + 49
  context.fillStyle = '#e2f2ff'
  context.fillRect(0, 0, cardWidth, canvas.height)
  context.fillStyle = '#265db9'
  context.fillRect(18, 18, cardWidth - 36, canvas.height - 36)
  context.fillStyle = '#fff'
  context.fillRect(22, 22, cardWidth - 44, canvas.height - 44)
  context.drawImage(banner, 22, 22, cardWidth - 44, bannerHeight)
  context.fillStyle = '#c6e2ff'
  context.fillRect(pad, dividerY, cardWidth - 2 * pad, 3)
  for (const panel of panels) {
    context.fillStyle = panel.color
    context.fillRect(pad-12, panel.top, cardWidth-2*pad+24, panel.bottom-panel.top)
    context.drawImage(panel.image, (cardWidth-panel.width)/2, panel.imageY, panel.width, panel.height)
  }
  context.textBaseline = 'top'
  for (const block of blocks) {
    context.fillStyle = block.color
    context.font = block.font
    context.fillText(block.line, pad, block.y)
  }
  const blob = await new Promise((resolve, reject) => {
    canvas.toBlob(result => result ? resolve(result) : reject(new Error('PNG 파일을 생성할 수 없습니다.')), 'image/png')
  })
  return { url: URL.createObjectURL(blob), filename: '한라학과체험-' + dept.id + '.png' }
}
