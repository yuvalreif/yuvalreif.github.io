// The small drawing beside each paper, keyed by the start of its title. A paper without one just gets no drawing.
const chip = (text, classes) => `<span class="chip ${classes}">${text}</span>`;
const row = (...parts) => `<div class="row">${parts.join('')}</div>`;
const sign = text => `<span class="sign">${text}</span>`;

const drawings = {
    'More Than Words':
        row(chip('On', 'pink'), chip('the', 'green'), chip('table', 'violet'), chip('.', 'orange')) +
        row(sign('↓')) +
        row(chip('table', 'violet big')) +
        row(chip('on', 'pink small'), chip('the', 'green small'), chip('.', 'orange small')),
    'Why Fine-Tuning':
        `<div class="row overlap">${chip('Milan', 'blue big')}${chip('Bergadena', 'pink big')}</div>`,
    'The Roots of':
        row(chip('houses', 'blue big')) +
        row(sign('=')) +
        `<div class="row" dir="rtl">${chip('בת', 'green big')}${chip('ים', 'orange big')}</div>`,
    'Vocab Diet':
        row(chip('walk', 'violet big'), sign('+'), chip('past', 'green')) +
        row(sign('=')) +
        row(chip('walked', 'violet big')),
    'Follow the Flow':
        row('a', chip('pool', 'blue'), 'by a', chip('table', 'green')) +
        row(sign('↓')) +
        row('<span class="emoji">🎱</span>'),
    'From Tokens to Words':
        row(chip('interpre', 'pink'), chip('table', 'violet')) +
        row(sign('↓')) +
        row(chip('interpretable', 'blue big')),
    'Beyond Performance':
        `<svg class="scale" viewBox="0 0 170 112">
            <g transform="rotate(-14 85 58)">
                <rect x="12" y="55" width="146" height="5" rx="2.5"/>
                <rect x="14" y="19" width="62" height="35" rx="6" style="fill: var(--pink)"/>
                <text x="45" y="44" font-size="25" font-weight="700">Yes</text>
                <rect x="116" y="28" width="38" height="26" rx="5" style="fill: var(--blue)"/>
                <text x="135" y="46" font-size="17">No</text>
            </g>
            <path d="M85 61l17 32H68z"/>
        </svg>`,
    'Fighting Bias':
        row(chip('bias', 'orange small'), sign('→'), chip('bias', 'orange big'), sign('→'), chip('bias', 'orange huge'))
};
