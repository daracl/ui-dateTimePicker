// Stylelint 설정: 공통 규칙은 @daracl/lint-config 에서 관리한다(SCSS).
export default {
  extends: ['@daracl/lint-config/stylelint'],
  overrides: [
    {
      files: ['**/*.scss'],
      rules: {
        // 아래 규칙은 자동 수정하면 배포 CSS 가 달라지므로 기존 표기를 그대로 둔다
        // 6자리 색상값(#000000)
        'color-hex-length': null,
        // 한 줄씩 적은 longhand 속성
        'declaration-block-no-redundant-longhand-properties': null,
        // 주석 문단을 빈 `//` 줄로 나눈다
        'scss/comment-no-empty': null,
        // 콜론 하나짜리 가상 요소(:before, :after)
        'selector-pseudo-element-colon-notation': null,
      },
    },
  ],
};
