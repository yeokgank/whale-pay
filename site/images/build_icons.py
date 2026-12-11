"""웨일 아이콘 SVG 스프라이트 생성기.

규칙: 24 그리드, 1.8px 둥근 외곽선(currentColor), 연한 면(--wi-fill), 오른쪽 위 파란 물방울(--wi-accent).
종류: t = 면+외곽선, s = 외곽선만, f = 현재색 채움, w = 바탕색 채움+외곽선
"""
import sys

DROP = 'M20 1.2c1.2 1.5 1.9 2.6 1.9 3.5a1.9 1.9 0 0 1-3.8 0c0-.9.7-2 1.9-3.5z'

ICONS = {
    'building': ('건물·관리', [
        ('t', '<rect x="4" y="6" width="12" height="14.5" rx="1.5"/>'),
        ('s', '<path d="M7.5 10h1M11.5 10h1M7.5 13.5h1M11.5 13.5h1M9 20.5v-3h2v3M2.5 20.5h16"/>')]),
    'tools': ('공사', [
        ('t', '<path d="M15.5 5.5a3.6 3.6 0 0 0-4.7 4.6l-6.3 6.3a1.6 1.6 0 0 0 2.3 2.3l6.3-6.3a3.6 3.6 0 0 0 4.6-4.7l-2.1 2.1-2.2-.6-.6-2.2z"/>')]),
    'worker': ('인건비', [
        ('t', '<path d="M4.5 21a6.5 6.5 0 0 1 13 0"/>'),
        ('s', '<circle cx="11" cy="10" r="3.2"/>'),
        ('t', '<path d="M7.2 8.6a3.8 3.8 0 0 1 7.6 0z"/>'),
        ('s', '<path d="M6.2 8.6h9.6"/>')]),
    'box': ('거래대금', [
        ('t', '<path d="M3.5 8.8 11 5l7.5 3.8v8.6L11 21l-7.5-3.6z"/>'),
        ('s', '<path d="M3.5 8.8 11 12.5l7.5-3.7M11 12.5V21M7.2 6.9l7.5 3.8"/>')]),
    'edu': ('교육', [
        ('t', '<path d="M2.5 10 11 6l8.5 4-8.5 4z"/>'),
        ('s', '<path d="M6 12v4c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-4M19.5 10v5"/>')]),
    'no-consent': ('동의 불필요', [
        ('t', '<path d="M3 20.5a5.5 5.5 0 0 1 11 0"/>'),
        ('s', '<circle cx="8.5" cy="9" r="3"/>'),
        ('w', '<circle cx="17" cy="15" r="3.6"/>'),
        ('s', '<path d="m14.5 17.5 5-5"/>')]),
    'card': ('신용카드', [
        ('t', '<rect x="2.5" y="6" width="17" height="12.5" rx="2.5"/>'),
        ('s', '<path d="M2.5 10h17M6 14.5h3"/>')]),
    'installment': ('무이자 할부', [
        ('t', '<rect x="3" y="5.5" width="15" height="15" rx="2"/>'),
        ('s', '<path d="M3 10h15M7 3.5v3M14 3.5v3M8.3 18l4.6-5"/>'),
        ('f', '<circle cx="8.3" cy="13.2" r=".95"/><circle cx="12.8" cy="17.8" r=".95"/>')]),
    'receipt': ('이용료', [
        ('t', '<path d="M5 3.5h11v17l-1.9-1.3-1.8 1.3-1.8-1.3-1.8 1.3-1.8-1.3L5 20.5z"/>'),
        ('s', '<path d="M8 8h5M8 11.5h5M8 15h3"/>')]),
    'gift': ('혜택', [
        ('t', '<rect x="3.5" y="10.5" width="15" height="10" rx="1.5"/>'),
        ('w', '<rect x="2.5" y="7" width="17" height="3.5" rx="1"/>'),
        ('s', '<path d="M11 7v13.5M11 7C10 4.2 6.5 3.7 6.5 5.8 6.5 7 9 7 11 7s4.5 0 4.5-1.2C15.5 3.7 12 4.2 11 7z"/>')]),
    'bolt': ('당일 송금', [
        ('t', '<path d="M12.5 2.5 5 13h5.5L9 21.5 16.5 11H11z"/>')]),
    'clock': ('예약 송금', [
        ('t', '<circle cx="11" cy="13" r="8"/>'),
        ('s', '<path d="M11 9v4l3 2M8 3h6"/>')]),
    'cards': ('나눠 결제', [
        ('s', '<rect x="6.5" y="5.5" width="12.5" height="9" rx="2"/>'),
        ('t', '<rect x="2.5" y="10" width="12.5" height="9.5" rx="2"/>'),
        ('s', '<path d="M2.5 13.5H15"/>')]),
    'bot': ('챗봇', [
        ('t', '<rect x="4" y="8" width="14" height="11.5" rx="3.5"/>'),
        ('s', '<path d="M11 8V5.8M2.5 12.5V15M19.5 12.5V15"/>'),
        ('f', '<circle cx="11" cy="4.8" r="1.1"/><circle cx="8.3" cy="13.5" r="1.15"/><circle cx="13.7" cy="13.5" r="1.15"/>')]),
    'lock': ('보안', [
        ('t', '<rect x="4.5" y="10.5" width="13" height="10" rx="2.5"/>'),
        ('s', '<path d="M7.5 10.5v-3a3.5 3.5 0 0 1 7 0v3M11 14.5V17"/>')]),
    'chart-down': ('이자 없음', [
        ('t', '<path d="m3 8 5 4.5 4-2.5 6 6.5v4H3z"/>'),
        ('s', '<path d="M3 20.5h16M18 13v3.5h-3.5"/>')]),
    'bank': ('은행 계좌', [
        ('t', '<path d="M2.5 9 11 4l8.5 5z"/>'),
        ('s', '<path d="M5 11.5v6M9 11.5v6M13 11.5v6M17 11.5v6M3 20.5h16"/>')]),
    'repeat': ('자동 반복', [
        ('t', '<circle cx="11" cy="12" r="3"/>'),
        ('s', '<path d="M4.8 11a6.2 6.2 0 0 1 10.8-4.2L17 8.2M17 4.5v3.7h-3.7M17.2 13a6.2 6.2 0 0 1-10.8 4.2L5 15.8M5 19.5v-3.7h3.7"/>')]),
    'shield': ('안전 보관', [
        ('t', '<path d="m11 3 7 2.8v5.4c0 4.6-3 8.2-7 9.8-4-1.6-7-5.2-7-9.8V5.8z"/>'),
        ('s', '<path d="m8 12 2.2 2.2L14.5 10"/>')]),
    'coins': ('보증금', [
        ('s', '<path d="M4 7.5v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4M4 11.5v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4M4 15.5v3c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-3"/>'),
        ('t', '<ellipse cx="10" cy="7.5" rx="6" ry="2.5"/>')]),
    'home': ('홈·임대료', [
        ('t', '<path d="M3 11 11 4l8 7v9.5H3z"/>'),
        ('s', '<path d="M9 20.5v-5h4v5"/>')]),
    'school': ('학교', [
        ('t', '<path d="M3.5 20.5V11L11 6.5l7.5 4.5v9.5z"/>'),
        ('s', '<path d="M11 6.5V2.8l3 1.1-3 1.1M9 20.5v-4h4v4"/>'),
        ('s', '<circle cx="11" cy="11.5" r="1.3"/>')]),
    'sofa': ('인테리어', [
        ('s', '<rect x="5" y="7" width="12" height="7" rx="2"/>'),
        ('t', '<path d="M3 12.5a1.75 1.75 0 0 1 3.5 0V15h9v-2.5a1.75 1.75 0 0 1 3.5 0V18H3z"/>'),
        ('s', '<path d="M5 18v2M17 18v2"/>')]),
    'truck': ('이사', [
        ('t', '<rect x="2.5" y="7" width="11" height="9.5" rx="1"/>'),
        ('s', '<path d="M13.5 10H17l2.5 3v3.5h-6z"/>'),
        ('w', '<circle cx="6.5" cy="17.5" r="1.8"/><circle cx="16" cy="17.5" r="1.8"/>')]),
    'broom': ('청소', [
        ('s', '<path d="m17 4-6 7"/>'),
        ('t', '<path d="m7.5 10 5.5 4.5-3 6.5c-2.5-.5-5.5-3-6.5-5.5z"/>'),
        ('s', '<path d="m6.3 15.6 2.6 2M8.3 13.4l3.1 2.4"/>')]),
    'key': ('중개수수료', [
        ('t', '<circle cx="8" cy="14.5" r="4.5"/>'),
        ('s', '<path d="M11.2 11.3 17 5.5M14.6 7.9l2 2M12.8 9.7l1.5 1.5"/>'),
        ('f', '<circle cx="7" cy="15.5" r="1.2"/>')]),
    'chat': ('상담', [
        ('t', '<path d="M4 5.5h13a2 2 0 0 1 2 2V15a2 2 0 0 1-2 2H9.5l-4 3.5V17H4a2 2 0 0 1-2-2V7.5a2 2 0 0 1 2-2z"/>'),
        ('f', '<circle cx="7" cy="11.3" r="1.05"/><circle cx="10.5" cy="11.3" r="1.05"/><circle cx="14" cy="11.3" r="1.05"/>')]),
    'book': ('이용안내', [
        ('t', '<path d="M11 6.5C9 5 6 4.5 3 5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V6.5c-3-.5-6 0-8 0z"/>'),
        ('s', '<path d="M11 6.5v14"/>')]),
    'menu': ('전체', [
        ('t', '<rect x="3" y="5.5" width="6.5" height="6.5" rx="1.8"/><rect x="11.5" y="5.5" width="6.5" height="6.5" rx="1.8"/><rect x="3" y="14" width="6.5" height="6.5" rx="1.8"/><rect x="11.5" y="14" width="6.5" height="6.5" rx="1.8"/>')]),
    'user': ('회원가입', [
        ('t', '<circle cx="11" cy="8.5" r="3.5"/>'),
        ('s', '<path d="M4 20.5a7 7 0 0 1 14 0"/>')]),
    'edit': ('계약 등록', [
        ('s', '<path d="M9.5 20.5h-5v-17H12l4 4v5M7.5 9.5h5M7.5 12.5h3"/>'),
        ('t', '<path d="m12.5 20.5.6-2.8 5.7-5.7 2.2 2.2-5.7 5.7z"/>')]),
    'upload': ('서류 제출', [
        ('t', '<path d="M3.5 14.5h15v4a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2z"/>'),
        ('s', '<path d="M11 15V4.5M7 8.5l4-4 4 4"/>')]),
    'check': ('승인', [
        ('t', '<circle cx="11" cy="12.5" r="8.5"/>'),
        ('s', '<path d="m7 12.5 2.8 2.8 5.7-5.8"/>')]),
    'won': ('결제', [
        ('t', '<circle cx="11" cy="12.5" r="8.5"/>'),
        ('s', '<path d="m6.6 9 1.7 7 2.7-6 2.7 6 1.7-7M5.8 12.2h10.4"/>')]),
    'send': ('송금', [
        ('t', '<path d="M2.5 12 18 6l-4 14-3.3-6.3z"/>'),
        ('s', '<path d="M10.7 13.7 18 6"/>')]),
    'calendar': ('주말 운영', [
        ('t', '<rect x="3" y="5.5" width="15" height="15" rx="2"/>'),
        ('s', '<path d="M3 10h15M7 3.5v3M14 3.5v3"/>'),
        ('f', '<circle cx="7" cy="14" r="1"/><circle cx="10.5" cy="14" r="1"/><circle cx="14" cy="14" r="1"/><circle cx="7" cy="17.3" r="1"/><circle cx="10.5" cy="17.3" r="1"/>')]),
    'whale': ('웨일', [
        ('t', '<path d="M2.5 14.5c0-4 3.5-6.5 8-6.5 4.4 0 7.3 2.4 8.3 4.9l2-1.4c.4 1.7-.2 3.3-1.6 4.3.4.9.4 2-.2 2.7-1.2-1-2.3-1.3-3.4-1.2-1.6 2-4.2 3.2-7.3 3.2-3.3 0-5.8-2-5.8-6z"/>'),
        ('s', '<path d="M4.3 17c2.6 1.3 6 1.4 9 .2"/>'),
        ('f', '<circle cx="7" cy="13.3" r=".95"/>')]),
}

