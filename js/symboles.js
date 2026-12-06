/* Révisio — symboles mathématiques « écrits à la main ».
   Certains caractères Unicode (flèche de vecteur combinée, indices ₙ ᵢ, exposants ˣ ᵏ, ℝ, ⇔, √…) s'affichent mal
   ou pas du tout selon la plateforme (Android, vieilles polices Windows). Ce module les remplace À L'AFFICHAGE par :
   - des glyphes SVG tracés au trait, comme au stylo ;
   - de vrais indices / exposants ;
   - une flèche dessinée au-dessus des vecteurs, un trait au-dessus des racines.
   Le texte d'origine reste dans la page (invisible) : copier-coller, recherche et lecteurs d'écran fonctionnent toujours. */
(function () {
  const H = 24; // hauteur du repère de dessin ; ligne de base ≈ 19,5 ; axe des opérateurs ≈ 12,5
  /* [largeur, tracé] — tracés volontairement un peu irréguliers pour un rendu manuscrit */
  const G = {
    '−': [14, 'M2 12.7C5 12.2 9 12.5 12.2 12.2'],
    '×': [14, 'M3.2 7.6C6 10.5 8.5 13.5 11 16.4M10.8 7.4C8 10.6 5.6 13.4 3.3 16.3'],
    '÷': [14, 'M2 12.6C5 12.3 9 12.4 12 12.2M7 7.6h.01M7 17.4h.01'],
    '±': [14, 'M7 5.2C7.1 8 7 11 7 14M2.5 9.7C5.5 9.4 8.5 9.6 11.6 9.4M2.5 18.4C5.5 18 8.5 18.2 11.6 18'],
    '≈': [16, 'M2 10.6c2-2.4 4-2.4 6-.3s4 2.1 6-.4M2 15.8c2-2.4 4-2.4 6-.3s4 2.1 6-.4'],
    '≠': [14, 'M2 10.2C5 9.9 9 10 12 9.8M2 15.3C5 15 9 15.2 12 14.9M10.2 5.6C8 10 6 14.5 3.8 19.4'],
    '≡': [14, 'M2 8.2C5 7.9 9 8.1 12 7.9M2 12.6C5 12.3 9 12.5 12 12.3M2 17C5 16.7 9 16.9 12 16.7'],
    '≤': [14, 'M11.8 5.2C8.6 7 5.6 8.8 2.6 10.6C5.8 12 8.8 13.4 11.8 15M2.6 18.8C5.8 18.4 8.8 17.9 11.8 17.4'],
    '≥': [14, 'M2.2 5.2C5.4 7 8.4 8.8 11.4 10.6C8.2 12 5.2 13.4 2.2 15M2.2 17.4C5.4 17.9 8.4 18.4 11.4 18.8'],
    '→': [20, 'M2 12.7C7 12.2 12 12.4 17.4 12.1M13.2 7.8C14.8 9.4 16.3 10.8 17.8 12.1C16.2 13.4 14.7 14.9 13.3 16.5'],
    '←': [20, 'M18 12.1C13 12.5 8 12.3 2.6 12.6M6.8 7.8C5.2 9.4 3.7 10.9 2.2 12.5C3.8 13.8 5.3 15.1 6.7 16.6'],
    '↔': [22, 'M3 12.5C8 12.2 14 12.4 19 12.2M6.6 8.6L2.6 12.4L6.5 16.3M15.4 8.4L19.4 12.2L15.5 16.2'],
    '⇒': [20, 'M2 9.6C6.5 9.4 10.5 9.5 14.6 9.4M2 15.6C6.5 15.4 10.5 15.5 14.6 15.4M11.8 5.6C14 7.8 16 10 18 12.5C16 14.9 14 17.1 11.9 19.4'],
    '⇔': [24, 'M6.4 9.6C10 9.4 14 9.5 17.6 9.4M6.4 15.6C10 15.4 14 15.5 17.6 15.4M8.8 5.6C6.8 7.8 4.8 10 2.8 12.5C4.8 14.9 6.8 17.1 8.7 19.4M15.2 5.6C17.2 7.8 19.2 10 21.2 12.5C19.2 14.9 17.2 17.1 15.3 19.4'],
    '↦': [20, 'M2.4 8.4C2.5 11 2.4 14 2.5 16.8M2.6 12.6C7.5 12.3 12.5 12.4 17.4 12.2M13.4 8.2L17.8 12.2L13.5 16.3'],
    '↗': [16, 'M3 17.5C6.3 14 9.6 10.6 12.8 7.2M6.8 6.6C8.9 6.8 10.9 6.9 13 7C13.1 9 13.2 11 13.4 13'],
    '∞': [20, 'M10 12.5C8 9.2 6 8.4 4.6 8.6C2.9 8.9 2.3 10.6 2.4 12.4C2.5 14.4 3.4 16.2 5.1 16.3C6.8 16.4 8.4 14.8 10 12.5C11.6 10.2 13.2 8.6 14.9 8.7C16.6 8.8 17.6 10.5 17.6 12.4C17.6 14.4 16.8 16.1 15.1 16.3C13.6 16.5 11.9 15.4 10 12.5'],
    '√': [15, 'M1.4 13.3L4.1 11.8L7.3 19.6L12.4 3C13 2.9 13.6 2.9 14.4 2.9'],
    '∫': [12, 'M10.4 3.6C9.8 2.6 8.6 2.4 7.8 3C6.8 3.8 6.8 5.5 6.7 7.5C6.6 11 6.6 14.5 6.4 18C6.3 20.2 5.8 21.6 4.6 21.8C3.6 22 2.8 21.4 2.4 20.6'],
    '∑': [16, 'M14 5.4C10.4 5 6.6 5.2 3.2 5.3C5.4 7.8 7.6 10.2 9.6 12.6C7.4 15 5.2 17.4 3 19.9C6.8 19.7 10.6 19.8 14.4 19.6'],
    '∏': [16, 'M2 5.4C6 5 10 5.2 14 5M5 5.3C5.1 10 5 15 5.1 19.8M11.4 5.1C11.5 10 11.4 15 11.6 19.8'],
    '∂': [14, 'M3.4 6.2C5 3.6 9.3 3 10.8 6.4C12 9.3 11 15 8.6 18C6.8 20.2 3.9 20 3.1 17.6C2.4 15.2 4.4 12.4 7.1 12.1C8.7 11.9 10.1 12.4 10.9 13.4'],
    '∈': [14, 'M12 6.6C10.6 6.6 9 6.5 7.8 6.7C4.6 7.2 2.6 9.6 2.6 12.5C2.6 15.5 4.7 18 7.9 18.4C9.2 18.5 10.6 18.4 12 18.4M2.7 12.5C5.4 12.4 8 12.5 10.6 12.4'],
    '∉': [14, 'M12 6.6C10.6 6.6 9 6.5 7.8 6.7C4.6 7.2 2.6 9.6 2.6 12.5C2.6 15.5 4.7 18 7.9 18.4C9.2 18.5 10.6 18.4 12 18.4M2.7 12.5C5.4 12.4 8 12.5 10.6 12.4M10.4 4.2L4.2 21'],
    '⊂': [14, 'M12 6.6C10.6 6.6 9 6.5 7.8 6.7C4.6 7.2 2.6 9.6 2.6 12.5C2.6 15.5 4.7 18 7.9 18.4C9.2 18.5 10.6 18.4 12 18.4'],
    '∩': [14, 'M2.6 19.4C2.6 16.5 2.4 13.5 2.7 11C3.1 7.3 5 5.6 7 5.6C9.2 5.6 11 7.4 11.3 11C11.5 13.6 11.4 16.5 11.4 19.4'],
    '∪': [14, 'M2.6 5.4C2.6 8.3 2.4 11.4 2.7 13.9C3.1 17.6 5 19.4 7 19.4C9.2 19.4 11 17.6 11.3 13.9C11.5 11.3 11.4 8.3 11.4 5.4'],
    '∧': [14, 'M2.4 19.2C4 14.6 5.4 10.2 7 5.6C8.6 10.2 10 14.6 11.6 19.2'],
    '⊥': [14, 'M7 5C7.1 9.6 7 14 7 18.6M2 18.8C5.4 18.5 8.6 18.6 12 18.4'],
    '‖': [9, 'M3 3.6C3.1 9 3 14.5 3.1 20.4M6.2 3.6C6.3 9 6.2 14.5 6.3 20.4'],
    '∝': [16, 'M14.2 9.2C11.5 8 9.4 10.3 7.6 12.6C5.9 14.9 4.2 16.6 2.9 15.4C1.8 14.3 2.1 10.8 3.9 10C5.4 9.4 6.6 11.1 7.6 12.6C9.2 14.9 11.4 17 14.2 15.8'],
    '∘': [10, 'M5 9.4C6.6 9.4 7.6 10.6 7.6 12.1C7.6 13.6 6.5 14.8 5 14.8C3.5 14.8 2.4 13.6 2.4 12.1C2.4 10.6 3.4 9.4 5 9.4'],
    '∀': [14, 'M2.4 5C4 10 5.5 14.6 7 19.4C8.5 14.6 10 10 11.6 5M4.4 11.6C6.2 11.4 7.8 11.5 9.6 11.4'],
    '∃': [13, 'M2.6 5.4C5.4 5.2 8 5.3 10.6 5.1C10.7 10 10.6 14.8 10.7 19.6C8 19.5 5.4 19.6 2.6 19.6M3.6 12.3C6 12.2 8.2 12.3 10.6 12.2'],
    '∅': [14, 'M7 6.4C4.4 6.4 2.8 9.2 2.8 12.5C2.8 15.8 4.4 18.6 7 18.6C9.6 18.6 11.2 15.8 11.2 12.5C11.2 9.2 9.6 6.4 7 6.4M11.6 4.4L2.4 20.6'],
    '≃': [14, 'M2 10.6c1.6-2 3.4-2 5-.3s3.4 1.8 5-.3M2 15.6C5 15.3 9 15.5 12 15.3'],
    '⟶': [26, 'M2 12.7C9 12.2 16 12.4 23.4 12.1M19.2 7.8C20.8 9.4 22.3 10.8 23.8 12.1C22.2 13.4 20.7 14.9 19.3 16.5'],
    'ℝ': [15, 'M3 19.6C3.1 14.6 3 9.8 3.1 5.2C5.2 5.1 7.4 5 9 5.4C12.4 6.2 12.5 11.4 9 12.2C7.2 12.6 5 12.4 3.2 12.4M8.6 12.3C10 14.8 11.4 17.2 13 19.6M5.6 5.4C5.7 10 5.6 14.8 5.7 19.6'],
    'ℕ': [15, 'M3 19.6C3.1 14.6 3 9.8 3.1 5.2C6.2 9.8 9.2 14.8 12.2 19.5C12.3 14.6 12.2 9.8 12.3 5.1M5.6 8.6C5.7 12.2 5.6 16 5.7 19.6'],
    'ℤ': [15, 'M4.4 5.3C7.4 5.1 10.4 5.2 13.4 5.1C10.6 9.8 7.8 14.6 5 19.5C7.8 19.4 10.8 19.5 13.6 19.4M10.8 5.2C8 9.9 5.2 14.6 2.4 19.5'],
    'ℚ': [15, 'M8 4.9C4.5 4.9 2.6 8.4 2.6 12.3C2.6 16.3 4.6 19.7 8 19.7C11.4 19.7 13.4 16.3 13.4 12.3C13.4 8.4 11.4 4.9 8 4.9M5.2 6.6C5.3 10.4 5.2 14.2 5.3 17.9M10.2 16.8C11.4 18.2 12.6 19.6 14.2 21.2'],
    'ℂ': [14, 'M12.2 7.2C11 5.4 9.6 4.8 8 4.8C4.6 4.8 2.6 8.4 2.6 12.3C2.6 16.2 4.6 19.7 8 19.7C9.8 19.7 11.2 18.9 12.4 17.4M5.3 6.4C5.4 10.4 5.3 14.4 5.4 18.2'],
    '𝔻': [15, 'M3 5.2C3.1 10 3 14.8 3.1 19.6M3 5.2C4.4 5.1 5.6 5 7 5.1C11 5.4 12.9 8.6 12.9 12.4C12.9 16.3 10.9 19.4 7 19.6C5.6 19.7 4.4 19.6 3.1 19.6M5.8 5.2C5.9 10 5.8 14.8 5.9 19.6'],
    'ℓ': [11, 'M3 17.2C5.2 15 8.4 11.2 8.5 6.6C8.6 4.6 7.9 3.4 6.8 3.5C5.2 3.6 4.6 6 4.6 9.6C4.5 12.5 4.5 14.5 4.6 16.2C4.8 18.6 5.8 19.6 7.2 19.5C8.2 19.4 9 18.7 9.6 17.8'],
    /* lettres grecques (remplacées seulement quand elles sont isolées : un mot grec reste intact) */
    'π': [14, 'M2 8.6C4.2 7.2 6.4 7.4 12.6 7.1M5.2 7.4C5.2 12 4.8 16 3.3 19.2M9.6 7.2C9.4 12.2 9.6 16.6 11.9 19.2'],
    'Δ': [16, 'M8 4.8C6 9.6 4 14.4 2.2 19.4C6 19.2 10 19.3 14 19.2C12.2 14.4 10.2 9.6 8 4.8'],
    'Σ': [16, 'M14 5.4C10.4 5 6.6 5.2 3.2 5.3C5.4 7.8 7.6 10.2 9.6 12.6C7.4 15 5.2 17.4 3 19.9C6.8 19.7 10.6 19.8 14.4 19.6'],
    'Π': [16, 'M2 5.4C6 5 10 5.2 14 5M5 5.3C5.1 10 5 15 5.1 19.8M11.4 5.1C11.5 10 11.4 15 11.6 19.8'],
    'Ω': [16, 'M2.8 19.4C4 19.4 5.2 19.5 6.4 19.4C3.8 17.6 2.6 15.2 2.6 12.2C2.6 7.6 5 4.6 8 4.6C11 4.6 13.4 7.6 13.4 12.2C13.4 15.2 12.2 17.6 9.6 19.4C10.8 19.5 12 19.4 13.2 19.4'],
    'Φ': [16, 'M8 3.8C8.1 9.4 8 15 8.1 20.6M8 7.4C4.6 7.4 2.6 9.6 2.6 12.3C2.6 15 4.6 17.2 8 17.2C11.4 17.2 13.4 15 13.4 12.3C13.4 9.6 11.4 7.4 8 7.4'],
    'λ': [14, 'M3 4.8C4.8 4.6 6 5.6 7 8L11.8 19.6M7.7 10.9L2.6 19.5'],
    'α': [15, 'M10.6 10.6C9.6 8.4 8.2 7.6 6.6 7.6C4.2 7.6 2.6 10.4 2.6 13.4C2.6 16.6 4.2 19.2 6.4 19.2C9 19.2 10.6 14.6 12.6 7.6M10.6 13C10.9 16.4 11.6 18.8 13.4 19'],
    'β': [13, 'M3.6 23C3.6 18 3.5 12 3.6 8C3.7 5 5.4 3.6 7.4 3.6C9.8 3.6 11 5.4 11 7.3C11 9.4 9.2 10.8 6.6 11C10 11.2 12 13 12 15.4C12 18 10 19.6 7.6 19.6C5.8 19.6 4.4 18.8 3.7 17.4'],
    'θ': [12, 'M6 4C3.6 4 2.5 8.2 2.5 12C2.5 15.8 3.6 20 6 20C8.4 20 9.5 15.8 9.5 12C9.5 8.2 8.4 4 6 4M2.6 12.1C5 11.9 7 12 9.4 11.9'],
    'σ': [14, 'M13 7.8C10.8 7.8 8.6 7.7 6.6 7.9C4.2 8.2 2.5 10.6 2.5 13.4C2.5 16.6 4.5 19.1 7 19.1C9.4 19.1 11 16.6 11 13.6C11 10.6 9.6 8.6 7.6 7.9'],
    'μ': [14, 'M3.6 23C3.6 18 3.5 12.5 3.6 7.6M3.6 14.6C3.7 17.4 5.1 19 7 19C9 19 10.5 17 10.5 14.2C10.5 12 10.5 9.8 10.4 7.6M10.5 16C10.6 18 11.4 19.1 12.8 18.9'],
    'ω': [16, 'M4.2 8C2.8 10.4 2.5 13 2.8 15.4C3.2 18.6 6.6 20 8 15.6C9.4 20 12.8 18.6 13.2 15.4C13.5 13 13.2 10.4 11.8 8M8 12.4C8 13.6 8 14.6 8 15.6'],
    'δ': [12, 'M9.6 5C8 3.8 4.6 3.8 4.6 6C4.6 8 9.8 9.4 9.8 14C9.8 17 8 19.5 6 19.5C3.8 19.5 2.3 17.3 2.3 14.8C2.3 12 4 10.3 6.6 9.6'],
    'ε': [12, 'M10 8.6C8.4 7.4 3 7 3 10.3C3 12 4.6 13 7 13C4 13 2.5 14.6 2.5 16.4C2.5 19.6 8 19.6 10 18'],
    'ρ': [12, 'M3.6 23C3.6 19 3.5 16 3.6 12.5C3.7 9.4 5.1 7.6 7 7.6C9.4 7.6 10.5 10 10.5 13.3C10.5 16.8 9 19 6.8 19C5 19 3.9 18 3.6 16.5'],
    'τ': [12, 'M2 8.6C3.6 7.5 6 7.6 11 7.4M6.6 7.6C6.3 12 6 16 7 18.5C7.6 19.6 9 19.6 10 18.8'],
    'φ': [14, 'M7 4C7.1 10.4 7 16.6 7.1 23M7 8C3.6 8 2.5 11 2.5 13.5C2.5 16.2 4 19 7 19C10 19 11.5 16.4 11.5 13.5C11.5 10.8 10.4 8 7 8'],
    'η': [12, 'M2.5 8.6C3.4 7.6 4 8.6 4 10C4 13 4 16 4 19M4 11.6C5 8.8 6.6 7.6 8.3 7.6C10 7.6 10.5 9 10.5 11C10.5 15 10.4 19 10.5 23'],
    'ν': [12, 'M2.5 8C3.5 8 4 9 4.5 11L6.5 19C9 15 10.5 11 10.5 8'],
    'ψ': [14, 'M7 4C7.1 10.4 7 16.6 7.1 23M2.5 8C2.5 9.6 2.5 11.4 2.6 13C2.8 17 4.6 19 7 19C9.4 19 11.4 17 11.5 13C11.6 11.4 11.5 9.6 11.5 8'],
  };
  const GRECS = 'πΔΣΠΩΦλαβθσμωδερτφηνψ';
  const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '−', '⁽': '(', '⁾': ')', 'ⁿ': 'n', 'ˣ': 'x', 'ᵃ': 'a', 'ᵇ': 'b', 'ᶜ': 'c', 'ᵈ': 'd', 'ᵉ': 'e', 'ⁱ': 'i', 'ᵏ': 'k', 'ᵐ': 'm', 'ᵖ': 'p', 'ᵗ': 't', 'ᵘ': 'u', 'ʸ': 'y', 'ᴴ': 'H' };
  const SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', '₊': '+', '₋': '−', 'ₙ': 'n', 'ₐ': 'a', 'ₑ': 'e', 'ₒ': 'o', 'ₓ': 'x', 'ₕ': 'h', 'ₖ': 'k', 'ₗ': 'l', 'ₘ': 'm', 'ₚ': 'p', 'ₛ': 's', 'ₜ': 't', 'ᵢ': 'i', 'ⱼ': 'j', 'ᵣ': 'r', 'ᵦ': 'β' };

  const echap = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const classe = (o) => Object.keys(o).join('').replace(/[\]\\^-]/g, '\\$&');
  const RE_GREC = /[Ͱ-Ͽἀ-῿]/;
  const RE = new RegExp(
    '([A-Za-z]{1,3})\\u20D7' + // 1 : vecteur AB⃗
    '|([A-Za-z])\\u0304' + // 2 : moyenne x̄
    '|√(\\((?:[^()]|\\([^()]*\\))*\\)|[A-Za-z0-9.,]+|[' + GRECS + '])' + // 3 : racine avec son argument
    '|([' + classe(SUP) + ']+)' + // 4 : exposants
    '|([' + classe(SUB) + ']+)' + // 5 : indices
    '|(' + Object.keys(G).map((c) => c.replace(/[\\^$.*+?()[\]{}|-]/g, '\\$&')).join('|') + ')' + // 6 : glyphes
    '|(?<=[A-Za-z])_([A-Za-z0-9])(?![A-Za-z0-9])' + // 7 : indice écrit x_A
    '|\\^\\(([^()]{1,24})\\)|\\^([A-Za-z0-9−+-]{1,4})', // 8, 9 : exposant écrit e^(…) ou x^2
    'gu');
  const cache = {};
  function glyphe(c) {
    if (cache[c]) return cache[c];
    const [w, d] = G[c];
    return (cache[c] = `<span class="symw" data-s><svg class="sym" viewBox="0 0 ${w} ${H}" style="width:${(w / H).toFixed(3)}em" aria-hidden="true" focusable="false"><path d="${d}"/></svg><span class="sym-t">${echap(c)}</span></span>`);
  }
  /* texte brut → HTML (ou null s'il n'y a rien à dessiner) */
  const TEST = new RegExp(RE.source, 'u');
  function rendre(s) {
    if (!TEST.test(s)) return null;
    const re = new RegExp(RE.source, 'gu'); // instance propre : rendre() s'appelle lui-même pour l'intérieur des racines
    let out = '', i = 0, m;
    while ((m = re.exec(s))) {
      const brut = m[0];
      let html = null;
      if (m[1]) html = `<span class="vec${/^[aceimnoprsuvwxyz]+$/.test(m[1]) ? ' min' : ''}" data-s>${echap(m[1])}<span class="sym-t">⃗</span></span>`;
      else if (m[2]) html = `<span class="barre" data-s>${echap(m[2])}<span class="sym-t">̄</span></span>`;
      else if (m[3]) {
        const par = m[3][0] === '(';
        const dedans = par ? m[3].slice(1, -1) : m[3];
        // le texte caché doit garder l'ordre d'origine : « √( » … « ) »
        html = `<span class="rad" data-s><span class="sym-t">√${par ? '(' : ''}</span><svg class="rad-c" viewBox="0 0 9 24" aria-hidden="true" focusable="false"><path d="M.8 14.2L2.8 13.1L5.4 21.6L8.9 1.6"/></svg><span class="rad-in">${rendre(dedans) ?? echap(dedans)}</span>${par ? '<span class="sym-t">)</span>' : ''}</span>`;
      } else if (m[4]) html = `<span class="ssup" data-s data-t="${echap([...m[4]].map((c) => SUP[c]).join(''))}"><span class="sym-t">${echap(m[4])}</span></span>`;
      else if (m[5]) html = `<span class="ssub" data-s data-t="${echap([...m[5]].map((c) => SUB[c]).join(''))}"><span class="sym-t">${echap(m[5])}</span></span>`;
      else if (m[6]) {
        const c = m[6];
        // une lettre grecque collée à d'autres lettres grecques fait partie d'un mot : on n'y touche pas
        const isolee = !GRECS.includes(c) || (!RE_GREC.test(s[m.index - 1] || '') && !RE_GREC.test(s[m.index + brut.length] || ''));
        if (isolee) html = glyphe(c);
      } else if (m[7]) html = `<span class="ssub" data-s data-t="${echap(m[7])}"><span class="sym-t">_${echap(m[7])}</span></span>`;
      else if (m[8] || m[9]) {
        const e = (m[8] || m[9]).replace(/-/g, '−');
        html = `<span class="ssup" data-s data-t="${echap(e)}"><span class="sym-t">${echap(brut)}</span></span>`;
      }
      if (html === null) continue;
      out += echap(s.slice(i, m.index)) + html;
      i = m.index + brut.length;
    }
    if (!out) return null;
    return out + echap(s.slice(i));
  }

  const EXCLU = '[data-s],textarea,input,select,option,script,style,code,pre,svg,canvas,title,noscript,.no-sym,[contenteditable="true"]';
  function traiterTexte(n) {
    const p = n.parentElement;
    if (!p || p.closest(EXCLU)) return;
    const html = rendre(n.nodeValue);
    if (html === null) return;
    const t = document.createElement('template');
    t.innerHTML = html;
    n.replaceWith(t.content);
  }
  function traiter(racine) {
    if (!racine) return;
    if (racine.nodeType === 3) return traiterTexte(racine);
    if (racine.nodeType !== 1 || racine.closest(EXCLU)) return;
    const w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT);
    const l = [];
    while (w.nextNode()) l.push(w.currentNode);
    l.forEach(traiterTexte);
  }

  const actif = () => { try { return localStorage.getItem('revisio.symboles') !== 'non'; } catch { return true; } };
  let file = new Set(), prevu = false;
  function vider() {
    prevu = false;
    const l = [...file]; file = new Set();
    l.forEach((n) => { if (n.isConnected) traiter(n); });
  }
  function demarrer() {
    if (!actif()) return;
    document.documentElement.classList.add('sym-on');
    traiter(document.body);
    new MutationObserver((ms) => {
      ms.forEach((m) => m.addedNodes.forEach((n) => file.add(n)));
      if (!prevu && file.size) { prevu = true; requestAnimationFrame(vider); }
    }).observe(document.body, { childList: true, subtree: true });
  }
  REV.Sym = { rendre, traiter, actif, regler: (oui) => { try { localStorage.setItem('revisio.symboles', oui ? 'oui' : 'non'); } catch { /* rien */ } }, glyphes: Object.keys(G) };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer); else demarrer();
})();
