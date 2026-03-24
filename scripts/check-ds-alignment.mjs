#!/usr/bin/env node
/**
 * Via DS Alignment Checker
 * Runs as a PostToolUse hook after every Edit / Write on .tsx / .ts files.
 *
 * Reads the hook payload from stdin (Claude Code PostToolUse JSON).
 * Exits 1 + prints violations → Claude sees them and must fix before continuing.
 * Exits 0 silently if the file is clean or out of scope.
 */

import { readFileSync, existsSync } from 'fs'

// ── DS token colors that MUST use CSS vars in JSX/style props ─────────────────
const TOKEN_COLORS = {
  '#0069e2': 'var(--color-brand)',
  '#edf5ff': 'var(--color-brand-subtle)',
  '#ffffff': 'var(--color-surface)   [exception: print HTML strings are OK]',
  '#fff':    'var(--color-surface)   [exception: print HTML strings are OK]',
  '#f7f8fa': 'var(--color-surface-raised)',
  '#f2f3f5': 'var(--color-surface-overlay)',
  '#e8e9eb': 'var(--color-border)',
  '#222429': 'var(--color-text-primary)',
  '#6c7380': 'var(--color-text-secondary)',
  '#9ba0aa': 'var(--color-text-disabled)',
}

// ── Icon sizes: DS spec ───────────────────────────────────────────────────────
// Widget header / action button icons: 20×20 or 24×24
// 16×16 is acceptable for compound decoration icons (chevrons, close ×, etc.)
// 14×14 is always wrong — flag it
const WRONG_ICON_SIZES = [/width=["']14["']/]

// ── Files where raw hex in template-literal print HTML is intentional ─────────
const PRINT_EXEMPT = ['PrintKudosModal']

// ── Helpers ───────────────────────────────────────────────────────────────────

function lineOf(content, index) {
  return content.substring(0, index).split('\n').length
}

/**
 * Returns true if the character at `index` in `content` is inside a
 * template-literal segment (backtick string). Used to skip print HTML checks.
 */
function isInsideTemplateLiteral(content, index) {
  let inTemplate = false
  for (let i = 0; i < index; i++) {
    if (content[i] === '`') inTemplate = !inTemplate
  }
  return inTemplate
}

// ── Main checker ──────────────────────────────────────────────────────────────

function checkFile(filePath, content) {
  const violations = []
  const fileName   = filePath.split('/').pop().replace(/\.tsx?$/, '')
  const isPrintExempt = PRINT_EXEMPT.some(name => fileName.includes(name))

  // 1. DS token colors used as raw hex in style props / JSX attributes
  //    Match: hex that appears inside style={{...}} or as a value in JSX
  //    Strategy: find hex literals, skip if inside template literal (print HTML)
  const hexPattern = /#([0-9A-Fa-f]{3,6})\b/g
  let match
  while ((match = hexPattern.exec(content)) !== null) {
    const hex = match[0].toLowerCase()
    const cssVar = TOKEN_COLORS[hex]
    if (!cssVar) continue

    // Skip if inside a template literal (print document)
    if (isPrintExempt && isInsideTemplateLiteral(content, match.index)) continue

    // Skip if it's inside a comment
    const lineStart = content.lastIndexOf('\n', match.index) + 1
    const lineText  = content.substring(lineStart, content.indexOf('\n', match.index))
    if (lineText.trimStart().startsWith('//') || lineText.trimStart().startsWith('*')) continue

    const line = lineOf(content, match.index)
    violations.push(
      `  ⚠️  Line ${line}: raw color ${hex} → use ${cssVar}`
    )
  }

  // 2. Native <select> element — must use DS-style custom dropdown
  //    (see RatingDistribution.tsx › RatingFilterDropdown or RiderReviews.tsx › SortDropdown)
  const selectPattern = /<select[\s>]/g
  while ((match = selectPattern.exec(content)) !== null) {
    const line = lineOf(content, match.index)
    violations.push(
      `  🚫  Line ${line}: native <select> — use a DS-style custom dropdown (portal + styled options).\n` +
      `       Reference: src/components/widgets/RatingDistribution.tsx › RatingFilterDropdown`
    )
  }

  // 3. Inline SVG icon sizes that don't match DS spec (20×20 or 24×24)
  //    Flags width="14" or width="16" on inline <svg> elements
  if (!isPrintExempt) {
    for (const sizePattern of WRONG_ICON_SIZES) {
      const re = new RegExp(sizePattern.source, 'g')
      while ((match = re.exec(content)) !== null) {
        // Only flag if it's on an <svg> tag line
        const lineStart = content.lastIndexOf('\n', match.index) + 1
        const lineText  = content.substring(lineStart, content.indexOf('\n', match.index))
        if (!lineText.includes('<svg') && !lineText.includes('width=')) continue
        const line = lineOf(content, match.index)
        violations.push(
          `  📐  Line ${line}: icon size ${match[0]} — DS icon sizes are 20×20 (actions) or 24×24 (nav/widget headers).\n` +
          `       Import from src/components/icons/VocIcons.tsx instead of inlining.`
        )
      }
    }
  }

  return violations
}

// ── Entry point ───────────────────────────────────────────────────────────────

let payload = ''
process.stdin.setEncoding('utf-8')
process.stdin.on('data', chunk => { payload += chunk })
process.stdin.on('end', () => {
  try {
    const data     = JSON.parse(payload || '{}')
    const filePath = data.tool_input?.file_path

    if (!filePath) process.exit(0)
    if (!filePath.endsWith('.tsx') && !filePath.endsWith('.ts')) process.exit(0)
    if (!existsSync(filePath)) process.exit(0)

    // Skip the checker script itself
    if (filePath.includes('check-ds-alignment')) process.exit(0)

    const content    = readFileSync(filePath, 'utf-8')
    const violations = checkFile(filePath, content)

    if (violations.length === 0) process.exit(0)

    const fileName = filePath.split('/').pop()
    console.log(`\n┌─ 🚨 Via DS Alignment — ${fileName} ─────────────────────────────`)
    violations.forEach(v => console.log(v))
    console.log(`└─ Fix all violations above before continuing.`)
    console.log(`   Reference: CLAUDE.md § "Design System Enforcement"\n`)

    process.exit(1)
  } catch {
    // Never block Claude on checker errors
    process.exit(0)
  }
})
