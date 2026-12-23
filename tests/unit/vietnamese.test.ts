import { describe, expect, it } from 'vitest';
import { isLegalSyllable, lintVietnamese, stripTone, syllablesOf, toneOf, tonesOf } from '@/engine/vietnamese';

describe('toneOf', () => {
  it.each([
    ['ma', 'ngang'], ['mà', 'huyen'], ['má', 'sac'], ['mả', 'hoi'], ['mã', 'nga'], ['mạ', 'nang'],
    ['đường', 'huyen'], ['ngữ', 'nga'], ['Việt', 'nang'], ['ổng', 'hoi'], ['ăn', 'ngang'], ['ĐẶC', 'nang'],
  ])('%s is %s', (word, tone) => expect(toneOf(word)).toBe(tone));

  it('gives the same answer for decomposed text', () => {
    expect(tonesOf('Trạng Nguyên'.normalize('NFD'))).toEqual(['nang', 'ngang']);
  });
});

it('removes the tone but keeps the vowel', () => {
  expect(stripTone('phở')).toBe('phơ');
  expect(stripTone('đặc')).toBe('đăc');
});

it('splits a phrase into syllables', () => {
  expect(syllablesOf('Cà phê sữa đá, nha!')).toEqual(['Cà', 'phê', 'sữa', 'đá', 'nha']);
});

describe('isLegalSyllable', () => {
  it.each(
    ('xin chào cảm ơn không được tôi anh chị em nghiêng giếng gì gìn giữa quý quốc quyển khuya khuỷu thuở huế ' +
      'nguyễn trạng tiếng việt yêu yến uống ướt rượu người muỗi tươi hoặc ngoằn loay hoay bánh sách ếch thích đình huỳnh ' +
      'oách khoẻ toàn thuế tuần xuất bún chả gỏi cuốn phở xoong hẻm quẹo ngoéo bưu lưu').split(' '),
  )('accepts %s', (word) => expect(isLegalSyllable(word)).toBe(true));

  it.each(['hoc', 'hòc', 'sãch', 'coffee', 'strong', 'phởn̂g', 'ngxa', 'bôch', 'wifi'])('rejects %s', (word) =>
    expect(isLegalSyllable(word)).toBe(false));
});

it('reports decomposed text and impossible syllables, and allows listed loanwords', () => {
  expect(lintVietnamese('Mật khẩu wifi là gì?')).toHaveLength(1);
  expect(lintVietnamese('Mật khẩu wifi là gì?', ['wifi'])).toEqual([]);
  expect(lintVietnamese('phở'.normalize('NFD'))).toContain('not Unicode NFC');
});
