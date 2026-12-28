// The first eleven portraits keep their original chapter artwork.
export const variants = [
  {face: 12, label: 'ストップ', dark: '#822039', base: '#e74435', accent: '#ffea72', side: 'right'},
  {face: 13, label: '虫眼鏡', dark: '#123f60', base: '#077885', accent: '#abffde', side: 'left'},
  {face: 14, label: 'スマホに驚く', dark: '#392569', base: '#6b48ac', accent: '#ffdf64', side: 'right'},
  {face: 15, label: '盾で守る', dark: '#103f54', base: '#067365', accent: '#ffec7b', side: 'left'},
  {face: 16, label: '電話で相談', dark: '#1a3568', base: '#3069ae', accent: '#baf5ff', side: 'right'},
]
export const variantFor = n => variants.find(v => v.face === n)
export const validPose = n => Number.isInteger(n) && ((n >= 1 && n <= 11) || !!variantFor(n))
export const portraitPath = n => 'assets/' + String(n).padStart(2, '0') + '.png'
