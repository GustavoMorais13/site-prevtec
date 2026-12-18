// ==========================================
// CONFIGURAÇÃO CENTRAL (OPÇÃO B - RODÍZIO)
// ==========================================
const CONFIG_SITE = {
    maxMesesRetroativo: 60,
    valorPadraoBase: 2000,
    storageKeyIdx: 'prevtec_atendente_idx',
    atendentes: [
        { nome: 'Atendente 1', numero: '554135120770', ativo: true, peso: 1 }
        // Adicione os demais colaboradores quando tiver a lista:
        // { nome: 'Atendente 2', numero: '5541999990002', ativo: true, peso: 1 },
        // { nome: 'Atendente 3', numero: '5541999990003', ativo: false, peso: 1 },
    ]
};

function obterProximoNumeroAtendente() {
    const ativos = CONFIG_SITE.atendentes.filter((a) => a.ativo && a.numero);
    if (!ativos.length) return '554135120770';

    const fila = [];
    for (const atendente of ativos) {
        const peso = Math.max(parseInt(atendente.peso, 10) || 1, 1);
        for (let i = 0; i < peso; i++) {
            fila.push(atendente.numero.replace(/\D/g, ''));
        }
    }

    if (!fila.length) return '554135120770';

    let indiceAtual = 0;
    try {
        const salvo = parseInt(localStorage.getItem(CONFIG_SITE.storageKeyIdx) || '0', 10);
        indiceAtual = Number.isNaN(salvo) ? 0 : salvo % fila.length;
        const proximo = (indiceAtual + 1) % fila.length;
        localStorage.setItem(CONFIG_SITE.storageKeyIdx, String(proximo));
    } catch {
        indiceAtual = Math.floor(Math.random() * fila.length);
    }

    return fila[indiceAtual];
}

function buildWhatsAppUrl(encodedText) {
    const numero = obterProximoNumeroAtendente();
    return `https://wa.me/${numero}?text=${encodedText}`;
}

function abrirLinkWhatsAppComRodizio(encodedText) {
    const url = buildWhatsAppUrl(encodedText);
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
}

// ==========================================
// QUIZ DE ELEGIBILIDADE
// ==========================================
let quizData = {};
let quizQualifies = {
    step1: false,
    step2: false,
    step3: false
};
let mensagemQuizAtual = encodeURIComponent('Olá! Gostaria de falar com um analista da PREVTEC.');

function selectOption(step, answer, isPositive = true) {
    quizData['step' + step] = answer;
    quizQualifies['step' + step] = isPositive;

    document.getElementById(`quiz-step-${step}`).classList.add('hidden');

    if (step < 3) {
        const nextStep = step + 1;
        document.getElementById(`quiz-step-${nextStep}`).classList.remove('hidden');

        const progress = document.getElementById('quiz-progress');
        if (nextStep === 2) progress.style.width = '66%';
        if (nextStep === 3) progress.style.width = '100%';
    } else {
        document.getElementById('quiz-result').classList.remove('hidden');

        const allRight = quizQualifies.step1 && quizQualifies.step2 && quizQualifies.step3;
        const titleEl = document.getElementById('quiz-result-title');
        const descEl = document.getElementById('quiz-result-desc');

        if (allRight) {
            titleEl.textContent = 'Você tem grande chance de ter direito ao benefício!';
            descEl.textContent = 'Suas respostas atendem aos principais critérios do Auxílio-Acidente. Fale agora com um analista ou calcule uma estimativa do seu valor retroativo.';
        } else {
            titleEl.textContent = 'Tudo Pronto para sua Avaliação!';
            descEl.textContent = 'Cada caso tem detalhes específicos na análise do INSS. Fale com um analista para tirar dúvidas ou simule uma estimativa de valores abaixo.';
        }

        mensagemQuizAtual = encodeURIComponent(
            `Olá! Fiz o simulador no site da PREVTEC:\n\n` +
            `1. Acidente: ${quizData.step1}\n` +
            `2. Sequela/Dor: ${quizData.step2}\n` +
            `3. CLT na época: ${quizData.step3}\n\n` +
            `Gostaria de falar com um analista!`
        );

        selecionarModalidade(1);
        definirDataFinalHoje();
    }
}

