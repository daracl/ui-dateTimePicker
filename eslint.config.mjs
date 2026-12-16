// ESLint 설정: 공통 규칙은 @daracl/lint-config 에서 관리한다.
// 코드 포맷도 ESLint(@stylistic) 가 맡는다(Prettier 미사용).
import daracl from '@daracl/lint-config/eslint';

export default daracl(
  {
    vue: false,
    html: false,
    autoImport: false,
    ignores: ['docs/**', 'docCss/**', '.claude/**'],
    browser: ['src/**', 'public/**', 'uitest/**', 'example/**'],
    node: ['*.{js,mjs,cjs,ts,mts,cts}', 'scripts/**', 'tests/**'],
    // 2칸, 작은따옴표, 세미콜론
    format: {
      quotes: 'single',
      commaDangle: 'always-multiline',
      arrowParens: true,
      quoteProps: 'as-needed',
    },
  },
  {
    rules: {
      // 작은따옴표가 들어 있는 문자열은 큰따옴표로 쓴다
      '@stylistic/quotes': ['error', 'single', { avoidEscape: true }],
      // `if (x) { a(); return; }` 같은 한 줄 블록을 소스와 테스트 전반에서 쓴다
      '@stylistic/max-statements-per-line': 'off',
    },
  },
  // 브라우저 테스트는 page.evaluate 로 넘기는 함수 안에서 페이지의 전역(Daracl, document, 페이지에 만든 변수)을 쓴다
  {
    files: ['tests/**/*.mjs'],
    rules: { 'no-undef': 'off', 'unused-imports/no-unused-vars': 'off' },
  },
  // 타입 계약 검사: 대입이 타입에 맞는지만 확인하고 값은 쓰지 않는다
  {
    files: ['tests/types.ts'],
    rules: { 'unused-imports/no-unused-vars': 'off' },
  },
  // 기존 코드에 남아 있는 항목: 동작이 바뀔 수 있어 자동으로 고치지 않고 경고로 둔다. 고친 뒤 이 블록을 지운다
  {
    files: ['src/**/*.ts'],
    rules: {
      eqeqeq: ['warn', 'smart'],
      'unused-imports/no-unused-vars': ['warn', { args: 'after-used', argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrors: 'none', ignoreRestSiblings: true }],
    },
  },
);
