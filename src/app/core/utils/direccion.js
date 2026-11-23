/** La BD guarda un solo `numero`; las pantallas separan exterior e interior ("12 Int. 3"). */
export const unirNumero = (ext, int) => (int ? `${ext} Int. ${int}` : ext);
export function separarNumero(n) {
    const [ext, int] = (n ?? '').split(' Int. ');
    return [ext ?? '', int ?? ''];
}
