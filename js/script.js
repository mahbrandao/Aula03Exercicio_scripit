
function removeSquare() {
    const existing = document.querySelector('.quadradoAzul, .quadradoVermelho, .quadradoAninhado');
    if (existing) existing.remove();
}
function azul() {
    removeSquare();
    const div = document.createElement('div');
    div.className = 'quadradoAzul';
    document.body.appendChild(div);
}

function vermelho() {
    removeSquare();
    const div = document.createElement('div');
    div.className = 'quadradoVermelho';
    document.body.appendChild(div);
}

function aninhado() {
    removeSquare();
    const outer = document.createElement('div');
    outer.className = 'quadradoAninhado';
    const inner = document.createElement('div');
    inner.className = 'quadradoInterno';
    outer.appendChild(inner);
    document.body.appendChild(outer);
} 