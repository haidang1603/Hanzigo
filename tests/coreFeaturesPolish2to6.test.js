import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildWritingPracticeHash,
  parseWritingPracticeHash,
} from '../src/utils/hanziWritingEngine.ts';
import { VI_TO_ZH_EXACT } from '../src/data/i18n/viToZhUiDict.js';

function readRel(relPath) {
  return fs.readFileSync(path.resolve(relPath), 'utf8');
}

test('Subsystem 2: LexiconDatabaseExplorer wires Chiết tự (openQuickDictionary) & inline Báo lỗi (submitContentReport)', () => {
  const code = readRel('src/components/vocabulary/LexiconDatabaseExplorer.jsx');
  assert.match(code, /openQuickDictionary/);
  assert.match(code, /submitContentReport/);
  assert.match(code, /Chiết tự/);
  assert.match(code, /Báo lỗi/);
  assert.match(code, /Đã báo lỗi/);
  assert.doesNotMatch(code, /dangerouslySetInnerHTML/);
  assert.doesNotMatch(code, /innerHTML\s*=/);
});

test('Subsystem 3: PracticePage persists grammar progress per userId & GrammarInteractiveBuilder links Tập viết + Enter shortcut', () => {
  const pageCode = readRel('src/pages/PracticePage.jsx');
  assert.match(pageCode, /getUserStorageKey\('hanzigo_grammar_completed_v1'/);
  assert.match(pageCode, /completedGrammarIds=\{completedGrammarIds\}/);

  const builderCode = readRel('src/components/grammar/GrammarInteractiveBuilder.jsx');
  assert.match(builderCode, /source:\s*'grammar'/);
  assert.match(builderCode, /returnTo:\s*'#grammar'/);
  assert.match(builderCode, /Đã thuộc/);
  assert.match(builderCode, /e\.key\s*!==\s*'Enter'/);
  assert.doesNotMatch(builderCode, /dangerouslySetInnerHTML/);

  const hash = buildWritingPracticeHash({
    chars: '虽然但是',
    source: 'grammar',
    returnTo: '#grammar',
  });
  const parsed = parseWritingPracticeHash(hash);
  assert.equal(parsed.source, 'grammar');
  assert.equal(parsed.returnTo, '#grammar');
  assert.equal(parsed.chars, '虽然但是');
});

test('Subsystem 4: HskResultAndReviewView supports post-submission inline Báo lỗi câu hỏi without touching CBT exam lock', () => {
  const reviewCode = readRel('src/components/hsk/HskResultAndReviewView.jsx');
  assert.match(reviewCode, /submitContentReport/);
  assert.match(reviewCode, /Báo lỗi câu hỏi/);
  assert.match(reviewCode, /Đã gửi báo lỗi/);
  assert.doesNotMatch(reviewCode, /dangerouslySetInnerHTML/);
});

test('Subsystem 5: Video Studio wires Tra từ dictionary lookup and cache-hit feedback', () => {
  const sidebarCode = readRel('src/features/video-studio/VideoTranscriptSidebar.tsx');
  assert.match(sidebarCode, /onOpenDictionary/);
  assert.match(sidebarCode, /Tra từ/);

  const studioCode = readRel('src/features/video-studio/DualSubInteractiveVideoStudio.tsx');
  assert.match(studioCode, /onOpenDictionary=\{\(hanzi\)\s*=>\s*openQuickDictionary\(hanzi\)\}/);
  assert.match(studioCode, /result\.cached/);
  assert.match(studioCode, /0 token AI/);
});

test('Subsystem 6: AiTutorChatView cleans up SpeechRecognition ref on stop/unmount & viToZhUiDict covers new UI labels', () => {
  const tutorCode = readRel('src/components/depth/AiTutorChatView.jsx');
  assert.match(tutorCode, /voiceRecRef\s*=\s*useRef\(null\)/);
  assert.match(tutorCode, /voiceRecRef\.current\?\.stop\(\)/);
  assert.match(tutorCode, /voiceRecRef\.current\?\.abort\(\)/);

  for (const key of [
    'Chiết tự',
    'Báo lỗi',
    'Đã báo lỗi',
    'Báo lỗi câu hỏi',
    'Đã gửi báo lỗi',
    'Gửi báo lỗi',
    'Tra từ',
    'Tập viết',
    'Lyrics đồng bộ',
    'Tải phụ đề song ngữ',
    'Quay về câu đang nói',
    'Đã thuộc',
    'Sai đáp án',
    'Lỗi âm thanh',
  ]) {
    assert.ok(VI_TO_ZH_EXACT[key], `Missing ZH translation for "${key}"`);
  }
});
