"""
Deterministic Prakriti scoring engine
Charaka Samhita (Vimana Sthana Chapter 8) arithmetic
"""

from typing import Dict, Literal


def compute_prakriti(answers: Dict[str, Literal["vata", "pitta", "kapha"]]) -> Dict:
    """
    Compute Prakriti from 15 constitutional markers.
    
    Pure deterministic arithmetic:
    - Vata + Pitta + Kapha = 15 (always)
    - Dosha % = (points / 15) × 100
    - Classify into Ekadoshaja / Dwandwaja / Sama-Tridoshic
    
    Args:
        answers: 15 marker responses mapped to doshas
    
    Returns:
        Dictionary with points, percentages, and dominance classification
    """
    if len(answers) != 15:
        raise ValueError("Prakriti requires exactly 15 answers")
    
    # Count dosha points
    vata = sum(1 for v in answers.values() if v == "vata")
    pitta = sum(1 for v in answers.values() if v == "pitta")
    kapha = sum(1 for v in answers.values() if v == "kapha")
    
    # Validate sum
    total = vata + pitta + kapha
    if total != 15:
        raise ValueError(f"Dosha points must sum to 15, got {total}")
    
    # Calculate percentages
    vata_percent = round((vata / 15) * 100)
    pitta_percent = round((pitta / 15) * 100)
    kapha_percent = round((kapha / 15) * 100)
    
    # Classify dominance
    max_points = max(vata, pitta, kapha)
    
    if vata == pitta == kapha:
        dominance = "Sama_Tridoshic"
    elif vata == max_points and vata == pitta:
        dominance = "Dwandwaja_VataPitta"
    elif vata == max_points and vata == kapha:
        dominance = "Dwandwaja_VataKapha"
    elif pitta == max_points and pitta == kapha:
        dominance = "Dwandwaja_PittaKapha"
    elif vata == max_points:
        dominance = "Ekadoshaja_Vata"
    elif pitta == max_points:
        dominance = "Ekadoshaja_Pitta"
    else:
        dominance = "Ekadoshaja_Kapha"
    
    return {
        "vata_points": vata,
        "pitta_points": pitta,
        "kapha_points": kapha,
        "vata_percent": vata_percent,
        "pitta_percent": pitta_percent,
        "kapha_percent": kapha_percent,
        "dominance": dominance
    }