function abrirCalculadoraDireta() {
    const calcBox = document.getElementById('calculadora-retroativo-box');
    const quizResult = document.getElementById('quiz-result');

    if (quizResult && quizResult.classList.contains('hidden')) {
        quizResult.classList.remove('hidden');
        document.getElementById('quiz-step-1').classList.add('hidden');
        document.getElementById('quiz-step-2').classList.add('hidden');
        document.getElementById('quiz-step-3').classList.add('hidden');
        document.getElementById('quiz-progress').style.width = '100%';

        mensagemQuizAtual = encodeURIComponent(
            `Olá! Vim pelo simulador no site da PREVTEC e gostaria de falar com um analista.`
        );
        selecionarModalidade(1);
        definirDataFinalHoje();
    }

    calcBox.classList.remove('hidden');
    calcBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function toggleCalculadoraRetroativo() {
    const calcBox = document.getElementById('calculadora-retroativo-box');
    const isHidden = calcBox.classList.contains('hidden');

    if (isHidden) {
        calcBox.classList.remove('hidden');
        calcBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
        calcBox.classList.add('hidden');
    }
}

function reiniciarQuiz() {
    quizData = {};
    quizQualifies = { step1: false, step2: false, step3: false };
    mensagemQuizAtual = encodeURIComponent('Olá! Gostaria de falar com um analista da PREVTEC.');

    document.getElementById('quiz-result').classList.add('hidden');
    document.getElementById('calculadora-retroativo-box').classList.add('hidden');
    document.getElementById('quiz-step-2').classList.add('hidden');
    document.getElementById('quiz-step-3').classList.add('hidden');
    document.getElementById('quiz-step-1').classList.remove('hidden');
    document.getElementById('quiz-progress').style.width = '33%';
}

// ==========================================
// FAQ & FORMULÁRIO
// ==========================================
function toggleFaq(btn) {
    const answer = btn.nextElementSibling;
    const icon = btn.querySelector('i');
    const isOpen = answer.classList.contains('open');

    document.querySelectorAll('.faq-answer').forEach(el => {
        el.classList.remove('open');
        if (el.previousElementSibling) {
            el.previousElementSibling.setAttribute('aria-expanded', 'false');
        }
    });
    document.querySelectorAll('.fa-chevron-down').forEach(i => {
        i.style.transform = 'rotate(0deg)';
    });

    if (!isOpen) {
        answer.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        if (icon) icon.style.transform = 'rotate(180deg)';
    }
}

function formatarTelefoneInput(input) {
    let digits = input.value.replace(/\D/g, '').slice(0, 11);
    if (digits.length > 6) {
        digits = `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
    } else if (digits.length > 2) {
        digits = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    } else if (digits.length > 0) {
        digits = `(${digits}`;
    }
    input.value = digits;
}

function handleFormSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('form-name').value.trim();
    const phone = document.getElementById('form-phone').value.trim();
    const message = document.getElementById('form-message').value.trim() || 'Gostaria de tirar dúvidas sobre o Auxílio-Acidente.';
    const feedback = document.getElementById('form-feedback');

    if (!name || !phone) return;

    if (feedback) {
        feedback.classList.remove('hidden');
    }

    const waMsg = encodeURIComponent(
        `Olá! Meu nome é ${name} (${phone}).\n\n` +
        `Dúvida: ${message}`
    );

    abrirLinkWhatsAppComRodizio(waMsg);
}

function abrirModalLegal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function fecharModalLegal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('hidden');
    document.body.style.overflow = '';
}

// ==========================================
// CALCULADORA DE AUXÍLIO-ACIDENTE (B94)
// ==========================================
let modalidadeAtual = 1;
let mesesCalculados = CONFIG_SITE.maxMesesRetroativo;
let ultimoResumoTexto = '';
let mensagemCalcAtual = '';

const fmtBRL = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
});

const fmtNum = new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
});

function selecionarModalidade(mod) {
    modalidadeAtual = mod;

    const configs = {
        1: {
            label: 'Salário na época do acidente (R$)',
            badge: 'Modalidade 1 • Calcula 50%',
            regraCurta: '50% do Salário na Época',
            resumoMod: '1 - Salário na Época (50%)'
        },
        2: {
            label: 'Salário de benefício apurado (R$)',
            badge: 'Modalidade 2 • Calcula 50%',
            regraCurta: '50% do Salário de Benefício',
            resumoMod: '2 - Salário de Benefício (50%)'
        },
        3: {
            label: 'Valor mensal conhecido do B94 (R$)',
            badge: 'Modalidade 3 • Usa 100%',
            regraCurta: '100% do Valor Conhecido',
            resumoMod: '3 - Valor Mensal Conhecido (100%)'
        }
    };

    document.getElementById('labelCampoValor').textContent = configs[mod].label;
    document.getElementById('badgeRegraBase').textContent = configs[mod].badge;
    document.getElementById('cardRegraRMI').textContent = configs[mod].regraCurta;
    document.getElementById('resumoModalidade').textContent = configs[mod].resumoMod;

    for (let i = 1; i <= 3; i++) {
        const btn = document.getElementById('btnMod' + i);
        if (i === mod) {
            btn.className = "p-3 rounded-2xl border-2 border-brand-navy bg-brand-navy text-white text-left transition-all shadow-sm";
        } else {
            btn.className = "p-3 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white text-brand-navy text-left transition-all";
        }
    }

    calcularSimulacao();
}

function definirValorRapido(valor) {
    const input = document.getElementById('valorBaseInput');
    input.value = Math.max(Number(valor) || 0, 0);
    calcularSimulacao();
}

function atualizarPorMeses(valor) {
    const maxM = CONFIG_SITE.maxMesesRetroativo;
    let m = parseInt(valor, 10);
    if (isNaN(m) || m < 1) m = 1;
    if (m > maxM) m = maxM;

    mesesCalculados = m;
    document.getElementById('sliderMeses').value = m;
    document.getElementById('inputMesesDireto').value = m;

    const dFim = parseDataLocal(document.getElementById('dataFinal').value) || new Date();
    const novaInicio = new Date(dFim.getFullYear(), dFim.getMonth() - m, dFim.getDate());
    document.getElementById('dataInicial').value = formatarDataISO(novaInicio);

    calcularSimulacao();
}

function atualizarPorDatas() {
    const maxM = CONFIG_SITE.maxMesesRetroativo;
    const dInicio = parseDataLocal(document.getElementById('dataInicial').value);
    const dFim = parseDataLocal(document.getElementById('dataFinal').value);

    if (!dInicio || !dFim) return;

    let totalMeses = 1;
    if (dFim > dInicio) {
        const anosDiff = dFim.getFullYear() - dInicio.getFullYear();
        const mesesDiff = dFim.getMonth() - dInicio.getMonth();
        const diasDiff = dFim.getDate() - dInicio.getDate();
        totalMeses = (anosDiff * 12) + mesesDiff + (diasDiff >= 15 ? 1 : 0);
    }

    if (totalMeses < 1) totalMeses = 1;
    mesesCalculados = Math.min(totalMeses, maxM);

    document.getElementById('sliderMeses').value = mesesCalculados;
    document.getElementById('inputMesesDireto').value = mesesCalculados;

    calcularSimulacao(totalMeses);
}

function definirDataFinalHoje() {
    const hoje = new Date();
    document.getElementById('dataFinal').value = formatarDataISO(hoje);
    atualizarPorMeses(mesesCalculados);
}

function parseDataLocal(str) {
    if (!str) return null;
    const [y, m, d] = str.split('-').map(Number);
    return new Date(y, m - 1, d);
}

function formatarDataISO(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function calcularSimulacao(mesesReaisEntreDatas = null) {
    const maxM = CONFIG_SITE.maxMesesRetroativo;
    const inputEl = document.getElementById('valorBaseInput');
    const rawVal = parseFloat(inputEl.value);
    const valorInput = isNaN(rawVal) || rawVal < 0 ? 0 : rawVal;

    const rmi = (modalidadeAtual === 3) ? valorInput : (valorInput * 0.50);
    const mesesEfetivos = Math.min(Math.max(mesesCalculados, 1), maxM);

    const totalAtrasados = rmi * mesesEfetivos;
    const acumuloAnual = rmi * 12;

    document.getElementById('previewRMI').textContent = `~ ${fmtBRL.format(rmi)}`;
    document.getElementById('cardRMI').textContent = `~ ${fmtBRL.format(rmi)}`;
    document.getElementById('cardAnual').textContent = `~ ${fmtBRL.format(acumuloAnual)}`;
    document.getElementById('resultadoTotal').textContent = fmtBRL.format(totalAtrasados);

    const anosEq = mesesEfetivos / 12;
    document.getElementById('cardAnosEquivalentes').textContent = (mesesEfetivos === maxM)
        ? '60 meses (Teto 5 Anos)'
        : `${mesesEfetivos} ${mesesEfetivos === 1 ? 'mês' : 'meses'} (${fmtNum.format(anosEq)} anos)`;

    document.getElementById('subtituloResultado').textContent =
        `Estimativa direta: ${mesesEfetivos} meses × ${fmtBRL.format(rmi)} mensais`;

    document.getElementById('resumoValorBase').textContent = fmtBRL.format(valorInput);
    document.getElementById('resumoParcelaMensal').textContent = `~ ${fmtBRL.format(rmi)}`;
    document.getElementById('resumoQtdMeses').textContent = `${mesesEfetivos} meses`;
    document.getElementById('formulaCurta').textContent = `${mesesEfetivos}x`;
    document.getElementById('resumoTotalFinal').textContent = `~ ${fmtBRL.format(totalAtrasados)}`;

    const textoAviso = document.getElementById('textoAvisoTrava');
    if (mesesEfetivos === maxM) {
        if (mesesReaisEntreDatas && mesesReaisEntreDatas > maxM) {
            textoAviso.textContent = `O período entre as datas é de ${mesesReaisEntreDatas} meses, porém o cálculo estimado é travado automaticamente no máximo de 5 anos (60 meses).`;
        } else {
            textoAviso.textContent = `Cálculo estimado aplicando o teto máximo de 5 anos (60 meses) de atrasados do Auxílio-Acidente (B94).`;
        }
    } else {
        textoAviso.textContent = `Calculando estimativa de ${mesesEfetivos} meses de atrasados (dentro do limite máximo de 60 meses / 5 anos).`;
    }

    const modalidadeTexto = document.getElementById('resumoModalidade').textContent;
    ultimoResumoTexto =
        `Simulação PREVTEC (Auxílio-Acidente B94)\n` +
        `• Modalidade: ${modalidadeTexto}\n` +
        `• Valor Base: ${fmtBRL.format(valorInput)}\n` +
        `• Parcela Mensal Aprox.: ~ ${fmtBRL.format(rmi)}\n` +
        `• Período: ${mesesEfetivos} meses\n` +
        `• Total Atrasados Aprox.: ~ ${fmtBRL.format(totalAtrasados)}`;

    mensagemCalcAtual = encodeURIComponent(
        `Olá! Fiz o simulador e o cálculo de retroativos no site da PREVTEC:\n\n` +
        `1. Acidente: ${quizData.step1 || '-'}\n` +
        `2. Sequela/Dor: ${quizData.step2 || '-'}\n` +
        `3. CLT na época: ${quizData.step3 || '-'}\n\n` +
        `📊 *Estimativa Aproximada (B94):*\n` +
        `• Modalidade: ${modalidadeTexto}\n` +
        `• Valor Base: ${fmtBRL.format(valorInput)}\n` +
        `• Parcela Mensal Aprox.: ~ ${fmtBRL.format(rmi)}\n` +
        `• Período: ${mesesEfetivos} meses\n` +
        `• Total Atrasados Aprox.: ~ ${fmtBRL.format(totalAtrasados)}\n\n` +
        `Gostaria de validar essa simulação com um analista!`
    );
}

async function copiarResumoCalc(btn) {
    if (!ultimoResumoTexto) return;
    try {
        await navigator.clipboard.writeText(ultimoResumoTexto);
        const span = btn.querySelector('span');
        const original = span.textContent;
        span.textContent = 'Resumo Copiado!';
        setTimeout(() => {
            span.textContent = original;
        }, 2000);
    } catch {
        // Fallback silencioso
    }
}

function restaurarPadraoCalc() {
    document.getElementById('valorBaseInput').value = CONFIG_SITE.valorPadraoBase;
    mesesCalculados = CONFIG_SITE.maxMesesRetroativo;
    selecionarModalidade(1);
    definirDataFinalHoje();
}

document.addEventListener('DOMContentLoaded', () => {
    const phoneInput = document.getElementById('form-phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', () => formatarTelefoneInput(phoneInput));
    }

    document.querySelectorAll('a[data-wa-link]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const hrefAtual = anchor.getAttribute('href') || '';
            const queryIdx = hrefAtual.indexOf('?text=');
            const textoCodificado = queryIdx !== -1
                ? hrefAtual.slice(queryIdx + 6)
                : encodeURIComponent('Olá! Gostaria de falar com um analista da PREVTEC.');
            abrirLinkWhatsAppComRodizio(textoCodificado);
        });
    });

    const quizBtn = document.getElementById('whatsapp-quiz-btn');
    if (quizBtn) {
        quizBtn.addEventListener('click', (e) => {
            e.preventDefault();
            abrirLinkWhatsAppComRodizio(mensagemQuizAtual);
        });
    }

    const calcBtn = document.getElementById('whatsapp-calc-btn');
    if (calcBtn) {
        calcBtn.addEventListener('click', (e) => {
            e.preventDefault();
            abrirLinkWhatsAppComRodizio(mensagemCalcAtual);
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            fecharModalLegal('modal-termos');
            fecharModalLegal('modal-privacidade');
        }
    });
});