# 고래만 물줄기를 머리 위에 둔다
DROP_POS = {'whale': 'translate(-12 .6)'}


def part(kind, el):
    if kind == 't':
        return f'<g style="fill:var(--wi-fill)">{el}</g>'
    if kind == 'w':
        return f'<g style="fill:var(--wi-bg)">{el}</g>'
    if kind == 'f':
        return f'<g fill="currentColor" stroke="none">{el}</g>'
    return el


def symbol(name, title, parts):
    body = ''.join(part(k, e) for k, e in parts)
    pos = DROP_POS.get(name)
    tr = f' transform="{pos}"' if pos else ''
    drop = f'<path class="wi-drop" d="{DROP}" style="fill:var(--wi-accent)" stroke="none"{tr}/>'
    return (f'  <symbol id="wi-{name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
            f'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'
            f'<title>{title}</title>{body}{drop}</symbol>')


def main(out):
    lines = ['<svg xmlns="http://www.w3.org/2000/svg">',
             '  <!-- 웨일 아이콘: 그린 외곽선 + 연한 면 + 오른쪽 위 파란 물방울(고래 물줄기) -->']
    lines += [symbol(n, t, p) for n, (t, p) in ICONS.items()]
    lines.append('</svg>')
    open(out, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print(len(ICONS), 'icons ->', out)


if __name__ == '__main__':
    main(sys.argv[1])
